---
layout: default
title: Find and vet GitHub repositories
---

# Search by fit, then verify maintenance and risk

[Back to the three-topic guide](../guide-index.md) | [Русская версия](../ru/brain/find-github-repositories.md)

Stars can help form a shortlist. They do not answer whether a repository fits your task, has a usable license, is maintained, or is safe to run.

## 1. Write the acceptance filter first

Define the task, runtime, license constraints, deployment target, and last acceptable maintenance date. For an MCP integration, also define required services, authentication method, and whether you need read or write operations.

Example GitHub search:

```text
"MCP server" CRM language:TypeScript topic:mcp archived:false mirror:false pushed:>2025-01-01
```

Useful qualifiers include `in:name,description,readme`, `language:`, `topic:`, `license:`, `stars:`, `forks:`, `pushed:`, `archived:false`, and `mirror:false`. Use [repository search](https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories) for projects and [code search](https://docs.github.com/en/search-github/github-code-search/understanding-github-code-search-syntax) for an implementation detail such as an authentication flow or API method.

## 2. Inspect the shortlist

| Check | What to look for | Why it matters |
| --- | --- | --- |
| Task fit | The required API, runtime, data shape, and deployment mode are present | Popular adjacent software can still be the wrong component. |
| README | Reproducible install, configuration, examples, limits, and support policy | A vague demo is difficult to operate. |
| License | A license file and terms compatible with your use | Public source is not automatically licensed for reuse. |
| Activity | Recent meaningful commits, releases, issue responses, and more than bot-only dependency updates | Dates alone do not show whether maintainers still own the project. |
| Tests and CI | Tests cover important paths and CI is passing on the default branch | A badge is a signal, not proof, but missing checks raises the verification burden. |
| Dependencies | Lockfiles, dependency graph, update policy, and no unexplained install scripts | Dependencies inherit supply-chain risk. |
| Security | Security policy, advisories, supported versions, and a reporting path | You need a way to learn about and respond to vulnerabilities. |
| Provenance | Signed releases or verified commits where the project uses them | Signature verification confirms identity or key validation, not code safety. |

Open the dependency manifest and install scripts before running anything. Treat commands that download and execute remote code, request administrator access, or ask for broad tokens as a manual review point.

## 3. Test without trusting your workstation

1. Pin a release or full commit SHA instead of following a moving branch.
2. Run the project in a disposable environment with a test account.
3. Start with read-only, least-privilege credentials.
4. Record outbound hosts, files written, subprocesses, and permissions requested.
5. Run the repository's tests and one task-specific test of your own.
6. Document the version, license, owner, approval, and replacement plan.

## Stop and investigate when

- There is no license for code you plan to copy or distribute.
- The repository is archived, abandoned, or maintained only through automated updates.
- Source is missing and the release contains unexplained binaries.
- Installation pipes a network response directly into a shell.
- Examples require a production token, root access, or permissions unrelated to the task.
- CI uses unpinned third-party actions or mutable dependencies in sensitive paths.
- The README promises features that do not appear in tests, releases, or source.

## Short decision record

For every adopted repository, keep:

```text
Need:
Repository and pinned revision:
License:
Evidence of maintenance:
Permissions and secrets required:
Tests run:
Known risks:
Owner and review date:
Exit or replacement plan:
```

## Official references

- GitHub, [Searching for repositories](https://docs.github.com/en/search-github/searching-on-github/searching-for-repositories)
- GitHub, [Code search syntax](https://docs.github.com/en/search-github/github-code-search/understanding-github-code-search-syntax)
- GitHub CLI, [`gh search repos`](https://cli.github.com/manual/gh_search_repos) and [`gh search code`](https://cli.github.com/manual/gh_search_code)
- GitHub, [About READMEs](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
- GitHub, [Licensing a repository](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository)
- GitHub, [Dependency graph](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependency-graph)
- GitHub, [Repository security advisories](https://docs.github.com/en/code-security/concepts/vulnerability-reporting-and-management/repository-security-advisories)
- GitHub, [Commit signature verification](https://docs.github.com/en/authentication/managing-commit-signature-verification/about-commit-signature-verification)
