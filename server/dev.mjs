import { createServer } from "node:http";
import { getDatabase, handle } from "./lib/production.mjs";
import { handleContributorRead } from "./lib/contributors.mjs";

const port = Number(process.env.PORT ?? 8787);
createServer(async (req, res) => {
  try {
    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > 256 * 1024) {
        res.writeHead(413);
        res.end();
        return;
      }
      chunks.push(chunk);
    }
    const body = chunks.length ? Buffer.concat(chunks) : undefined;
    const url = new URL(req.url, "http://127.0.0.1:" + port);
    const request = new Request(url, { method: req.method, headers: req.headers, body });
    let result;
    if (url.pathname === "/api/contributors") {
      try { result = await handleContributorRead(request, getDatabase); }
      catch (error) {
        console.error("Contributor read API error:", error?.name ?? "Error");
        result = new Response(JSON.stringify({ error: "Contributor data is temporarily unavailable." }), { status: 503, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
      }
    } else result = await handle(request);
    res.writeHead(result.status, Object.fromEntries(result.headers));
    res.end(Buffer.from(await result.arrayBuffer()));
  } catch {
    res.writeHead(500);
    res.end();
  }
}).listen(port, "127.0.0.1", () => console.log("OpenLearning API listening on http://127.0.0.1:" + port));
