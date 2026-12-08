import { MongoClient } from "mongodb";
import { ensureContributorIndexes } from "../lib/contributors.mjs";

if (!process.env.MONGODB_URI) {
  console.error("Set MONGODB_URI in the server environment before initializing the database.");
  process.exit(1);
}

const client = new MongoClient(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 10000 });
try {
  await client.connect();
  const db = client.db("openlearning");
  for (const name of ["users", "progress", "contributors", "contributions", "contributor_sync_state", "github_deliveries"]) {
    const existing = await db.listCollections({ name }, { nameOnly: true }).toArray();
    if (!existing.length) await db.createCollection(name);
  }
  await ensureContributorIndexes(db);
  console.log("OpenLearning database is ready.");
} catch (error) {
  console.error("Database setup failed:", error?.name ?? "Error");
  process.exitCode = 1;
} finally {
  await client.close().catch(() => {});
}
