import { getDatabase } from "../../lib/production.mjs";
import { handleContributorSync } from "../../lib/contributors.mjs";

export default {
  async fetch(request) {
    try { return await handleContributorSync(request, getDatabase); }
    catch (error) {
      console.error("Contributor scheduled sync error:", error?.name ?? "Error");
      const message = error?.message?.includes("initial contributor backfill") ? error.message : "Contributor sync could not be completed.";
      return new Response(JSON.stringify({ error: message }), { status: 503, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
    }
  },
};
