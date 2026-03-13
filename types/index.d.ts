import { Stringifier } from "@/node_modules/postcss/lib/postcss";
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
  total_floor_area: number;
  latitude: number;
  longitude: number;
  daily_sum: string;
  hourly: number[];
}

interface LatestFormValue {
  type: string;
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

interface YoyFormValue {
  month: number;
  type: string;
}

interface Place {
  cust_no: string;
  meter_no: string;
  cust_name: string;
  building_name: string;
  type: string;
  dong: string;
  life_classification: string;
  site_area: number;
  total_floor_area: number;
  region: string;
  building_area: number;
  floor_area_ratio: number;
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
  created_at: string;
  updated_at: string;
  power_data: object[];
}

interface PlaceSearched {
  cust_no: string;
  cust_name: string;
  address: string;
  count: number;
}

interface PlaceResponse {
  list: PlaceSearched[];
  target: {
    targeting: Place;
    yoyDaily: [{ day: number; lastYear: string; thisYear: string }];
    yoyMonthly: [
      {
        month: number;
        lastYear: string;
        thisYear: string;
      }
    ];
  };
}

interface BarChartInCardProps {
  seriesHourly: number[];
  isMobile: boolean;
}

interface BarChart__DayProps {
  seriesDaily: number[];
  date: string;
  isMobile: boolean;
}

interface BarChart__DailyProps {
  seriesLastYear: number[];
  seriesThisYear: number[];
  days: number[];
  isMobile: boolean;
}

interface BarChart__MonthlyProps {
  seriesLastYear: number[];
  seriesThisYear: number[];
  isMobile: boolean;
}

interface ChartArticleProps {
  title: string;
  auxInfo: string;
  children: React.ReactNode;
  isMultiChart: boolean;
}

type PlaceType =
  | "체육"
  | "문화집회"
  | "주민센터"
  | "보건소"
  | "커뮤니티"
  | "노유자"
  | "카페";
