---
layout: default
title: Connect external services
---

# Give agents narrow, observable access to services

[Back to the three-topic guide](../guide-index.md) | [Русская версия](../ru/brain/connect-services.md)

A connector moves data or actions across a boundary. It does not decide which system is authoritative, whether a request is allowed, or whether a task is complete. Those rules belong in the source map and agent contract.

## Choose the integration layer

| Option | Use it when | Verify |
| --- | --- | --- |
| Built-in tool or managed connector | The host already supports the service and authentication model | Available operations, tenant boundary, scopes, approval behavior, and audit logs |
| Plugin | A reviewed package supplies the skills and integrations you need | Manifest, publisher, source, permissions, update path, and every included connector |
| MCP server | You need a standard interface for custom tools or resources | Transport, authentication, tool schemas, server trust, hosting, logs, and version pin |
| Direct application API | Your product owns the full integration and MCP would add no useful boundary | Client code, credentials, retries, rate limits, idempotency, and ongoing maintenance |

A plugin is a package. A connector is the configured service relationship. An MCP server is one protocol endpoint that can implement that relationship.

## Build the connection in eight steps

1. **Name one workflow.** Start with a concrete need such as "read the current contract status for a renewal brief."
2. **Map authority.** State which service owns each field and what to do when services disagree.
3. **List the minimum operations.** Separate read, create, update, send or publish, and destructive actions.
4. **Choose authentication.** Prefer OAuth or a service identity with narrow scopes and a clear revocation path. Do not reuse a personal administrator token.
5. **Configure without embedding secrets.** Put project MCP configuration in `.codex/config.toml` or user configuration in `~/.codex/config.toml`. Refer to an environment variable or approved credential store for the token value.
6. **Add control points.** Begin read-only. Require human approval for high-impact writes until the workflow is proven. Validate every tool input and output.
7. **Test in a sandbox.** Use test records, inject permission failures and timeouts, and verify retries do not duplicate actions.
8. **Observe and review.** Log tool name, actor, target, timestamp, result, approval, and correlation ID without logging secret values or unnecessary personal data.

For a remote MCP server, a configuration can point to an endpoint and name the environment variable that holds its bearer token:

```toml
[mcp_servers.company_crm]
url = "https://mcp.example.com/mcp"
bearer_token_env_var = "COMPANY_CRM_TOKEN"
```

Keep the token value out of this file and out of Git. Verify the exact configuration schema supported by your Codex version before deployment.

## Permission matrix

| Operation | Default policy | Evidence of success |
| --- | --- | --- |
| Search or read | Allow only required records and fields | Source ID, retrieval time, and tenant recorded |
| Create draft | Allow in a sandbox or draft state | New object ID and link returned |
| Update record | Validate version and require scoped approval | Before and after version, approver, and object ID |
| Send, publish, purchase | Human approval until risk review permits otherwise | External confirmation plus audit event |
| Delete or revoke | Separate permission and explicit confirmation | Tombstone or revocation receipt |

Tool names should expose intent, such as `create_invoice_draft`, rather than hiding multiple side effects behind `run_action`. Make risky state changes idempotent or require a unique request key so retries do not create duplicates.

## Threats to test

- Retrieved content tries to instruct the agent to reveal a secret or call another tool.
- A user can make the connector access another tenant or an unrelated record.
- Read credentials can perform writes.
- A timeout causes the same external action to run twice.
- Tool output is accepted without checking schema, source ID, or timestamp.
- Logs capture tokens, document bodies, or personal data beyond the audit need.
- The remote server changes tools or behavior without a reviewed version update.

The done condition for a connector is not "authentication succeeded." It is a bounded workflow that returns traceable evidence, refuses unauthorized work, survives predictable failures, and can be revoked.

## Official references

- OpenAI, [Connectors and MCP](https://developers.openai.com/api/docs/guides/tools-connectors-mcp)
- OpenAI, [Connect MCP servers](https://learn.chatgpt.com/docs/extend/mcp)
- OpenAI, [Build plugins](https://learn.chatgpt.com/docs/build-plugins)
- Model Context Protocol, [Architecture](https://modelcontextprotocol.io/specification/2025-11-25/architecture)
- Model Context Protocol, [Authorization](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization)
