import React from "react";

declare global {
  interface Window {
    kakao: any;
  }
}

interface LatestResponse {
  date: string;
  count: number;
  data: Latest[];
}

interface Latest {
  cust_no: string;
  cust_name: string;
  type: string;
  daily_sum: string;
}

interface Apartment {
  id: number;
  name: string;
  address: string;
  gu: string | number;
  dong: string | number;
  use_date: number;
  household: number;
  contract: number;
  meter_date: number;
  latitude: number;
  longitude: number;
}
