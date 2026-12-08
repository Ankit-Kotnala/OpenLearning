import { MongoClient } from "mongodb";
import { backfillContributors } from "../lib/contributors.mjs";

const args = new Set(process.argv.slice(2));
if ([...args].some((arg) => !["--apply", "--dry-run", "--help"].includes(arg)) || (args.has("--apply") && args.has("--dry-run"))) {
  console.error("Usage: npm run contributors:backfill -- [--dry-run | --apply]");
  process.exit(2);
}
if (args.has("--help")) {
  console.log("Backfill merged pull requests and default-branch commits. The default is a read-only dry run; pass --apply to write MongoDB.");
  process.exit(0);
}
const apply = args.has("--apply");
if (apply && !process.env.MONGODB_URI) {
  console.error("Set MONGODB_URI in the API environment before running the contributor backfill.");
  process.exit(1);
}

let client;
try {
  let db = null;
  if (apply) {
    client = new MongoClient(process.env.MONGODB_URI, { maxPoolSize: 3, serverSelectionTimeoutMS: 10000 });
    await client.connect();
    db = client.db("openlearning");
  }
  const result = await backfillContributors(db, { apply });
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  console.error("Contributor backfill failed:", error?.message ?? error?.name ?? "Error");
  process.exitCode = 1;
} finally {
  await client?.close().catch(() => {});
}
