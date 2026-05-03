"use client";

import StatsCards from "@/app/components/StatsCards";
import BookingsByCountryChart from "@/app/components/BookingsByCountryChart";
import MonthlyBookingsChart from "@/app/components/MonthlyBookingsChart";
import TopVehiclesChart from "@/app/components/TopVehiclesChart";
import CompanyPerformanceChart from "@/app/components/CompanyPerformanceChart";
import RecentBookingsTable from "@/app/components/RecentBookingsTable";
import CountriesOverview from "@/app/components/CountriesOverview";

export default function DashboardOverview() {
  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8">
      <StatsCards />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        <BookingsByCountryChart />
        <MonthlyBookingsChart />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        <div className="md:col-span-2 xl:col-span-2"><TopVehiclesChart /></div>
        <div className="md:col-span-2 xl:col-span-1"><CompanyPerformanceChart /></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        <div className="md:col-span-1"><CountriesOverview /></div>
        <div className="md:col-span-1 xl:col-span-2"><RecentBookingsTable /></div>
      </div>
    </div>
  );
}
