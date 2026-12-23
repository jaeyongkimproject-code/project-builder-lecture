# Workflow & Git Push Rules
- When starting work, read `README.md` to check requirements and task list.
- When completing a task item, create a local commit, push using `./scripts/push-main.sh`, and then mark it as completed in `README.md`.
- When all tasks in `README.md` are completed, move the completed messages and requirements to `HISTORY.md` with the completion date, and then clear/empty `README.md`.
- After creating a local commit on `main`, push using `./scripts/push-main.sh` instead of raw `git push`.
- Do not embed tokens in URLs or scripts.
