# Optional watsonx.ai Playbook For RepoPilot

The hackathon guide says IBM watsonx.ai is optional. RepoPilot does not need
watsonx.ai to function, and the app should not store IBM Cloud API keys.

The lowest-complexity, highest-value use of watsonx.ai is Prompt Lab: use it to
polish and tailor RepoPilot/Bob reports for different audiences after Bob has
validated the technical evidence.

## Recommended Use

Use watsonx.ai Prompt Lab for:

- executive summaries
- judge-facing product descriptions
- slide copy
- non-technical explanations of architecture and impact reports
- concise demo narration
- stakeholder-specific versions of the same report

Do not use watsonx.ai for:

- replacing IBM Bob as the core development partner
- generating unsupported technical claims
- storing credentials in this repository
- using out-of-scope models listed in the hackathon guide
- running long notebook sessions unless needed

## Why This Adds Value

Bob remains the core tool for repository-aware development work.

watsonx.ai adds a small but useful layer:

- turns technical Bob output into clear stakeholder language
- helps prepare final submission material
- uses the optional IBM Cloud credits without adding app complexity
- avoids embedding API keys or external dependencies in RepoPilot

## Safe Workflow

1. Generate a RepoPilot report from a real repository.
2. Validate it with IBM Bob.
3. Save/export the Bob task session.
4. Open watsonx.ai Prompt Lab.
5. Paste only non-secret report content.
6. Ask watsonx.ai to rewrite the content for a specific audience.
7. Save the Prompt Lab session or export the generated text.
8. Add sanitized final text to submission material.

## Credential Safety

If you use watsonx.ai programmatically, it requires:

- IBM Cloud API key
- project ID
- endpoint URL

Do not add those values to this repository.

For RepoPilot, prefer Prompt Lab manual usage. It is enough to show optional
watsonx.ai value without increasing security risk or implementation complexity.

## Recommended Prompt Lab Model Use

Use any supported hackathon model available in Prompt Lab.

Do not use models called out as out of scope in the guide:

- `llama-3-405b-instruct`
- `mistral-medium-2505`
- `mistral-small-3-1-24b-instruct-2503`

The guide has one inconsistent spelling/date for `mistral-medium`; avoid any
`mistral-medium` model variant to stay safe.

## Prompt Lab Prompts

Prompt templates are stored in `watsonx_prompts/`.

Use them after you have Bob-validated evidence.
