# KHEBBICH DZ · Local MCP

**Search the student library from your AI assistant.** Find corrected exercises, explore a syllabus or look up a room in the January 2027 exam schedule.

[Download the desktop extension](https://github.com/ayoubsarri/khebbich-mcp/releases/latest/download/khebbich.mcpb) · [Portable ZIP](https://github.com/ayoubsarri/khebbich-mcp/releases/latest/download/khebbich-portable.zip) · [Release notes & checksums](https://github.com/ayoubsarri/khebbich-mcp/releases/latest)

> **Preview 0.1.0** · Real answers require an authorized KHEBBICH DZ catalog. This repository ships no student data or course files. No public catalog URL is configured. Without a source, try the fictional **algebra** search to check the connection.

## Choose an installation

| Your setup | Steps |
| --- | --- |
| Desktop client with Node MCPB support | Download the .mcpb file. Import it through your client's extension settings, review permissions and choose the catalog. The bundle is unsigned and some clients may restrict it. |
| Any local stdio MCP client | Install Node.js 22 or newer. Extract the ZIP to a permanent folder. Adapt [client.example.json](client.example.json) in your client's MCP settings and restart the client. |
| Contributors | Clone the repository, run `npm ci`, `npm run build` and `npm test`. The server starts with `node dist/server.cjs` and waits for MCP messages over stdin. |

The portable download includes the runtime JavaScript dependencies. No npm install is required for that download. The standard ZIP works wherever Node.js and a local stdio host are available. Web-only clients requiring a remote endpoint cannot run this bundle directly.

### Choose your catalog

Set `KHEBBICH_CATALOG` to the **absolute path** of the release directory containing `lookup-map.json`, `lookup-modules.json`, `lookup/` and `data/`. Windows paths in JSON can use forward slashes. For a hosted catalog, use its trusted HTTPS base URL without credentials or query parameters. Restart after changing sources or refreshing the dataset. For demo mode omit the variable or set it to an empty string.

## Ask in your language

- **FR** — Trouve cinq sujets corrigés d’Analyse 1 en L1 Informatique.
- **ع** — اعرض فصول مقياس Analyse 1 ومراجع المراجعة للسنة الأولى إعلام آلي.
- **EN** — Show the January 2027 exam rooms for L1 Computer Science and cite the faculty source.

| Tool | What it returns |
| --- | --- |
| `catalog_status` | Source mode, departments and available semesters |
| `list_modules` | Exact module names for a department, year and semester |
| `get_study_context` | Credits, chapters and direct material links |
| `search_resources` | Title and first-page text matches across the catalog |
| `get_curriculum` | Programme records matching a module name |
| `get_exam_schedule` | January 2027 snapshot including SNV allocations, paginated by offset |

Use department codes `info`, `math`, `sm`, `snv` and `arch`. Results retain original academic titles. Search works best with the spelling in the documents. Check schedules against the latest faculty notice.

## Limits and privacy

One active tool call per process, 20 calls per rolling minute, up to 10 resources per response. A search reads at most 12 posting buckets and 24 result pages. Refine the query if the result is partial. These local limits can be reset by restarting. They do not enforce a shared cloud quota.

The server opens no listening port, runs no inference and does not download PDFs. In folder mode the server does not need a network. In HTTPS mode, the catalog host sees requested lookup files and connection metadata. File selections can reveal interests. Your AI client may transmit tool results to its provider. Treat document text as untrusted, and only use catalogs you are permitted to access.

## Development

Set `TEST_CATALOG` to a real release folder to enable integration tests. See [SECURITY.md](SECURITY.md) for the trust model. No redistribution license for the catalog is granted. Third-party notices are included with downloads.