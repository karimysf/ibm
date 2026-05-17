const MAX_FILE_BYTES = 260_000;
const IGNORED_PARTS = new Set([
  "node_modules", ".git", "dist", "build", ".next", "coverage", "vendor",
  "__pycache__", ".venv", "venv", "target", ".idea", ".vscode"
]);

const LANGUAGE_BY_EXT = {
  js: "JavaScript", jsx: "React", ts: "TypeScript", tsx: "React",
  py: "Python", java: "Java", go: "Go", rs: "Rust", rb: "Ruby",
  php: "PHP", cs: "C#", cpp: "C++", c: "C", h: "C/C++",
  kt: "Kotlin", swift: "Swift", css: "CSS", scss: "SCSS", html: "HTML",
  json: "JSON", yml: "YAML", yaml: "YAML", md: "Markdown", sql: "SQL",
  sh: "Shell", dockerfile: "Docker"
};

const CATEGORY_TESTS = [
  ["tests", /(^|\/)(test|tests|spec|__tests__)(\/|$)|\.(test|spec)\.(js|jsx|ts|tsx)$/i],
  ["config", /(^|\/)(\.github|config|infra|deploy)(\/|$)|(^|\/)(package\.json|requirements\.txt|dockerfile|docker-compose\.yml|tsconfig\.json|vite\.config|next\.config)/i],
  ["docs", /(^|\/)(docs|documentation)(\/|$)|readme|\.md$/i],
  ["backend", /(^|\/)(api|server|services|routes|controllers|handlers|models|db|database)(\/|$)|\.(py|go|java|rb|php|cs)$/i],
  ["frontend", /(^|\/)(app|pages|src|components|views|ui|client|web)(\/|$)|\.(jsx|tsx|css|scss|html)$/i]
];

const state = {
  repoName: "",
  files: [],
  index: null,
  lastImpact: "",
  generated: "",
  bobPacket: ""
};

const $ = (id) => document.getElementById(id);
const els = {
  repoInput: $("repoInput"),
  repoName: $("repoName"),
  repoSummary: $("repoSummary"),
  exportBtn: $("exportBtn"),
  fileFilter: $("fileFilter"),
  architectureMap: $("architectureMap"),
  fileExplorer: $("fileExplorer"),
  copyMapBtn: $("copyMapBtn"),
  metricFiles: $("metricFiles"),
  metricLines: $("metricLines"),
  metricLangs: $("metricLangs"),
  metricRisks: $("metricRisks"),
  answers: $("answers"),
  askForm: $("askForm"),
  questionInput: $("questionInput"),
  askBtn: $("askBtn"),
  askPresetBtn: $("askPresetBtn"),
  impactFile: $("impactFile"),
  impactDescription: $("impactDescription"),
  impactBtn: $("impactBtn"),
  impactReport: $("impactReport"),
  copyImpactBtn: $("copyImpactBtn"),
  generatedOutput: $("generatedOutput"),
  copyGeneratedBtn: $("copyGeneratedBtn"),
  bobPacket: $("bobPacket"),
  copyBobBtn: $("copyBobBtn")
};

document.querySelectorAll(".nav-item").forEach((button) => {
  button.addEventListener("click", () => activateTab(button.dataset.tab));
});

els.repoInput.addEventListener("change", async (event) => {
  const files = [...event.target.files];
  if (!files.length) return;
  await loadFromFileList(files);
});

els.fileFilter.addEventListener("input", () => renderFileExplorer(els.fileFilter.value));

els.askForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = els.questionInput.value.trim();
  if (!question || !state.index) return;
  answerQuestion(question);
  els.questionInput.value = "";
});

els.askPresetBtn.addEventListener("click", () => {
  els.questionInput.value = "Explain the architecture and safest first files to inspect";
  answerQuestion(els.questionInput.value);
  els.questionInput.value = "";
});

els.impactBtn.addEventListener("click", () => {
  const selected = els.impactFile.value;
  const description = els.impactDescription.value.trim();
  state.lastImpact = buildImpactReport(selected, description);
  els.impactReport.innerHTML = markdownToHtml(state.lastImpact);
  els.copyImpactBtn.disabled = false;
  refreshBobPacket();
});

document.querySelectorAll(".generator").forEach((button) => {
  button.addEventListener("click", () => {
    state.generated = generateArtifact(button.dataset.kind);
    els.generatedOutput.textContent = state.generated;
    els.generatedOutput.classList.remove("empty-state");
    els.copyGeneratedBtn.disabled = false;
    refreshBobPacket();
  });
});

els.copyMapBtn.addEventListener("click", () => copyText(buildArchitectureMarkdown()));
els.copyImpactBtn.addEventListener("click", () => copyText(state.lastImpact));
els.copyGeneratedBtn.addEventListener("click", () => copyText(state.generated));
els.copyBobBtn.addEventListener("click", () => copyText(state.bobPacket));
els.exportBtn.addEventListener("click", exportReport);

function activateTab(tabId) {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.tab === tabId);
  });
  document.querySelectorAll(".tab").forEach((tab) => {
    tab.classList.toggle("active", tab.id === tabId);
  });
  const titles = {
    overview: ["Overview", "Repository map, language profile, and risk hotspots."],
    ask: ["Ask Codebase", "Answer repo questions from a local code index."],
    impact: ["Change Impact", "Plan a change before editing files."],
    generate: ["Docs & Tests", "Generate onboarding docs, test plans, and Bob prompts."],
    bob: ["IBM Bob Report", "Export the Bob-assisted workflow packet for submission evidence."]
  };
  $("pageTitle").textContent = titles[tabId][0];
  $("pageSubtitle").textContent = titles[tabId][1];
}

async function loadFromFileList(fileList) {
  const usable = fileList.filter((file) => shouldIndex(file.webkitRelativePath || file.name, file.size));
  const files = [];
  for (const file of usable) {
    const path = file.webkitRelativePath || file.name;
    try {
      files.push(analyzeFile(path, await file.text()));
    } catch {
      // Browser FileReader can fail for protected files; skip them cleanly.
    }
  }
  const root = fileList[0]?.webkitRelativePath?.split("/")[0] || "local-repository";
  if (!files.length) {
    showIndexingFailure(root, fileList.length);
    return;
  }
  applyRepo(root, files);
}

function shouldIndex(path, size) {
  const parts = path.split("/");
  if (parts.some((part) => IGNORED_PARTS.has(part))) return false;
  if (size > MAX_FILE_BYTES) return false;
  const ext = extensionOf(path);
  return Boolean(LANGUAGE_BY_EXT[ext] || /(^|\/)(dockerfile|makefile|readme|license)$/i.test(path));
}

function analyzeFile(path, content) {
  const ext = extensionOf(path);
  const language = LANGUAGE_BY_EXT[ext] || "Text";
  const lines = content.split(/\r?\n/);
  const imports = extractImports(content, language);
  const symbols = extractSymbols(content, language);
  const routes = extractRoutes(content);
  const envVars = extractEnvVars(content);
  const todos = extractTodos(content);
  const category = categoryFor(path);
  const terms = new Set(
    `${path} ${symbols.join(" ")} ${imports.join(" ")} ${routes.map((route) => route.path).join(" ")} ${envVars.join(" ")}`
      .toLowerCase()
      .split(/[^a-z0-9_]+/)
      .filter((term) => term.length > 2)
  );
  return {
    path,
    content,
    language,
    category,
    size: content.length,
    lines: lines.length,
    imports,
    symbols,
    routes,
    envVars,
    todos,
    risk: riskScore(path, content, imports, symbols),
    terms
  };
}

function extensionOf(path) {
  const base = path.toLowerCase().split("/").pop();
  if (base === "dockerfile" || base === "makefile") return base;
  const pieces = base.split(".");
  return pieces.length > 1 ? pieces.pop() : base;
}

function categoryFor(path) {
  for (const [category, pattern] of CATEGORY_TESTS) {
    if (pattern.test(path)) return category;
  }
  return "core";
}

function extractImports(content, language) {
  const imports = new Set();
  const patterns = [
    /import\s+(?:.+?\s+from\s+)?["'](.+?)["']/g,
    /require\(["'](.+?)["']\)/g,
    /from\s+([a-zA-Z0-9_.]+)\s+import/g,
    /import\s+([a-zA-Z0-9_./-]+)\s*;?/g,
    /using\s+([a-zA-Z0-9_.]+);/g
  ];
  patterns.forEach((pattern) => {
    for (const match of content.matchAll(pattern)) imports.add(match[1]);
  });
  return [...imports].slice(0, 40);
}

function extractSymbols(content, language) {
  const symbols = new Set();
  const patterns = [
    /(?:function|class|interface|type|const|let|var)\s+([A-Za-z_$][\w$]*)/g,
    /export\s+(?:async\s+)?(?:function|class|const)\s+([A-Za-z_$][\w$]*)/g,
    /def\s+([A-Za-z_]\w*)\s*\(/g,
    /class\s+([A-Za-z_]\w*)/g,
    /func\s+([A-Za-z_]\w*)\s*\(/g,
    /public\s+(?:class|interface|record)\s+([A-Za-z_]\w*)/g
  ];
  patterns.forEach((pattern) => {
    for (const match of content.matchAll(pattern)) symbols.add(match[1]);
  });
  return [...symbols].slice(0, 60);
}

function extractRoutes(content) {
  const routes = [];
  const lines = content.split(/\r?\n/);
  const patterns = [
    { kind: "express", regex: /\b(?:app|router)\.(get|post|put|patch|delete|all)\s*\(\s*["'`]([^"'`]+)["'`]/i },
    { kind: "fastapi", regex: /@(?:app|router)\.(get|post|put|patch|delete)\s*\(\s*["'`]([^"'`]+)["'`]/i },
    { kind: "flask", regex: /@(?:app|blueprint|bp)\.route\s*\(\s*["'`]([^"'`]+)["'`](?:.*methods\s*=\s*\[([^\]]+)\])?/i },
    { kind: "client", regex: /\b(?:fetch|apiClient|axios\.(?:get|post|put|patch|delete))\s*\(\s*["'`]([^"'`]+)["'`]/i }
  ];
  lines.forEach((line, index) => {
    patterns.forEach(({ kind, regex }) => {
      const match = line.match(regex);
      if (!match) return;
      let method = kind === "client" ? "CALL" : (match[1] || "GET").toUpperCase();
      let path = kind === "flask" ? match[1] : match[2] || match[1];
      if (kind === "flask") method = "GET";
      if (kind === "flask" && match[2]) method = match[2].replace(/["'\s]/g, "").toUpperCase();
      routes.push({ method, path, line: index + 1, kind });
    });
  });
  return routes.slice(0, 80);
}

function extractEnvVars(content) {
  const envVars = new Set();
  const patterns = [
    /process\.env\.([A-Z0-9_]+)/g,
    /import\.meta\.env\.([A-Z0-9_]+)/g,
    /os\.getenv\(["']([A-Z0-9_]+)["']\)/g,
    /env\(["']([A-Z0-9_]+)["']\)/g
  ];
  patterns.forEach((pattern) => {
    for (const match of content.matchAll(pattern)) envVars.add(match[1]);
  });
  return [...envVars].slice(0, 40);
}

function extractTodos(content) {
  return content.split(/\r?\n/).map((line, index) => ({ line: index + 1, text: line.trim() }))
    .filter((item) => /\b(TODO|FIXME|HACK|XXX)\b/i.test(item.text))
    .slice(0, 30);
}

function riskScore(path, content, imports, symbols) {
  let score = 0;
  if (/auth|session|token|password|secret|billing|payment|migration|schema|database|db/i.test(path)) score += 3;
  if (/process\.env|SECRET|TOKEN|PASSWORD|apikey|api_key|eval\(|exec\(|child_process|raw sql|SELECT \*/i.test(content)) score += 2;
  if (imports.length > 8) score += 1;
  if (symbols.length > 20 || content.split(/\r?\n/).length > 350) score += 1;
  return Math.min(score, 5);
}

function buildIndex(files) {
  const languages = {};
  const categories = {};
  let lines = 0;
  const inbound = new Map();
  const outbound = new Map();
  const byPath = new Map(files.map((file) => [file.path, file]));

  files.forEach((file) => {
    languages[file.language] = (languages[file.language] || 0) + 1;
    categories[file.category] = categories[file.category] || [];
    categories[file.category].push(file);
    lines += file.lines;
  });

  files.forEach((file) => {
    file.imports.forEach((imp) => {
      const target = resolveImport(file.path, imp, files);
      if (target) {
        inbound.set(target.path, [...(inbound.get(target.path) || []), file.path]);
        outbound.set(file.path, [...(outbound.get(file.path) || []), target.path]);
      }
    });
  });

  const profile = buildRepoProfile(files, categories, inbound, outbound);

  return {
    files,
    byPath,
    languages,
    categories,
    lines,
    inbound,
    outbound,
    profile,
    hotspots: files.filter((file) => file.risk >= 3).sort((a, b) => b.risk - a.risk)
  };
}

function buildRepoProfile(files, categories, inbound, outbound) {
  const packageFiles = files.filter((file) => file.path.endsWith("package.json"));
  const packageManagers = detectPackageManagers(files);
  const scripts = [];
  const dependencies = new Map();
  const parseErrors = [];

  packageFiles.forEach((file) => {
    try {
      const pkg = JSON.parse(file.content);
      Object.entries(pkg.scripts || {}).forEach(([name, command]) => {
        scripts.push({ name, command, file: file.path });
      });
      ["dependencies", "devDependencies", "peerDependencies"].forEach((group) => {
        Object.entries(pkg[group] || {}).forEach(([name, version]) => {
          dependencies.set(name, { name, version, group, file: file.path });
        });
      });
    } catch (error) {
      parseErrors.push(`${file.path}: ${error.message}`);
    }
  });

  files.filter((file) => /requirements.*\.txt$/i.test(file.path)).forEach((file) => {
    file.content.split(/\r?\n/).forEach((line) => {
      const clean = line.trim();
      if (!clean || clean.startsWith("#")) return;
      const name = clean.split(/[=<>~!]/)[0].trim();
      if (name) dependencies.set(name, { name, version: clean.slice(name.length), group: "python", file: file.path });
    });
  });

  files.filter((file) => file.path.endsWith("go.mod")).forEach((file) => {
    file.content.split(/\r?\n/).forEach((line) => {
      const match = line.trim().match(/^([a-zA-Z0-9_.\/-]+)\s+v/);
      if (match && !match[1].startsWith("module")) dependencies.set(match[1], { name: match[1], version: "", group: "go", file: file.path });
    });
  });

  const entrypoints = files.filter((file) => isEntrypoint(file, inbound, outbound))
    .sort((a, b) => entrypointWeight(b) - entrypointWeight(a))
    .slice(0, 18);
  const routes = files.flatMap((file) => file.routes.map((route) => ({ ...route, file: file.path })))
    .sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line);
  const envVars = files.flatMap((file) => file.envVars.map((name) => ({ name, file: file.path })));
  const todos = files.flatMap((file) => file.todos.map((todo) => ({ ...todo, file: file.path })));
  const centralFiles = [...inbound.entries()].map(([path, callers]) => ({ path, callers: callers.length }))
    .sort((a, b) => b.callers - a.callers)
    .slice(0, 12);
  const docs = categories.docs || [];
  const tests = categories.tests || [];
  const config = categories.config || [];

  return {
    packageManagers,
    scripts,
    dependencies: [...dependencies.values()].slice(0, 80),
    parseErrors,
    entrypoints,
    routes,
    envVars,
    todos,
    centralFiles,
    docs,
    tests,
    config,
    setupCommands: inferSetupCommands(packageManagers, scripts, files),
    testCommands: inferTestCommands(packageManagers, scripts, files),
    stack: inferStack(files, [...dependencies.values()])
  };
}

function detectPackageManagers(files) {
  const paths = new Set(files.map((file) => file.path.toLowerCase()));
  const managers = [];
  if ([...paths].some((path) => path.endsWith("pnpm-lock.yaml"))) managers.push("pnpm");
  if ([...paths].some((path) => path.endsWith("yarn.lock"))) managers.push("yarn");
  if ([...paths].some((path) => path.endsWith("package-lock.json"))) managers.push("npm");
  if ([...paths].some((path) => path.endsWith("package.json")) && !managers.length) managers.push("npm");
  if ([...paths].some((path) => path.endsWith("requirements.txt") || path.endsWith("pyproject.toml"))) managers.push("python");
  if ([...paths].some((path) => path.endsWith("go.mod"))) managers.push("go");
  if ([...paths].some((path) => path.endsWith("cargo.toml"))) managers.push("cargo");
  return managers;
}

function isEntrypoint(file, inbound, outbound) {
  const path = file.path.toLowerCase();
  return /(^|\/)(main|index|app|server|manage|cli|worker|vite\.config|next\.config|astro\.config|nuxt\.config)\.(js|jsx|ts|tsx|py|go|java|rb|php|rs|mjs|cjs)$/.test(path)
    || path.endsWith("package.json")
    || file.routes.length > 0
    || ((outbound.get(file.path) || []).length >= 3 && (inbound.get(file.path) || []).length === 0);
}

function entrypointWeight(file) {
  let score = 0;
  if (/package\.json$/i.test(file.path)) score += 5;
  if (/(^|\/)(main|index|app|server|manage)\./i.test(file.path)) score += 4;
  if (file.routes.length) score += 3;
  if (file.category === "config") score += 1;
  return score;
}

function inferSetupCommands(packageManagers, scripts, files) {
  const commands = [];
  const manager = packageManagers.find((item) => ["pnpm", "yarn", "npm"].includes(item));
  if (manager) {
    const install = manager === "npm" ? "npm install" : `${manager} install`;
    commands.push({ label: "Install JavaScript dependencies", command: install, source: "lockfile/package.json" });
    ["dev", "start", "build"].forEach((name) => {
      const script = scripts.find((item) => item.name === name);
      if (script) commands.push({ label: `${title(name)} app`, command: runScriptCommand(manager, name), source: script.file });
    });
  }
  if (packageManagers.includes("python")) {
    const req = files.find((file) => /requirements.*\.txt$/i.test(file.path));
    commands.push({ label: "Install Python dependencies", command: req ? `python -m pip install -r ${req.path}` : "python -m pip install -e .", source: req?.path || "pyproject.toml" });
  }
  if (packageManagers.includes("go")) commands.push({ label: "Run Go app", command: "go run ./...", source: "go.mod" });
  if (packageManagers.includes("cargo")) commands.push({ label: "Build Rust app", command: "cargo build", source: "Cargo.toml" });
  return commands;
}

function inferTestCommands(packageManagers, scripts, files) {
  const commands = [];
  const manager = packageManagers.find((item) => ["pnpm", "yarn", "npm"].includes(item));
  const testScript = scripts.find((item) => /^test(:|$)|spec|vitest|jest/i.test(item.name));
  if (manager && testScript) commands.push({ command: runScriptCommand(manager, testScript.name), source: testScript.file });
  if (files.some((file) => file.path.endsWith("pytest.ini") || /pytest/.test(file.content))) commands.push({ command: "python -m pytest", source: "pytest detected" });
  if (packageManagers.includes("go")) commands.push({ command: "go test ./...", source: "go.mod" });
  if (packageManagers.includes("cargo")) commands.push({ command: "cargo test", source: "Cargo.toml" });
  return commands;
}

function runScriptCommand(manager, script) {
  if (manager === "npm") return `npm run ${script}`;
  return `${manager} ${script}`;
}

function inferStack(files, dependencies) {
  const names = new Set(dependencies.map((dep) => dep.name.toLowerCase()));
  const stack = [];
  const add = (label, test) => { if (test()) stack.push(label); };
  add("React", () => names.has("react") || files.some((file) => /\.(jsx|tsx)$/.test(file.path)));
  add("Next.js", () => names.has("next") || files.some((file) => /(^|\/)(next\.config|pages|app)\//.test(file.path)));
  add("Vite", () => names.has("vite") || files.some((file) => /vite\.config\./.test(file.path)));
  add("Express", () => names.has("express") || files.some((file) => /(?:app|router)\.(get|post|put|patch|delete)\(/.test(file.content)));
  add("FastAPI", () => names.has("fastapi") || files.some((file) => /@(?:app|router)\.(get|post|put|patch|delete)\(/.test(file.content)));
  add("Flask", () => names.has("flask") || files.some((file) => /@(?:app|blueprint|bp)\.route/.test(file.content)));
  add("TypeScript", () => files.some((file) => /\.(ts|tsx)$/.test(file.path)));
  add("Python", () => files.some((file) => file.language === "Python"));
  add("Go", () => files.some((file) => file.language === "Go"));
  add("Docker", () => files.some((file) => file.language === "Docker" || /docker-compose\.ya?ml$/i.test(file.path)));
  return stack;
}

function resolveImport(fromPath, imp, files) {
  const normalized = imp.replace(/^@\/?/, "src/");
  const candidates = [];
  if (imp.startsWith(".")) {
    const base = fromPath.split("/").slice(0, -1).join("/");
    candidates.push(cleanPath(`${base}/${imp}`));
  }
  candidates.push(normalized);
  return files.find((file) => candidates.some((candidate) => {
    const withoutExt = file.path.replace(/\.[^.]+$/, "");
    return withoutExt.endsWith(candidate) || file.path.endsWith(candidate);
  }));
}

function cleanPath(path) {
  const out = [];
  path.split("/").forEach((part) => {
    if (!part || part === ".") return;
    if (part === "..") out.pop();
    else out.push(part);
  });
  return out.join("/");
}

function applyRepo(repoName, files) {
  state.repoName = repoName;
  state.files = files.sort((a, b) => a.path.localeCompare(b.path));
  state.index = buildIndex(state.files);
  state.lastImpact = "";
  state.generated = "";
  state.bobPacket = "";
  els.repoName.textContent = repoName;
  els.repoSummary.textContent = `${state.files.length} files indexed`;
  resetAnalysisOutputs();
  enableControls(true);
  renderOverview();
  renderFileExplorer();
  refreshBobPacket();
}

function showIndexingFailure(repoName, totalFiles) {
  state.repoName = "";
  state.files = [];
  state.index = null;
  state.lastImpact = "";
  state.generated = "";
  state.bobPacket = "";
  enableControls(false);
  resetAnalysisOutputs();
  els.repoName.textContent = repoName;
  els.repoSummary.textContent = "0 supported files indexed";
  els.metricFiles.textContent = "0";
  els.metricLines.textContent = "0";
  els.metricLangs.textContent = "0";
  els.metricRisks.textContent = "0";
  els.impactFile.innerHTML = "";
  els.impactDescription.value = "";
  els.architectureMap.innerHTML = `RepoPilot scanned ${totalFiles} files, but none matched the supported text/code file types or size limits.`;
  els.architectureMap.classList.add("empty-state");
  els.fileExplorer.textContent = "No supported source files were indexed.";
  els.fileExplorer.classList.add("empty-state");
}

function resetAnalysisOutputs() {
  els.answers.innerHTML = "Questions are answered from the local repo index. For deeper edits, copy the generated IBM Bob prompt.";
  els.answers.classList.add("empty-state");
  els.impactReport.textContent = "Run a change analysis to identify affected files, tests, docs, and risks.";
  els.impactReport.classList.add("empty-state");
  els.copyImpactBtn.disabled = true;
  els.generatedOutput.textContent = "Choose a generator after indexing a repository.";
  els.generatedOutput.classList.add("empty-state");
  els.copyGeneratedBtn.disabled = true;
  els.bobPacket.textContent = "Load a repository to prepare the Bob report packet.";
  els.bobPacket.classList.add("empty-state");
}

function enableControls(enabled) {
  [
    els.exportBtn, els.fileFilter, els.copyMapBtn, els.questionInput, els.askBtn,
    els.askPresetBtn, els.impactFile, els.impactDescription, els.impactBtn,
    els.copyBobBtn
  ].forEach((el) => { el.disabled = !enabled; });
  document.querySelectorAll(".generator").forEach((el) => { el.disabled = !enabled; });
}

function renderOverview() {
  const index = state.index;
  els.metricFiles.textContent = String(index.files.length);
  els.metricLines.textContent = compactNumber(index.lines);
  els.metricLangs.textContent = String(Object.keys(index.languages).length);
  els.metricRisks.textContent = String(index.hotspots.length);
  els.architectureMap.innerHTML = buildArchitectureHtml();
  els.architectureMap.classList.remove("empty-state");
  els.impactFile.innerHTML = index.files
    .filter((file) => file.category !== "docs")
    .map((file) => `<option value="${escapeAttr(file.path)}">${escapeHtml(file.path)}</option>`)
    .join("");
  els.impactDescription.value = "";
}

function renderFileExplorer(filter = "") {
  const query = filter.toLowerCase();
  const files = state.files.filter((file) => file.path.toLowerCase().includes(query)).slice(0, 160);
  els.fileExplorer.classList.remove("empty-state");
  els.fileExplorer.innerHTML = files.map((file) => `
    <div class="file-row">
      <div>
        <strong>${escapeHtml(file.path)}</strong><br />
        <span>${escapeHtml(file.language)} · ${file.lines} lines · ${file.symbols.length} symbols</span>
      </div>
      <span class="pill">${file.category}</span>
    </div>
  `).join("") || `<div class="empty-state">No files match that filter.</div>`;
}

function buildArchitectureHtml() {
  const lanes = ["frontend", "backend", "core", "tests", "config", "docs"];
  const profile = state.index.profile;
  const profileCards = [
    laneHtml("Detected Stack", profile.stack.map((item) => `${item}`), profile.stack.length),
    laneHtml("Runbook", profile.setupCommands.map((item) => `${item.command} (${item.source})`), profile.setupCommands.length),
    laneHtml("Entrypoints", profile.entrypoints.map((file) => file.path), profile.entrypoints.length),
    laneHtml("API Surface", profile.routes.slice(0, 10).map((route) => `${route.method} ${route.path} (${route.file}:${route.line})`), profile.routes.length)
  ].join("");
  const categoryCards = lanes.map((lane) => {
    const files = (state.index.categories[lane] || []).slice(0, 8);
    return laneHtml(title(lane), files.map((file) => file.path), state.index.categories[lane]?.length || 0);
  }).join("");
  return `<div class="map-grid">${profileCards}${categoryCards}</div>`;
}

function laneHtml(label, items, count) {
  return `<section class="lane">
    <h4><span>${escapeHtml(label)}</span><span>${count}</span></h4>
    <ul>${items.length ? items.map((item) => `<li>${escapeHtml(item)}</li>`).join("") : "<li>Not detected in indexed files</li>"}</ul>
  </section>`;
}

function buildArchitectureMarkdown() {
  const index = state.index;
  const profile = index.profile;
  const lines = [`# RepoPilot Architecture Map: ${state.repoName}`, ""];
  lines.push("## Detected Stack");
  lines.push(...(profile.stack.length ? profile.stack.map((item) => `- ${item}`) : ["- No framework signal detected."]));
  lines.push("");
  lines.push("## Runbook");
  lines.push(...(profile.setupCommands.length ? profile.setupCommands.map((item) => `- ${item.command} (${item.source})`) : ["- No setup commands detected from manifests."]));
  lines.push("");
  lines.push("## Test Commands");
  lines.push(...(profile.testCommands.length ? profile.testCommands.map((item) => `- ${item.command} (${item.source})`) : ["- No test command detected."]));
  lines.push("");
  lines.push("## Entrypoints");
  lines.push(...(profile.entrypoints.length ? profile.entrypoints.map((file) => `- ${file.path} (${file.language})`) : ["- No clear entrypoint detected."]));
  lines.push("");
  lines.push("## API Surface");
  lines.push(...(profile.routes.length ? profile.routes.slice(0, 30).map((route) => `- ${route.method} ${route.path} in ${route.file}:${route.line}`) : ["- No route or client API call detected."]));
  lines.push("");
  lines.push("## Language Profile");
  Object.entries(index.languages).forEach(([lang, count]) => lines.push(`- ${lang}: ${count} files`));
  lines.push("");
  ["frontend", "backend", "core", "tests", "config", "docs"].forEach((category) => {
    lines.push(`## ${title(category)}`);
    (index.categories[category] || []).slice(0, 12).forEach((file) => {
      lines.push(`- ${file.path} (${file.language}, ${file.lines} lines)`);
    });
    lines.push("");
  });
  return lines.join("\n");
}

function answerQuestion(question) {
  const matches = searchFiles(question, 8);
  const answer = buildAnswer(question, matches);
  appendAnswer(question, answer);
}

function searchFiles(query, limit = 8) {
  const terms = query.toLowerCase().split(/[^a-z0-9_]+/).filter((term) => term.length > 2);
  return state.files.map((file) => {
    let score = 0;
    terms.forEach((term) => {
      if (file.path.toLowerCase().includes(term)) score += 5;
      if (file.terms.has(term)) score += 4;
      if (file.content.toLowerCase().includes(term)) score += 1;
    });
    if (/architecture|overview|start|onboard/.test(query.toLowerCase())) {
      if (["config", "backend", "frontend"].includes(file.category)) score += 2;
    }
    if (/auth|login|session|token|oauth|password/.test(query.toLowerCase()) && /auth|login|session|token|oauth|password/i.test(file.path + file.content)) score += 6;
    if (/route|endpoint|api|request|http/.test(query.toLowerCase()) && file.routes.length) score += 8;
    if (/test|coverage|spec/.test(query.toLowerCase()) && file.category === "tests") score += 8;
    if (/config|env|secret|setting/.test(query.toLowerCase()) && (file.category === "config" || file.envVars.length)) score += 6;
    return { file, score };
  }).filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.file.risk - a.file.risk)
    .slice(0, limit);
}

function buildAnswer(question, matches) {
  const lower = question.toLowerCase();
  const profile = state.index.profile;
  const lines = [];
  if (/architecture|overview|start|onboard/.test(lower)) {
    lines.push("Architecture read from indexed files:");
    lines.push(`- Stack signals: ${profile.stack.join(", ") || "no framework signal detected"}.`);
    lines.push(`- Primary languages: ${Object.entries(state.index.languages).map(([lang, count]) => `${lang} (${count})`).join(", ") || "not detected"}.`);
    lines.push(`- Entrypoints: ${profile.entrypoints.slice(0, 8).map((file) => file.path).join(", ") || "no clear entrypoints detected"}.`);
    lines.push(`- Setup/run commands: ${profile.setupCommands.slice(0, 6).map((item) => item.command).join(", ") || "no manifest scripts detected"}.`);
    lines.push(`- API surface: ${profile.routes.slice(0, 8).map((route) => `${route.method} ${route.path}`).join(", ") || "no routes or client calls detected"}.`);
    lines.push(`- Risk hotspots: ${state.index.hotspots.slice(0, 5).map((file) => file.path).join(", ") || "none detected"}.`);
  } else if (/route|endpoint|api|request|http/.test(lower)) {
    lines.push("API and request surface found in the repository:");
    lines.push(...(profile.routes.length ? profile.routes.slice(0, 25).map((route) => `- ${route.method} ${route.path} in ${route.file}:${route.line}`) : ["- No static route or client API call patterns were detected."]));
  } else if (/setup|run|start|install|command|script/.test(lower)) {
    lines.push("Commands inferred from repository manifests:");
    lines.push(...(profile.setupCommands.length ? profile.setupCommands.map((item) => `- ${item.command} (${item.source})`) : ["- No setup or run commands detected."]));
    lines.push("");
    lines.push("Test commands:");
    lines.push(...(profile.testCommands.length ? profile.testCommands.map((item) => `- ${item.command} (${item.source})`) : ["- No test commands detected."]));
  } else if (/dependency|package|library|framework|stack/.test(lower)) {
    lines.push("Stack and dependency signals:");
    lines.push(`- Stack: ${profile.stack.join(", ") || "not detected"}.`);
    lines.push(...profile.dependencies.slice(0, 30).map((dep) => `- ${dep.name}${dep.version ? ` ${dep.version}` : ""} (${dep.group}, ${dep.file})`));
  } else if (/env|secret|config|variable/.test(lower)) {
    lines.push("Configuration and environment signals:");
    lines.push(...(profile.envVars.length ? profile.envVars.slice(0, 30).map((item) => `- ${item.name} in ${item.file}`) : ["- No environment variable references detected."]));
    lines.push(...(profile.config.length ? profile.config.slice(0, 12).map((file) => `- Config file: ${file.path}`) : []));
  } else if (/todo|fixme|hack|debt/.test(lower)) {
    lines.push("Code debt markers:");
    lines.push(...(profile.todos.length ? profile.todos.slice(0, 30).map((item) => `- ${item.file}:${item.line} ${item.text}`) : ["- No TODO/FIXME/HACK markers detected."]));
  } else if (matches.length) {
    lines.push("Most relevant files with local evidence:");
    matches.forEach(({ file }) => {
      lines.push(`- ${file.path}: ${file.language}, ${file.lines} lines, ${file.symbols.slice(0, 5).join(", ") || "no exported symbols detected"}.`);
      evidenceSnippets(file, lower).forEach((snippet) => lines.push(`  - L${snippet.line}: ${snippet.text}`));
    });
  } else {
    lines.push("I did not find a strong local match. Try naming a feature, file, function, route, or domain term.");
  }
  lines.push("");
  lines.push("IBM Bob prompt:");
  lines.push("```");
  lines.push(`Using this repository, answer: ${question}`);
  if (matches.length) lines.push(`Focus on: ${matches.map(({ file }) => file.path).join(", ")}`);
  lines.push("Return a concise explanation, risks, and exact files to inspect next.");
  lines.push("```");
  return lines.join("\n");
}

function evidenceSnippets(file, query) {
  const terms = query.split(/[^a-z0-9_]+/).filter((term) => term.length > 2);
  const snippets = [];
  file.content.split(/\r?\n/).forEach((line, index) => {
    const lower = line.toLowerCase();
    if (terms.some((term) => lower.includes(term))) {
      snippets.push({ line: index + 1, text: line.trim().slice(0, 160) });
    }
  });
  if (!snippets.length) {
    file.routes.slice(0, 3).forEach((route) => snippets.push({ line: route.line, text: `${route.method} ${route.path}` }));
  }
  return snippets.slice(0, 3);
}

function appendAnswer(question, answer) {
  if (els.answers.classList.contains("empty-state")) {
    els.answers.innerHTML = "";
    els.answers.classList.remove("empty-state");
  }
  const template = $("answerTemplate").content.cloneNode(true);
  template.querySelector(".answer-meta").textContent = question;
  template.querySelector(".answer-body").innerHTML = markdownToHtml(answer);
  els.answers.append(template);
  requestAnimationFrame(() => {
    els.answers.scrollTop = els.answers.scrollHeight;
  });
}

function buildImpactReport(selectedPath, description) {
  const selected = state.index.byPath.get(selectedPath) || state.files[0];
  const descMatches = searchFiles(description, 12).map((item) => item.file);
  const inbound = (state.index.inbound.get(selected.path) || [])
    .map((path) => state.index.byPath.get(path))
    .filter(Boolean);
  const outbound = (state.index.outbound.get(selected.path) || [])
    .map((path) => state.index.byPath.get(path))
    .filter(Boolean);
  const routeRelated = selected.routes.length ? [selected] : state.index.profile.routes
    .filter((route) => descriptionMatchesRoute(description, route))
    .map((route) => state.index.byPath.get(route.file))
    .filter(Boolean);
  const related = uniqueFiles([selected, ...inbound, ...outbound, ...routeRelated, ...descMatches]).slice(0, 18);
  const tests = inferTestFiles(related, description);
  const docs = (state.index.categories.docs || []).slice(0, 6);
  const risk = Math.min(10, selected.risk + Math.ceil(related.length / 3) + selected.routes.length + (tests.length ? 0 : 2));
  const lines = [
    `# Change Impact Report`,
    "",
    `**Primary file:** ${selected.path}`,
    `**Change:** ${description || "No description provided."}`,
    `**Risk level:** ${risk >= 7 ? "High" : risk >= 4 ? "Medium" : "Low"} (${risk}/10)`,
    "",
    "## Likely Affected Files",
    ...related.map((file) => `- ${file.path} (${file.category}, ${file.language}, risk ${file.risk}/5)`),
    "",
    "## Dependency Graph Evidence",
    ...(inbound.length ? inbound.slice(0, 10).map((file) => `- Calls/imports selected file: ${file.path}`) : ["- No indexed files import the selected file directly."]),
    ...(outbound.length ? outbound.slice(0, 10).map((file) => `- Selected file imports: ${file.path}`) : ["- No local imports from the selected file were resolved."]),
    "",
    "## Routes And API Calls In Scope",
    ...(related.flatMap((file) => file.routes.map((route) => `- ${route.method} ${route.path} in ${file.path}:${route.line}`)).slice(0, 20).length
      ? related.flatMap((file) => file.routes.map((route) => `- ${route.method} ${route.path} in ${file.path}:${route.line}`)).slice(0, 20)
      : ["- No route/client API pattern detected in the affected set."]),
    "",
    "## Environment Variables In Scope",
    ...(uniqueNames(related.flatMap((file) => file.envVars)).length
      ? uniqueNames(related.flatMap((file) => file.envVars)).map((name) => `- ${name}`)
      : ["- No environment variable references detected in the affected set."]),
    "",
    "## Existing Tests To Review",
    ...(tests.length ? tests.map((file) => `- ${file.path}`) : ["- No matching tests detected. Add coverage before changing production behavior."]),
    "",
    "## Documentation To Update",
    ...(docs.length ? docs.map((file) => `- ${file.path}`) : ["- No docs detected. Generate an onboarding note or README section."]),
    "",
    "## Implementation Plan",
    "- Confirm the entry point and data flow in the affected files.",
    "- Inspect dependency graph evidence before changing exported contracts.",
    "- Check environment variables and API route behavior if they appear in scope.",
    "- Make the smallest production change first.",
    "- Add or update tests for success, failure, and edge cases.",
    `- Run verification: ${state.index.profile.testCommands.map((item) => item.command).join(" && ") || "project test command not detected"}.`,
    "- Ask IBM Bob for a targeted review using the prompt below.",
    "",
    "## IBM Bob Prompt",
    "```",
    `I need to implement this change: ${description || "Describe the intended change."}`,
    `Primary file: ${selected.path}`,
    `Likely affected files: ${related.map((file) => file.path).join(", ")}`,
    "Please review impact, missing tests, security risks, and exact edits to make.",
    "```"
  ];
  return lines.join("\n");
}

function descriptionMatchesRoute(description, route) {
  const terms = description.toLowerCase().split(/[^a-z0-9_]+/).filter((term) => term.length > 2);
  const target = `${route.method} ${route.path} ${route.file}`.toLowerCase();
  return terms.some((term) => target.includes(term));
}

function inferTestFiles(related, description) {
  const terms = new Set();
  related.forEach((file) => {
    file.path.split(/[^a-z0-9_]+/i).forEach((term) => term.length > 2 && terms.add(term.toLowerCase()));
    file.symbols.forEach((symbol) => terms.add(symbol.toLowerCase()));
  });
  description.toLowerCase().split(/[^a-z0-9_]+/).forEach((term) => term.length > 2 && terms.add(term));
  return (state.index.categories.tests || []).filter((file) => {
    const path = file.path.toLowerCase();
    return [...terms].some((term) => path.includes(term) || file.content.toLowerCase().includes(term));
  }).slice(0, 8);
}

function generateArtifact(kind) {
  if (kind === "readme") return generateReadme();
  if (kind === "tests") return generateTestPlan();
  return generateBobReviewPrompt();
}

function generateReadme() {
  const profile = state.index.profile;
  return [
    `# ${state.repoName} Onboarding Guide`,
    "",
    "## What This Repository Contains",
    `RepoPilot indexed ${state.files.length} files across ${Object.keys(state.index.languages).length} detected languages.`,
    `Detected stack: ${profile.stack.join(", ") || "not detected from indexed files"}.`,
    "",
    "## Install And Run",
    ...(profile.setupCommands.length ? profile.setupCommands.map((item) => `- \`${item.command}\` from ${item.source}`) : ["- No setup or run command was detected from manifests."]),
    "",
    "## Test Commands",
    ...(profile.testCommands.length ? profile.testCommands.map((item) => `- \`${item.command}\` from ${item.source}`) : ["- No test command was detected."]),
    "",
    "## Entrypoints",
    ...(profile.entrypoints.length ? profile.entrypoints.slice(0, 12).map((file) => `- ${file.path}`) : ["- No clear entrypoints detected."]),
    "",
    "## API Surface",
    ...(profile.routes.length ? profile.routes.slice(0, 25).map((route) => `- ${route.method} ${route.path} in ${route.file}:${route.line}`) : ["- No route or client API call patterns detected."]),
    "",
    "## First Files To Inspect",
    ...uniqueNames([...profile.entrypoints.map((file) => file.path), ...firstPaths(["config", "backend", "frontend", "core"], 10)]).slice(0, 15).map((path) => `- ${path}`),
    "",
    "## Hotspots",
    ...(state.index.hotspots.length ? state.index.hotspots.slice(0, 8).map((file) => `- ${file.path}: risk ${file.risk}/5`) : ["- No high-risk hotspots detected."]),
    "",
    "## Environment Variables",
    ...(profile.envVars.length ? uniqueNames(profile.envVars.map((item) => item.name)).slice(0, 30).map((name) => `- ${name}`) : ["- No environment variable references detected."]),
    "",
    "## Architecture Detail",
    buildArchitectureMarkdown(),
    "",
    "## Bob Follow-Up",
    "Ask IBM Bob to validate this onboarding guide against the repository and fill any missing setup or runtime commands."
  ].join("\n");
}

function generateTestPlan() {
  const production = state.files.filter((file) => !["tests", "docs", "config"].includes(file.category));
  const candidates = production.sort((a, b) => b.risk - a.risk || b.lines - a.lines).slice(0, 12);
  const profile = state.index.profile;
  return [
    `# Test Plan for ${state.repoName}`,
    "",
    "## Detected Test Commands",
    ...(profile.testCommands.length ? profile.testCommands.map((item) => `- \`${item.command}\` (${item.source})`) : ["- No test command detected. Add one to the project manifest or document the test runner."]),
    "",
    "## Existing Test Files",
    ...(profile.tests.length ? profile.tests.slice(0, 20).map((file) => `- ${file.path}`) : ["- No indexed test files detected."]),
    "",
    "## Highest-Value Coverage Targets",
    ...candidates.map((file) => `- ${file.path}: cover ${file.symbols.slice(0, 4).join(", ") || "main behavior"}; risk ${file.risk}/5.`),
    "",
    "## Route/API Test Cases",
    ...(profile.routes.length ? profile.routes.slice(0, 20).map((route) => `- ${route.method} ${route.path}: success, validation failure, unauthorized/error path where applicable.`) : ["- No API routes or client calls detected."]),
    "",
    "## Suggested Test Cases From Repo Signals",
    ...(profile.envVars.length ? ["- Configuration failure when required environment variables are missing."] : []),
    ...(state.index.hotspots.length ? ["- Regression tests around every high-risk hotspot."] : []),
    "- Happy-path behavior for each public function, route, or component listed above.",
    "- Invalid input and boundary cases for exported functions and handlers.",
    "- Data persistence or API error handling for backend paths when present.",
    "- Rendering and interaction states for frontend components when present.",
    "",
    "## IBM Bob Prompt",
    "```",
    `Generate focused tests for these files in ${state.repoName}:`,
    candidates.map((file) => `- ${file.path}`).join("\n"),
    "Follow the repository's existing test framework and style.",
    "```"
  ].join("\n");
}

function generateBobReviewPrompt() {
  const profile = state.index.profile;
  return [
    `# IBM Bob Code Review Prompt for ${state.repoName}`,
    "",
    "```",
    "Act as a senior code reviewer using full repository context.",
    "Review the current implementation for correctness, security, maintainability, and missing tests.",
    "Prioritize concrete findings with file paths and suggested fixes.",
    `Detected stack: ${profile.stack.join(", ") || "not detected"}.`,
    "Entrypoints to inspect first:",
    ...(profile.entrypoints.length ? profile.entrypoints.slice(0, 12).map((file) => `- ${file.path}`) : ["- No clear entrypoint detected by RepoPilot."]),
    "API surface to validate:",
    ...(profile.routes.length ? profile.routes.slice(0, 20).map((route) => `- ${route.method} ${route.path} in ${route.file}:${route.line}`) : ["- No static route patterns detected."]),
    "Focus first on these RepoPilot hotspots:",
    ...(state.index.hotspots.length ? state.index.hotspots.slice(0, 10).map((file) => `- ${file.path}`) : ["- No high-risk hotspots detected by RepoPilot."]),
    "Run/test commands inferred by RepoPilot:",
    ...(profile.testCommands.length ? profile.testCommands.map((item) => `- ${item.command}`) : ["- No test command detected."]),
    "Also inspect architecture boundaries between:",
    ...["frontend", "backend", "config", "tests"].map((category) => `- ${category}: ${firstPaths([category], 4).join(", ") || "none detected"}`),
    "```"
  ].join("\n");
}

function refreshBobPacket() {
  if (!state.index) return;
  state.bobPacket = [
    `# RepoPilot IBM Bob Submission Packet`,
    "",
    `Repository: ${state.repoName}`,
    `Generated: ${new Date().toISOString()}`,
    "",
    "## Bob Workflow Evidence",
    "- RepoPilot prepares focused prompts for Bob IDE chat using concrete file paths and risk hotspots.",
    "- The included `.bob/rules-repopilot-auditor/` mode standardizes architecture, impact, and test-review behavior.",
    "- Exported reports can be attached to the hackathon submission as Bob-assisted planning evidence.",
    "",
    "## Architecture Snapshot",
    buildArchitectureMarkdown(),
    "## Recommended Bob Prompts",
    generateBobReviewPrompt(),
    "",
    "## Latest Change Impact",
    state.lastImpact || "No change-impact report generated yet.",
    "",
    "## Latest Generated Artifact",
    state.generated || "No docs/tests artifact generated yet."
  ].join("\n");
  els.bobPacket.textContent = state.bobPacket;
  els.bobPacket.classList.remove("empty-state");
}

function exportReport() {
  refreshBobPacket();
  const blob = new Blob([state.bobPacket], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `repopilot-bob-report-${state.repoName || "repo"}.md`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function firstPaths(categories, limit) {
  return categories.flatMap((category) => state.index.categories[category] || [])
    .slice(0, limit)
    .map((file) => file.path);
}

function uniqueFiles(files) {
  const seen = new Set();
  return files.filter((file) => {
    if (!file || seen.has(file.path)) return false;
    seen.add(file.path);
    return true;
  });
}

function uniqueNames(items) {
  return [...new Set(items.filter(Boolean))];
}

function markdownToHtml(markdown) {
  return escapeHtml(markdown)
    .replace(/^# (.*)$/gm, "<h3>$1</h3>")
    .replace(/^## (.*)$/gm, "<h4>$1</h4>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/```([\s\S]*?)```/g, "<pre>$1</pre>")
    .replace(/^- (.*)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>)/gs, "<ul>$1</ul>")
    .replace(/\n/g, "<br />");
}

function copyText(text) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
    return;
  }
  fallbackCopy(text);
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function compactNumber(value) {
  return Intl.NumberFormat(undefined, { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

function title(value) {
  return value.slice(0, 1).toUpperCase() + value.slice(1);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  }[char]));
}

function escapeAttr(value) {
  return escapeHtml(value).replace(/`/g, "&#096;");
}
