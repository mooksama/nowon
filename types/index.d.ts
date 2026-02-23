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

interface DongInfo {
  gu: string;
  dong: string;
}

interface Consumption {
  id: number;
  apartment_id: number;
  year: number;
  month: number;
  consumption: number;
}

interface ApartmentWithConsumption extends Apartment {
  consumption: Consumption[];
}

interface ConsumptionDiff {
  apartment_id: number;
  name: string;
  address: string;
  consumption2021: number;
  consumption2022: number;
  increased: number;
}

export interface ApartmentResponse {
  searchedApartmentSorted: Apartment[];
  dongList: DongInfo[];
  targeting: ApartmentWithConsumption;
  top10ConsumptionDiff: ConsumptionDiff[];
}

export interface RankResponse {
  top10ConsumptionDiff: ConsumptionDiff[];
}

interface RegionWithConsumption {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  type_residential: number;
  type_industrial: number;
  type_general: number;
  type_other: number;
  type_all: number;
}

interface RegionAllConsumption {
  _sum: {
    type_residential: number;
    type_industrial: number;
    type_general: number;
    type_other: number;
    type_all: number;
  };
  year: number;
}

export interface TargetRegionResponse {
  regionMainWithConsumption: RegionWithConsumption[];
  regionSubWithConsumption: RegionWithConsumption[];
  targeting: {
    name: string;
    type: string;
    latitude: number;
    longitude: number;
  };
}

export interface TotalRegionResponse {
  elec: RegionAllConsumption[];
  gas: RegionAllConsumption[];
}

export interface DonutResponse {
  elec: RegionAllConsumption[];
  gas: RegionAllConsumption[];
}

interface Solar {
  id: number;
  name: string;
  address: string;
  gu: string | number;
  dong: string;
  type: number;
  volume: number;
  latitude: number;
  longitude: number;
  install_year: number;
}

interface SolarSum {
  _sum: {
    volume: number;
  };
  _count: {
    id: number;
  };
  install_year: number;
}

interface SolarType {
  _count: {
    id: number;
  };
  type: number;
  install_year: number;
}

export interface SolarResponse {
  solar: Solar[];
  solarCount: number;
  solarSumList: SolarSum[];
  solarTypeList: SolarType[];
}

export interface SolarChartResponse {
  solarSumList: SolarSum[];
}

interface Campaign {
  id: number;
  category: number;
  date: string;
  household: number;
  save_into: number;
  save_away: number;
  money_into: number;
  money_away: number;
}

export interface CampaignResponse {
  campaign: Campaign[];
}

export interface TreeDashboardProps {
  page: string;
}

export interface ChartProps {
  isMobile: boolean;
}

export interface BarChart__placeConsumptionProps {
  series2021: number[];
  series2022: number[];
  isMobile: boolean;
}

export interface LineChart__placeSummerWinterProps {
  seriesSummer: number[];
  seriesWinter: number[];
  isMobile: boolean;
}

interface KpxEnergySourceItemType {
  baseDatetime: string;
  fuelPwr1: number;
  fuelPwr2: number;
  fuelPwr3: number;
  fuelPwr4: number;
  fuelPwr5: number;
  fuelPwr6: number;
  fuelPwr7: number;
  fuelPwr8: number;
  fuelPwr9: number;
  fuelPwrTot: number;
  rn: number;
}

export interface KpxEnergySourceType {
  item: KpxEnergySourceItemType[];
}

export interface ChartArticleProps {
  title: string;
  auxInfo: string;
  children: React.ReactNode;
  isMultiChart: boolean;
}
