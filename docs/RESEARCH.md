# Research boundary

Retry behavior is part of an evaluation method, not an invisible transport detail.

- MathArena documents how request retries can change evaluation conclusions and recommends reporting the average number of retries and the retry policy.
- UK AISI Inspect documents indefinite retry of recoverable model API errors by default and notes that provider SDKs may add internal retries.
- The OpenAI Agents SDK documents that its own general model retry behavior depends on explicit model settings and policy.
- Bellwether reports cost per successful completion including failed retries, illustrating why successful calls alone understate operational cost.

Sources:

- [MathArena — The Hidden Effect of Retrying Requests in LLM Evaluation](https://matharena.ai/retry/)
- [UK AISI Inspect — Model concurrency and retry behavior](https://inspect.aisi.org.uk/models-concurrency.html)
- [OpenAI Agents SDK — model retry settings](https://github.com/openai/openai-agents-python/blob/main/docs/models/index.md)
- [Bellwether — cost and failure-mode benchmark](https://cartesianxr7.github.io/bellwether/)

A scoped web and GitHub search in August 2026 found retry configuration, research, and cost analysis, but not a dependency-free browser/CLI/Action auditor that reconciles attempt sequences across arms under an explicit first-success policy. This is not proof that no similar tool exists.
