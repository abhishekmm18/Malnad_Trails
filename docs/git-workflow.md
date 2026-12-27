# Git workflow

Keep `main` stable. Create a short-lived branch for each change, such as `feature/route-foundation`, `fix/build-config`, or `docs/setup`.

Use clear, focused commits. A useful convention is `type: description`, for example `docs: clarify local setup`. Common types include feat, fix, docs, refactor, and build.

Before opening a pull request, run the frontend and backend builds and relevant tests. Review the diff for secrets and generated files. Describe the purpose, validation results, and any known limitations in the PR. Keep changes scoped and address review feedback before merging.

For a solo project, use a PR as a final self-review checkpoint. Commit and push only when you intend to publish the changes.
