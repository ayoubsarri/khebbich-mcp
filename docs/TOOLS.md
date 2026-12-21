[← KHEBBICH DZ](../README.md)　/　[Français](FR.md)　/　[العربية](AR.md)

# Six tools for the academic catalog

Each example is the **arguments object** for an MCP tool call. Responses contain a JSON string in a text content block. Use `catalog_status` first to discover which data is available.

| Department | Code |
| --- | --- |
| Informatique | `info` |
| Mathématiques | `math` |
| Sciences de la matière | `sm` |
| Sciences de la nature et de la vie | `snv` |
| Architecture | `arch` |

## catalog_status

```json
{}
```

Returns the mode and, when configured, department names and semester keys. In demo mode the only other working tool is `search_resources` with the example query `algebra`.

## list_modules

```json
{"department":"info","year":"L1","semester":"S1"}
```

Copy a returned module title directly into `get_study_context`. Years run from L1 to L3 and M1 to M2. Use a semester present in the status response.

## get_study_context

```json
{"department":"info","year":"L1","semester":"S1","module":"Analyse 1","corrected":true,"limit":3}
```

Returns up to 30 chapters, available credits, coefficient and resource links. Omit `corrected` to include all materials. A response of `found: false` means the module name did not match for that semester.

## search_resources

```json
{"query":"analyse 1","department":"info","year":"L1","corrected":true,"limit":5}
```

Only `query` is required. Matching ignores case and diacritics and checks titles plus indexed first-page snippets. A partial response means the search reached its page budget. Narrow the terms or use the exact module.

## get_curriculum

```json
{"department":"info","query":"analyse","limit":3}
```

Returns matching module records grouped by their programme name, with up to 12 chapters per entry. Search using the original course language.

## get_exam_schedule

```json
{"department":"snv","year":"L1","offset":0,"limit":5}
```

Only `department` is required. The January 2027 snapshot contains room allocations for SNV and exam slots for the other departments. Increase `offset` by the number of records received until you reach `total`. Check the faculty source for updates.

## Limits

Queries accept 2–80 characters. A result limit defaults to 5 and accepts 1–10. Each search checks at most 12 distinct character sequences and 24 result pages. One call can run at a time. After 20 calls in a rolling minute, wait before retrying. These limits apply per process and reset when the server restarts.

If the catalog is unavailable, check your selected folder or trusted HTTPS base address, confirm that both lookup maps belong to the same release, then restart your assistant.