"use client";

import { useState } from "react";
import Sidebar from "@/app/components/Sidebar";
import Header from "@/app/components/Header";
import DashboardOverview from "@/app/sections/dashboard/DashboardOverview";
import ProfileSection from "@/app/sections/profile/ProfileSection";
import CompaniesSection from "@/app/sections/companies/CompaniesSection";
import BlogsSection from "@/app/sections/blogs/BlogsSection";
import ProfitMarginSection from "@/app/sections/profit-margin/ProfitMarginSection";
import VehiclesPhotosSection from "@/app/sections/vehicles-photos/VehiclesPhotosSection";
import VehiclesBulkUploadSection from "@/app/sections/vehicles-bulk-upload/VehiclesBulkUploadSection";
import CategoriesSection from "@/app/sections/categories/CategoriesSection";
import SpecificationsSection from "@/app/sections/specifications/SpecificationsSection";
import MembershipsSection from "@/app/sections/memberships/MembershipsSection";
import CustomersSection from "@/app/sections/customers/CustomersSection";
import RentalsSection from "@/app/sections/rentals/RentalsSection";
import RentalReviewsSection from "@/app/sections/rental-reviews/RentalReviewsSection";
import RentalTermsSection from "@/app/sections/rental-terms/RentalTermsSection";
import WhatIsIncludedSection from "@/app/sections/what-is-included/WhatIsIncludedSection";
import SubscribersSection from "@/app/sections/subscribers/SubscribersSection";
import BackgroundSettingsSection from "@/app/sections/background-settings/BackgroundSettingsSection";
import LogoutSection from "@/app/sections/logout/LogoutSection";

const pageTitles: Record<string, string> = {
  dashboard: "Dashboard",
  profile: "My Profile",
  companies: "My Companies",
  blogs: "Blog Management",
  profit: "Profit Margin",
  vehicles: "Vehicles Photos",
  bulk: "Vehicles Bulk Upload",
  categories: "Categories",
  specs: "Specifications",
  memberships: "Memberships",
  customers: "Customers",
  rentals: "Rentals",
  reviews: "Rental Reviews",
  terms: "Rental Terms",
  included: "What is included?",
  subscribers: "Subscribers",
  background: "Background Settings",
  logout: "Sign Out",
};

export default function Dashboard() {
  const [activeItem, setActiveItem] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderContent = () => {
    switch (activeItem) {
      case "profile": return <ProfileSection />;
      case "companies": return <CompaniesSection />;
      case "blogs": return <BlogsSection />;
      case "profit": return <ProfitMarginSection />;
      case "vehicles": return <VehiclesPhotosSection />;
      case "bulk": return <VehiclesBulkUploadSection />;
      case "categories": return <CategoriesSection />;
      case "specs": return <SpecificationsSection />;
      case "memberships": return <MembershipsSection />;
      case "customers": return <CustomersSection />;
      case "rentals": return <RentalsSection />;
      case "reviews": return <RentalReviewsSection />;
      case "terms": return <RentalTermsSection />;
      case "included": return <WhatIsIncludedSection />;
      case "subscribers": return <SubscribersSection />;
      case "background": return <BackgroundSettingsSection />;
      case "logout": return <LogoutSection />;
      case "dashboard":
      default: return <DashboardOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar 
        activeItem={activeItem} 
        onItemClick={setActiveItem} 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          title={pageTitles[activeItem] || "Dashboard"} 
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="flex-1 p-3 sm:p-4 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
