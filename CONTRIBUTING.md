# Contributing

AI Eval Lab is about measurable prompt quality. Contributions should make evals more reliable, transparent, or useful in CI.

## Workflow

1. Add or update an eval case.
2. Keep scoring deterministic unless a provider adapter is explicitly added.
3. Run `npm test` and `npm run eval`.

## Quality Bar

- Evals should explain why they pass or fail.
- Thresholds should be visible in datasets.
- CI should fail when quality drops.

