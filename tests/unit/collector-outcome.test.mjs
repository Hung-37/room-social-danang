import test from "node:test";
import assert from "node:assert/strict";
import { collectorOutcomeMessage } from "../../app/admin/collector-outcome.ts";

const meta = { collected: 30, duplicates: 21, rejected: [{}, {}, {}],
  persistence: { saved: 30, inserted: 0, refreshed: 30, status: "saved", errors: [] } };

test("explains a repeat scrape and the failed source independently", () => {
  const data = [{sourceName: "Phong Tro DN", status: "error", error: "HTTP 403"}];
  const message = collectorOutcomeMessage({data, meta});
  assert.match(message,/Tin mới: 0\. Tin đã có, cập nhật lại: 30/);
  assert.match(message,/Bỏ qua do trùng: 21\. Loại theo quy định: 3/);
  assert.match(message,/Phong Tro DN: HTTP 403/);
  assert.doesNotMatch(message,/Chưa hoàn tất bước lưu/);
});
test("keeps unsaved rows and post-save archives distinct from skipped duplicates", () => {
  const persistence = { saved: 28, inserted: 8, refreshed: 20, status: "partial", errors: ["Không lưu đủ tin vào MySQL."] };
  const message = collectorOutcomeMessage({data: [], meta: {...meta, persistence, autoArchived: 2}});
  assert.match(message,/Đã lưu 28\/30/);
  assert.match(message,/Tin mới: 8\. Tin đã có, cập nhật lại: 20/);
  assert.match(message,/Tự ẩn sau khi lưu do gần trùng: 2/);
  assert.match(message,/Không lưu đủ tin vào MySQL/);
});
