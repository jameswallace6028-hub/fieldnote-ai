# FieldNote — Construction Document Intelligence

A portfolio prototype demonstrating how AI-assisted document research could support construction project managers. It uses a fictional project corpus, not confidential company documents. This is an independent concept, not an official Agsten Construction product.

## Problem
Project managers must locate requirements across specifications, milestone schedules and procedures. FieldNote retrieves relevant passages, cites sources and routes drafts to human review.

## Features
- Local evidence retrieval from sample and imported text documents
- Source-linked draft answers with abstention when evidence is insufficient
- Optional server-side Claude API integration
- Human-review queue and downloadable review log
- Six synthetic accuracy and abstention tests

## Quick start

Requires Node.js 20 or newer. No third-party dependencies are needed.

```sh
npm run build
npm test
npm run dev
```

Visit http://127.0.0.1:4173 in your browser.

## Optional Claude connection

The app works without credentials in local evidence-search mode. To enable AI-generated drafts in local development, configure an Anthropic API key as an environment variable on your own machine:

```sh
read -rs ANTHROPIC_API_KEY
export ANTHROPIC_API_KEY
npm run dev
```

The first command accepts sensitive input without echoing it. API calls may incur charges. An optional ANTHROPIC_MODEL environment variable overrides the configured default model; an ANTHROPIC_WORKSPACE_ID can be provided for certain key types. The key remains server-side and must never be committed to GitHub. The live API integration has not yet been tested with a real key.

## Demo
1. Ask a question from the sample corpus and inspect the source.
2. Ask a question not supported by a document and observe abstention.
3. Import a non-sensitive text or Markdown file.
4. Queue a draft and complete the review workflow.
5. Run the evaluation and inspect the six test cases.

## Architecture

```text
Document text → Local passage retrieval → Cited evidence
                                          ↓
                                   Optional Claude draft
                                          ↓
                                    Human review
```

The frontend is plain HTML, CSS and JavaScript. A Node.js local server provides the API route; the source also includes a Cloudflare-compatible Worker handler. Browser storage stores documents and reviews locally.

## Evaluation and limitations
The six synthetic regression tests verify expected answer phrases, source selection, and abstention. They are not an LLM accuracy benchmark or proof of business impact. Direct PDF extraction, OCR, production-grade access controls and real-world deployment are outside the current scope. Do not upload confidential documents or rely on outputs as approved engineering guidance.

This prototype was developed with AI assistance. Any portfolio description should accurately reflect the author's own contributions, testing, and subsequent improvements.

## Further work
- Test against a sanitized real-world document set.
- Add PDF ingestion and page-level citations.
- Compare manual lookup time with the assisted workflow.
- Validate the Claude integration with a configured key.

## API reference
https://platform.claude.com/docs/en/api/messages/create
