<h1 align="center"><img src="docs/media/cover-khebicho.jpg" alt="KHEBBICH DZ · خَبّيش — Search your university library from your AI assistant" width="100%"></h1>

<p align="center">
  <b>English</b> &nbsp; · &nbsp; <a href="docs/FR.md">Français</a> &nbsp; · &nbsp; <a href="docs/AR.md">العربية</a>
</p>

<p align="center">
  <a href="https://github.com/ayoubsarri/khebbich-mcp/releases/latest/download/khebbich.mcpb"><img src="docs/media/desktop.svg" width="226" alt="Download desktop extension (.mcpb)"></a>
  &nbsp;
  <a href="https://github.com/ayoubsarri/khebbich-mcp/releases/latest/download/khebbich-portable.zip"><img src="docs/media/portable.svg" width="226" alt="Download portable ZIP"></a>
</p>

<p align="center">
  <a href="https://github.com/ayoubsarri/khebbich-mcp/releases/latest">Release notes &amp; checksums</a> &nbsp; · &nbsp;
  <a href="#quick-start">Quick start</a> &nbsp; · &nbsp;
  <a href="#tool-reference">Tool reference</a> &nbsp; · &nbsp;
  <a href="https://github.com/ayoubsarri/khebbich-mcp/actions/workflows/ci.yml">Build status</a>
</p>

**KHEBBICH DZ** connects a local MCP-compatible assistant to the student library at the Faculté des Sciences, Université d’Alger 1. Ask for a module’s chapters, find exercises with solutions or check an exam room. The assistant can return links to the original materials.

> [!IMPORTANT]
> **Preview 0.1.0** · Both downloads contain the same server. Bring an authorized catalog for real results. No public catalog URL is configured yet. You can test the connection immediately with the built-in demo.

## Quick start

**1. Choose one download**

| If your assistant supports… | Use |
| --- | --- |
| Node-based desktop extensions | [Desktop extension](https://github.com/ayoubsarri/khebbich-mcp/releases/latest/download/khebbich.mcpb) · Import the unsigned bundle in extension settings. Review permissions before enabling it. |
| A local command over stdio | [Portable ZIP](https://github.com/ayoubsarri/khebbich-mcp/releases/latest/download/khebbich-portable.zip) · Extract it, install [Node.js 22+](https://nodejs.org/) and adapt [client.example.json](client.example.json). Dependencies are bundled. |

<details>
<summary><b>Show portable client configuration</b></summary>

Replace the path with the location of the extracted file. On Windows, forward slashes work in JSON. Restart the assistant after saving.

```json
{
  "mcpServers": {
    "khebbich-dz": {
      "command": "node",
      "args": ["/absolute/path/to/server.cjs"]
    }
  }
}
```

This configuration starts in demo mode. A web-only client that requires a remote MCP endpoint cannot launch the local server.

</details>

**2. Check the connection**

Leave the catalog setting empty and ask your assistant:

> Use `catalog_status`, then call `search_resources` with the query `algebra`.

Expect `mode: demo` and **Fictional algebra worksheet • demo only**. A successful demo confirms that the assistant can call the server.

**3. Connect the library**

Enter a trusted HTTPS catalog base URL or an absolute release folder in the extension settings. For the ZIP, set `KHEBBICH_CATALOG` in [the client configuration](client.example.json). Restart the assistant and check that `catalog_status` returns `folder` or `remote`.

<details>
<summary>What belongs in the release folder?</summary>

```text
release/
├── data/
│   ├── curriculum_index.json
│   ├── canevas.json
│   └── exam_planning_s1_2027.json
├── lookup/
├── lookup-map.json
└── lookup-modules.json
```

Choose the folder containing both maps. For HTTPS, use the equivalent base URL without credentials, query parameters or fragments. Restart when the catalog changes.

</details>

## Try a study session

<img src="docs/media/flow.jpg" width="100%" alt="Analyse 1 study session. Find the module, check its syllabus, then open an exercise with a worked solution.">

**FR** · Trouve le module Analyse 1 en L1 Informatique, semestre 1. Donne-moi les chapitres et trois liens vers des exercices corrigés.

<p dir="rtl"><b>العربية</b> · ابحث عن مقياس التحليل 1 للسنة الأولى إعلام آلي، السداسي الأول. اعرض الفصول وثلاثة روابط لتمارين محلولة.</p>

**EN** · Find Analyse 1 in first-year Computer Science, semester 1. List the chapters and link to three exercises with solutions.

## Tool reference

| Tool | When to use it |
| --- | --- |
| [`catalog_status`](docs/TOOLS.md#catalog_status) | Check the connected source and available semesters. |
| [`list_modules`](docs/TOOLS.md#list_modules) | Find the exact course title in a semester. |
| [`get_study_context`](docs/TOOLS.md#get_study_context) | Get credits, chapter titles and direct links in one call. |
| [`search_resources`](docs/TOOLS.md#search_resources) | Match words in titles and indexed first-page text. |
| [`get_curriculum`](docs/TOOLS.md#get_curriculum) | Compare official programme entries by module name. |
| [`get_exam_schedule`](docs/TOOLS.md#get_exam_schedule) | Look up the January 2027 schedule or SNV room allocations. |

[Copy example arguments for all six tools →](docs/TOOLS.md)

## Privacy and limits

- **Local by default.** The server opens no listening port. Folder mode works offline. Your assistant may still send results to its AI provider.
- **Read-only access.** The server returns links. It never downloads course PDFs. External resources may require permission or channel membership. Treat retrieved text as untrusted.
- **Bounded searches.** Each process handles one call at a time and 20 calls per rolling minute. Resource responses contain up to 10 links. [Details and examples](docs/TOOLS.md#limits)
- **Dated schedules.** Confirm exam times and room assignments against the latest faculty notice.

<details>
<summary><b>Build and test from source</b></summary>

Use Node.js 22 or newer.

```sh
git clone https://github.com/ayoubsarri/khebbich-mcp.git
cd khebbich-mcp
npm ci
npm run build
npm test
```

Set `TEST_CATALOG` to a real release folder to run the optional integration suite. Start the server with `npm start`. It waits for MCP messages on standard input.

Read the [security policy](SECURITY.md) before connecting a catalog. Third-party notices are included in both downloads. No catalog redistribution rights are granted.

</details>

<br>

<img src="docs/media/foot.jpg" width="100%" alt="KHEBBICH DZ · Faculté des Sciences, Alger 1 · QUANTA">