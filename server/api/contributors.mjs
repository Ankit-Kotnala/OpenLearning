import { getDatabase } from "../lib/production.mjs";
import { handleContributorRead } from "../lib/contributors.mjs";

export default {
  async fetch(request) {
    try { return await handleContributorRead(request, getDatabase); }
    catch (error) {
      console.error("Contributor read API error:", error?.name ?? "Error");
      return new Response(JSON.stringify({ error: "Contributor data is temporarily unavailable." }), { status: 503, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
    }
  },
};
