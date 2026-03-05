export const fetcher = (url: string) => fetch(url).then((r) => r.json());

export const formatNumber = (num: number | string) =>
  Number(num).toLocaleString("ko-KR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

export const formatNumberWithPoint = (num: number | string) =>
  Number(num).toLocaleString("ko-KR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

export function formatKoreanUnit(value: number): string {
  if (value >= 1_000_000) {
    return (value / 1_000_000).toFixed(1) + "백만";
  }
  if (value >= 10_000) {
    return (value / 10_000).toFixed(1) + "만";
  }
  return value.toString();
}
