import { getDatabase } from "../../lib/production.mjs";
import { handleContributorWebhook } from "../../lib/contributors.mjs";

export default {
  async fetch(request) {
    try { return await handleContributorWebhook(request, getDatabase); }
    catch (error) {
      console.error("Contributor webhook error:", error?.name ?? "Error");
      return new Response(JSON.stringify({ error: "Contributor update could not be processed." }), { status: 503, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
    }
  },
};
