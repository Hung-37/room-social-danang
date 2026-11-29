type Comparable = { ids: string[]; area: number; rent: number; cluster: string };
export function comparableRent(training: Comparable[], cluster: string, area: number, excludedId: string): { monthly: number; count: number; minArea: number; maxArea: number } | null;
export function median(values: number[]): number;
