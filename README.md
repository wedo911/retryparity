# RetryParity

RetryParity audits **first-success retry policy** across AI evaluation arms. It catches:

- missing case/arm sequences;
- duplicate, non-contiguous, or over-cap attempts;
- calls made after the first success (undeclared best-of-N risk);
- error sequences stopped before the declared retry budget;
- invalid selected-attempt markers;
- logged arms silently omitted from a configured comparison.

Use the [local-only browser app](https://wedo911.github.io/retryparity/), CLI, JavaScript library, or GitHub Action.

> Different average retry counts can reflect different model/API stability under the same policy. That difference alone does not prove unfair treatment. RetryParity distinguishes descriptive arm statistics from actual policy violations.

## Input

One JSON object per physical API attempt:

```jsonl
{"case_id":"c1","arm":"model-a","attempt":1,"status":"success"}
{"case_id":"c1","arm":"model-b","attempt":1,"status":"error"}
{"case_id":"c1","arm":"model-b","attempt":2,"status":"success"}
```

Attempts are one-based and must be contiguous. Status is `success` or `error`. Optional boolean `selected` markers must select exactly the first successful attempt.

## CLI

```bash
npx retryparity attempts.jsonl --max-attempts 3 --arms model-a,model-b
```

Formats are `text`, `json`, and `github`. Use `--output FILE` for a receipt and `--no-fail` during advisory rollout. Exit codes are `0` for a policy-consistent log, `1` for violations, and `2` for malformed input or operational errors. Output files are never overwritten.

Custom field names are supported through `--case-field`, `--arm-field`, `--attempt-field`, and `--status-field`.

## GitHub Action

```yaml
- uses: wedo911/retryparity@v0
  with:
    log: eval/attempts.jsonl
    max-attempts: "3"
    arms: model-a,model-b
```

## What the receipt reports

For every arm: calls, retries, error calls, successful cases, exhausted cases, early stops, post-success sequences, and average attempts. It also records the exact log SHA-256 and the average-attempt spread across arms.

Read [the method](docs/METHOD.md) and [research boundary](docs/RESEARCH.md). RetryParity sees only the supplied log; SDK/provider retries below that layer remain invisible.

## Development

Node.js 20+; no runtime dependencies.

```bash
npm test
npm run check
npm run audit:deps
```

MIT licensed. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).
