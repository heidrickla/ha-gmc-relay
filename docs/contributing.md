# Contributing

Open an issue before a large change. A pull request passes the checks below.

```bash
python -m pip install ruff pytest yamllint shellcheck-py
ruff check . && ruff format --check . && python -m pytest
```

The app runs on the base image's Python 3.14; test under the same version.

The panel's look is airgap-theme, vendored byte for byte in `gmc_relay/airgap-theme`. `theme-sync` (built in the airgap-theme repository) copies a new version in with `theme-sync copy gmc_relay/airgap-theme`, and the copy is checked with:

```bash
theme-sync check gmc_relay/airgap-theme
```

Commit messages follow Conventional Commits (`type(scope): description`).
