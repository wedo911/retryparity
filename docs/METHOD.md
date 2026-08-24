# Method and report contract

Reports use `retryparity.report.v1` and policy `first-success`.

For every case and configured/inferred arm, RetryParity requires a sequence beginning at attempt 1 with no gaps. Under first-success:

1. Retry only after `error`.
2. Stop immediately after the first `success`.
3. Never exceed the declared total-attempt cap.
4. If every logged attempt is an error, continue until the cap is exhausted.
5. When `selected` is present, exactly one attempt must be selected and it must be the first success.

The case population is the union of case IDs present in at least one valid log row. This lets RetryParity detect a case missing from one arm, but not a case missing from every arm. Use a planned-case reconciliation tool for that separate guarantee.

Arm statistics use observed sequences for `averageAttemptsObserved`; `averageAttemptsPerPlannedCase` divides calls by the union case population. `averageAttemptsSpread` is descriptive. A less stable API can legitimately require more retries under an equal policy.

The SHA-256 fingerprint covers the exact UTF-8 input text, including whitespace. The generated timestamp is informational.
