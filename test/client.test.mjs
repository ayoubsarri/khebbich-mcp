import test from "node:test";
import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
async function connect(t, catalog = "") {
  const client = new Client({ name: "test", version: "1" });
  await client.connect(
    new StdioClientTransport({
      command: process.execPath,
      args: [process.env.TEST_SERVER || "dist/server.cjs"],
      env: { KHEBBICH_CATALOG: catalog },
    }),
  );
  t.after(() => client.close());
  return client;
}
const call = async (c, name, args = {}) =>
  JSON.parse((await c.callTool({ name, arguments: args })).content[0].text);
test("stdio, discovery, demo, invalid input and limits", async (t) => {
  const c = await connect(t);
  assert.equal((await c.listTools()).tools.length, 6);
  assert.equal((await call(c, "catalog_status")).mode, "demo");
  assert.equal(
    (await call(c, "search_resources", { query: "algebra" })).items.length,
    1,
  );
  assert.ok(
    (
      await c.callTool({
        name: "search_resources",
        arguments: { query: "test", limit: 100 },
      })
    ).isError,
  );
  for (let i = 0; i < 18; i++) await call(c, "catalog_status");
  assert.ok((await call(c, "catalog_status")).error);
});
test("invalid source fails closed", async (t) => {
  const c = await connect(t, "http://invalid.example");
  assert.ok((await call(c, "catalog_status")).error);
});
test("release integration", { skip: !process.env.TEST_CATALOG }, async (t) => {
  const c = await connect(t, process.env.TEST_CATALOG);
  assert.equal((await call(c, "catalog_status")).semesters.length, 49);
  const a = { department: "info", year: "L1", semester: "S1" };
  assert.ok((await call(c, "list_modules", a)).modules.includes("Analyse 1"));
  assert.ok(
    (await call(c, "get_study_context", { ...a, module: "Analyse 1" })).items
      .length,
  );
  for (const query of ["Algèbre", "الجزائر", "analyse 1"])
    assert.ok((await call(c, "search_resources", { query })).items.length);
  assert.ok(
    (await call(c, "get_curriculum", { department: "info", query: "analyse" }))
      .items.length,
  );
  assert.equal(
    (await call(c, "get_exam_schedule", { department: "snv" })).total,
    20,
  );
});
