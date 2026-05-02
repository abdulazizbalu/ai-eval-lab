<div align="center">

# AI Eval Lab

![AI Evals](https://img.shields.io/badge/AI-Evals-020617?style=for-the-badge)
![CI](https://img.shields.io/github/actions/workflow/status/abdulazizbalu/ai-eval-lab/ci.yml?style=for-the-badge&label=CI)

Prompt regression tests for AI quality.

[Live demo](https://abdulazizbalu.github.io/ai-eval-lab/)

</div>

![Preview](./assets/preview.svg)

## What It Proves

Most people can call an AI API. Fewer people can test whether prompt quality gets worse over time. This project scores AI outputs against structure, relevance, safety, and actionability.

## Features

- JSON dataset of prompt test cases
- deterministic mock model for CI
- quality scoring
- failure threshold
- CLI output for pipelines
- browser dashboard

## Run

```bash
npm test
npm run eval
```

