# joelaah.github.io

Portfolio and resume site for Joel Lalruatkima — Python backend engineer focused on deterministic AI evaluation harnesses, static analysis, and reliable backend systems.

## Flagship Projects

| Project | Summary | Repository |
| :--- | :--- | :--- |
| **patchbench** | Zero-LLM-judge Python evaluation harness separating async patch generation from AST anti-cheat checks and isolated Git worktree / Docker `--network none` `pytest` grading across 25 tasks (`search_replace` lifted strict `pass@1` from `0/75` to `62/75`, `p <= 0.000004`, `53/53` pytest passing in CI). | [joelaah/patchbench](https://github.com/joelaah/patchbench) |
| **compliance-checker** | Polyglot static security scanner and bounded LangGraph remediation engine (24 rules: 5 Tree-sitter JS/JSX/TS/TSX AST, 5 Python `ast`, plus regex) with isolated git worktrees, blast-radius caps, and HMAC-gated approvals (`90` CI tests in `patchgate-ci.yml`, `27` cortex tests verified locally). | [joelaah/compliance-checker](https://github.com/joelaah/compliance-checker) |
| **fitness-rag-api / fitness_app** | FastAPI two-stage RAG backend and Flutter client enforcing deterministic pre-prompt arithmetic, Pydantic `AliasChoices` schema-drift fallback cascade, Postgres RLS (11 tables / 39 policies), and idempotent payment handling (`108/108` RAG pytest, `199 passed, 1 skipped` Python CI tests). | [joelaah/fitness-rag-api](https://github.com/joelaah/fitness-rag-api) / [joelaah/fitness_app](https://github.com/joelaah/fitness_app) |

## Open-Source Contributions

- [AutomatosAI/automatos-ai#1901](https://github.com/AutomatosAI/automatos-ai/pull/1901) (merged) — Re-raise `HTTPException` in credential endpoints.
- [supabase/evals#620](https://github.com/supabase/evals/pull/620) (open) — Map Claude Code `Agent` tool calls to `agent_task`.

## Local Development

```bash
git clone https://github.com/joelaah/joelaah.github.io.git
cd joelaah.github.io
python -m http.server 8000
```

## Contact

- Email: [joelapachuau64@gmail.com](mailto:joelapachuau64@gmail.com)
- GitHub: [@joelaah](https://github.com/joelaah)
- Resume: [joelaah.github.io/resume.html](https://joelaah.github.io/resume.html)
