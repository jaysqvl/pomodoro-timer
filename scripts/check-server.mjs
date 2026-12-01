import assert from "node:assert/strict";
import { createServer, preview } from "vite";
import test from "node:test";

const loopback = { host: "127.0.0.1", port: 0, strictPort: true, open: false };

test("the Vite development server serves the React entry and public assets", async (t) => {
  const server = await createServer({ server: loopback, logLevel: "error" });
  t.after(() => server.close());
  await server.listen();
  const base = `http://127.0.0.1:${server.httpServer.address().port}`;
  const page = await fetch(base);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /src="\/src\/index.jsx"/);
  const entry = await fetch(`${base}/src/index.jsx`);
  assert.equal(entry.status, 200);
  assert.match(entry.headers.get("content-type"), /javascript/);
  const favicon = await fetch(`${base}/favicon.ico`);
  assert.equal(favicon.status, 200);
  assert.match(favicon.headers.get("content-type"), /image\//);
  await favicon.arrayBuffer();
});

test("the production build serves its compiled entry", async (t) => {
  const server = await preview({ preview: loopback, logLevel: "error" });
  t.after(() => server.close());
  const base = `http://127.0.0.1:${server.httpServer.address().port}`;
  const page = await fetch(base);
  assert.equal(page.status, 200);
  const html = await page.text();
  assert.match(html, /id="root"/);
  const entry = html.match(/<script[^>]+src="([^"]+\.js)"/)?.[1];
  assert.ok(entry, "the built HTML should reference a bundled entry");
  const bundle = await fetch(new URL(entry, base));
  assert.equal(bundle.status, 200);
  assert.match(bundle.headers.get("content-type"), /javascript/);
  assert.ok((await bundle.arrayBuffer()).byteLength > 0);
});
