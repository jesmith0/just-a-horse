# Publishing an MCP Server or Agent Plugin

If the product ships an MCP server, a coding-agent plugin, or an agent skill, a few files in its public repo decide where people can find it. Skip this file otherwise.

Registry details were checked against each registry's own docs on 2026-11-11 unless noted. They change often, so recheck the linked docs.

## Official MCP Registry First

Other directories can read from the official registry, so publishing there first may save separate submissions. It was labeled a preview when checked, so data resets are possible.

1. **Publish the package.** The registry stores metadata only. The server must already be on a supported package registry such as npm or PyPI. A remote server can skip this and list its URL under `remotes`.
2. **Mark the package as yours.** npm: `"mcpName"` in `package.json`. PyPI: `mcp-name: <name>` in the README.
3. **Generate `server.json`:** `brew install mcp-publisher`, then `mcp-publisher init`. The `name` must match the package marker.
4. **Prove the namespace.** `mcp-publisher login github` covers `io.github.<user>/*`. For `com.yourdomain/*`, use a DNS record or a key file on your site.
5. **Publish:** `mcp-publisher publish`, with the user's approval. A published version can't be changed.

`description` must be 1–100 characters; use `summary_100` from the [listing kit](listing-kit.md).

## Other Registry Files

| File | Registry | What to do |
|---|---|---|
| `glama.json` | Glama | Root file with `"$schema": "https://glama.ai/mcp/schemas/server.json"` and `"maintainers": ["your-github-username"]`. Required for repos owned by an organization; personal repos can claim by signing in with GitHub |
| `gemini-extension.json` | Gemini CLI extensions gallery | Public repo, the file at the root, and the GitHub topic `gemini-cli-extension`. Listed automatically |
| `.cursor-plugin/plugin.json` | Cursor Marketplace | Submit for manual review |
| `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` | Claude Code | `marketplace.json` lets anyone install with `/plugin marketplace add owner/repo`. Anthropic's own directory is a separate, reviewed submission |

## Checks Before Publishing

- Every manifest uses the same display name, description, and URL as the listing kit. Registry identifiers are separate: `server.json` `name` is a namespaced ID such as `io.github.yourname/your-server`.
- Descriptions fit each limit.
- The repo is public, with a license and a README that says what it does and how to install it. A closed-source remote server can still go in the official registry with endpoint details only.
- Versions match across `package.json`, `server.json`, and plugin manifests.
- No secrets, private endpoints, or personal details are in the files.

## Sources

- [Official MCP Registry](https://github.com/modelcontextprotocol/registry) and its [overview](https://modelcontextprotocol.io/registry/about.md)
- [What is glama.json](https://glama.ai/blog/2025-07-08-what-is-glamajson)
- [Releasing Gemini CLI extensions](https://geminicli.com/docs/extensions/releasing/)
- [Cursor plugins](https://cursor.com/docs/plugins)
- [Publishing Claude Code plugins](https://code.claude.com/docs/en/plugins/publish.md)
