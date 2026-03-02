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

interface YoyResponse {
  date: string;
  count: number;
  data: Yoy[];
}

interface Yoy {
  cust_no: string;
  cust_name: string;
  lastYear: string;
  thisYear: string;
  diff: string;
}

interface Place {
  cust_no: string;
  meter_no: string;
  cust_name: string;
  building_name: string;
  type: string;
  dong: string;
  life_classification  : string;
  site_area: string;
  total_floor_area: string;
  region: string; 
  building_area: string;
  floor_area_ratio: string;
  structure_type: string;
  building_use: string;
  floor_count: string;
  roof_type: string;
  contract_power: string;
  max_demand_power: string;
  max_summer: number;
  max_winter: number;
  pay_month_avg: number;
  pay_month_save: number;
  solar_capa: number;   
  phone: string;
  address: string;
  latitude: number;
  longitude: number;
  created_at            DateTime     @default(now())
  updated_at            DateTime     @updatedAt
  power_data   power_data[]
}

interface PlaceSearched {
  id: string;
  name: string;
  address: string;
  count: number;
}