import { readFileSync, writeFileSync } from "node:fs";
import { comparableRent, median } from "../lib/server/rent-neighbors.js";

const groups = JSON.parse(readFileSync(new URL("../data/fixtures/rent-comparables.json", import.meta.url)));
const training = [], holdout = [];
for (const cluster of new Set(groups.map(row => row.cluster))) {
  const rows = groups.filter(row => row.cluster === cluster).sort((a,b) => a.ids[0].localeCompare(b.ids[0]));
  rows.forEach((row,i) => ((rows.length >= 5 && i % 5 === 0) ? holdout : training).push(row));
}
let estimated = 0, error = 0, baselineError = 0;
for (const row of holdout) {
  const prediction = comparableRent(training,row.cluster,row.area,row.ids[0]);
  if (!prediction) continue;
  const localMedian = median(training.filter(r => r.cluster === row.cluster).map(r => r.rent));
  baselineError += Math.abs(localMedian - row.rent);
  error += Math.abs(prediction.monthly - row.rent);
  estimated++;
}
if (!estimated) throw Error("No eligible holdout listings");
console.log({training: training.length, heldOut: holdout.length, estimated, baselineMAE: Math.round(baselineError/estimated), modelMAE: Math.round(error/estimated)});
writeFileSync(new URL("../lib/server/rent-model.json", import.meta.url),JSON.stringify(training) + "\n");
