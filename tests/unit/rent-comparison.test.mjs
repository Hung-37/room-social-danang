import test from "node:test";
import assert from "node:assert/strict";
import { comparableRent } from "../../lib/server/rent-neighbors.js";

test("compares independent rooms of similar size, excluding the subject and its copies", () => {
  const rows = [16,20,24,20,80].map((area,i) => ({ cluster: "A", ids: ["r"+i], area, rent: (i+1)*1000000 }));
  rows[3].ids.push("copy");
  rows.push({ ...rows[0], cluster: "B", rent: 999 });
  assert.deepEqual(comparableRent(rows,"A",20,"copy"),{count:3,monthly:2000000,minArea:16,maxArea:24});
  assert.equal(comparableRent(rows,"B",20,"other"),null);
  assert.equal(comparableRent(rows,"A",NaN,"other"),null);
});
