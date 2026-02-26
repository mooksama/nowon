import { KWH_TO_TC02, TREE_ABSORPTION_TO_KGC02 } from "@/constants";

export const fetcher = (url: string) => fetch(url).then((r) => r.json());

export const formatNumber = (num: string) =>
  Number(num).toLocaleString("ko-KR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

export const adjustDigitElec = (value: number) => {
  if (value == 0) {
    return "-";
  } else if (value >= 1000000) {
    return Math.round(value / 1000000).toLocaleString("ko-kr") + "G";
  } else if (value < 1000000) {
    return Math.round(value / 1000).toLocaleString("ko-kr") + "M";
  }
};

export const adjustDigitGas = (value: number) => {
  if (value == 0) {
    return "-";
  } else if (value >= 1000000) {
    return Math.round(value / 1000000).toLocaleString("ko-kr") + "㎢";
  } else if (value >= 10000) {
    return (Math.round(value / 10000) / 100).toLocaleString("ko-kr") + "㎢";
  } else if (value < 10000) {
    return Math.round(value).toLocaleString("ko-kr") + "㎡";
  }
};

export const adjustDigitWithoutUnit = (value: number) => {
  return Math.round(value / 1000000).toLocaleString("ko-kr");
};

export const percent = (numerator: number, denominator: number) => {
  if (numerator / denominator === 0) return "-";
  if (numerator / denominator < 0.1) return "";
  return ((numerator / denominator) * 100).toFixed(1) + "%";
};

export const percentIncreaseRate = (numerator: number, denominator: number) => {
  return ((numerator / denominator) * 100 - 100).toFixed(1) + "%";
};

export const calculateCashback = (value: number) => {
  const result =
    value <= 10000
      ? 200000
      : value <= 25000
      ? 525000
      : value <= 40000
      ? 975000
      : value <= 60000
      ? 1500000
      : value <= 75000
      ? 2025000
      : value <= 90000
      ? 2475000
      : value <= 110000
      ? 3000000
      : 3300000;
  return result.toLocaleString("ko-kr");
};

export const calculateNumberOfTrees = (value: number) => {
  return Math.floor((value * KWH_TO_TC02 * 1000) / TREE_ABSORPTION_TO_KGC02);
};

export const calculateTreeAbsorption = (value: number) => {
  return (value * KWH_TO_TC02).toFixed(2);
};
