type CollectorOutcome = {
  data: { sourceName: string; status: string; error?: string }[];
  meta: {
    collected: number;
    duplicates: number;
    rejected: unknown[];
    autoArchived?: number;
    persistence: { saved: number; inserted?: number; refreshed?: number; status: string; errors: string[] };
  };
};

export function collectorOutcomeMessage({ data, meta }: CollectorOutcome): string {
  const { persistence } = meta;
  const messages = [`Đã lưu ${persistence.saved}/${meta.collected} tin vào MySQL.`];
  if (persistence.inserted !== undefined && persistence.refreshed !== undefined) {
    messages.push(`Tin mới: ${persistence.inserted}. Tin đã có, cập nhật lại: ${persistence.refreshed}.`);
  }
  messages.push(`Bỏ qua do trùng: ${meta.duplicates}. Loại theo quy định: ${meta.rejected.length}.`);
  if (meta.autoArchived) messages.push(`Tự ẩn sau khi lưu do gần trùng: ${meta.autoArchived}.`);
  for (const source of data.filter(source => source.status === "error")) {
    messages.push(`${source.sourceName}: ${source.error || "Không đọc được nguồn."}`);
  }
  if (persistence.status !== "saved") {
    messages.push(...(persistence.errors.length ? persistence.errors : ["Chưa hoàn tất bước lưu vào MySQL."]));
  }
  return messages.join(" ");
}
