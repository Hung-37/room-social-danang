import { createHash } from "node:crypto";
import training from "./rent-model.json";
import { comparableRent } from "./rent-neighbors.js";

export function rentComparison(listing: Record<string, unknown>) {
  if (typeof listing.externalId !== "string" || typeof listing.clusterId !== "string" || !(Number(listing.price) > 0)) return null;
  const key = createHash("sha256").update(listing.externalId).digest("hex").slice(0,24);
  return comparableRent(training, listing.clusterId, Number(listing.area), key);
}
