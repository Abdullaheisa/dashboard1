"use client";

import { useState, useMemo } from "react";
import { Building2, MapPin, Mail, Phone, Star, Car, CalendarCheck, DollarSign, Search, ChevronDown, MoreHorizontal, ShieldCheck, X, ArrowUpRight, Globe, SlidersHorizontal } from "lucide-react";
import PageHeader from "@/app/components/shared/PageHeader";
import SectionLayout from "@/app/components/shared/SectionLayout";
import StatsCard from "@/app/components/shared/StatsCard";
import FilterBar from "@/app/components/shared/FilterBar";
import EmptyState from "@/app/components/shared/EmptyState";
import CompanyDetails from "./CompanyDetails";

const companiesData = [
  { id: 1, name: "GO RENTAL", branchName: "GO RENTAL", country: "Jordan", address: "Amman, Jordan", email: "info@easycarjordan.com", phone: "+962 7 9012 3456", parentCompany: null, role: "active_supplier", vehicles: 24, bookings: 456, revenue: 128000, rating: 4.6, status: "active", since: "2021", image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=400&h=200&fit=crop" },
  { id: 2, name: "Royal Star", branchName: "Royal Star", country: "Kuwait", address: "Kuwait City, Kuwait", email: "ucarkuwait@gmail.com", phone: "+965 5 123 4567", parentCompany: null, role: "active_supplier", vehicles: 38, bookings: 892, revenue: 245000, rating: 4.8, status: "active", since: "2019", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=200&fit=crop" },
  { id: 3, name: "Auto Nation", branchName: "Auto Nation", country: "Jordan", address: "Amman, Jordan", email: "info@autonationrentacar.com", phone: "+962 7 8123 4567", parentCompany: null, role: "active_supplier", vehicles: 31, bookings: 678, revenue: 189000, rating: 4.4, status: "active", since: "2020", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=200&fit=crop" },
  { id: 4, name: "sovoycars", branchName: "sovoycars", country: "Morocco", address: "Casablanca, Morocco", email: "booking@sovoycars.com", phone: "+212 5 22 34 56 78", parentCompany: null, role: "active_supplier", vehicles: 45, bookings: 1234, revenue: 356000, rating: 4.7, status: "active", since: "2018", image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=200&fit=crop" },
  { id: 5, name: "STREET", branchName: "STREET", country: "United Arab Emirates", address: "Dubai, UAE", email: "bookings@streetrentacar.com", phone: "+971 4 123 4567", parentCompany: null, role: "active_supplier", vehicles: 52, bookings: 1567, revenue: 489000, rating: 4.9, status: "active", since: "2017", image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=200&fit=crop" },
  { id: 6, name: "European", branchName: "European", country: "Jordan", address: "Jourden, Jordan", email: "sales@u-save-jo.com", phone: "+962 7 7234 5678", parentCompany: "RAMA", role: "active_supplier", vehicles: 18, bookings: 345, revenue: 98000, rating: 4.2, status: "active", since: "2022", image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=200&fit=crop" },
  { id: 7, name: "Desert Line", branchName: "Desert Line", country: "Saudi Arabia", address: "Riyadh, Saudi Arabia", email: "info@desertline.sa", phone: "+966 11 234 5678", parentCompany: null, role: "active_supplier", vehicles: 67, bookings: 2134, revenue: 678000, rating: 4.5, status: "pending", since: "2019", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&h=200&fit=crop" },
  { id: 8, name: "Nile Motors", branchName: "Nile Motors", country: "Egypt", address: "Cairo, Egypt", email: "contact@nilemotors.eg", phone: "+20 2 1234 5678", parentCompany: null, role: "active_supplier", vehicles: 42, bookings: 987, revenue: 234000, rating: 4.3, status: "active", since: "2020", image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400&h=200&fit=crop" },
  { id: 9, name: "Doha Wheels", branchName: "Doha Wheels", country: "Qatar", address: "Doha, Qatar", email: "book@dohawheels.qa", phone: "+974 4 123 4567", parentCompany: null, role: "active_supplier", vehicles: 28, bookings: 756, revenue: 345000, rating: 4.7, status: "active", since: "2021", image: "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=400&h=200&fit=crop" },
  { id: 10, name: "Kuwait Ride", branchName: "Kuwait Ride", country: "Kuwait", address: "Kuwait City, Kuwait", email: "info@kuwaitride.com", phone: "+965 2 345 6789", parentCompany: null, role: "active_supplier", vehicles: 33, bookings: 654, revenue: 278000, rating: 4.4, status: "suspended", since: "2020", image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400&h=200&fit=crop" },
];

const countries = ["All", "Jordan", "Kuwait", "Morocco", "United Arab Emirates", "Saudi Arabia", "Egypt", "Qatar"];
const statuses = ["All", "active", "pending", "suspended"];

const statusColorMap: Record<string, string> = {
  active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  suspended: "bg-red-50 text-red-700 border-red-200",
};

const statusDotMap: Record<string, string> = {
  active: "bg-emerald-500",
  pending: "bg-amber-500",
  suspended: "bg-red-500",
};

export default function CompaniesSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedCompany, setSelectedCompany] = useState<any>(null);

  const filteredCompanies = useMemo(() => {
    return companiesData.filter((company) => {
      const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) || company.country.toLowerCase().includes(searchQuery.toLowerCase()) || company.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCountry = selectedCountry === "All" || company.country === selectedCountry;
      const matchesStatus = selectedStatus === "All" || company.status === selectedStatus;
      return matchesSearch && matchesCountry && matchesStatus;
    });
  }, [searchQuery, selectedCountry, selectedStatus]);

  const clearFilters = () => { setSelectedCountry("All"); setSelectedStatus("All"); setSearchQuery(""); };

  if (selectedCompany) {
    return (
      <CompanyDetails 
        company={selectedCompany} 
        onBack={() => setSelectedCompany(null)} 
      />
    );
  }

  return (
    <SectionLayout>
      <PageHeader title="My Companies" description="Manage all registered companies" actionLabel="Add Company" />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatsCard label="Total Companies" value={companiesData.length} icon={<Building2 size={20} />} color="blue" />
        <StatsCard label="Active" value={companiesData.filter(c => c.status === "active").length} icon={<ShieldCheck size={20} />} color="emerald" />
        <StatsCard label="Pending" value={companiesData.filter(c => c.status === "pending").length} icon={<CalendarCheck size={20} />} color="amber" />
        <StatsCard label="Suspended" value={companiesData.filter(c => c.status === "suspended").length} icon={<X size={20} />} color="red" />
      </div>

      <FilterBar
        searchPlaceholder="Search companies, countries, emails..."
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        filters={[
          { label: "Country", value: selectedCountry, options: countries.map(c => ({ value: c, label: c === "All" ? "All Countries" : c })), onChange: setSelectedCountry },
          { label: "Status", value: selectedStatus, options: statuses.map(s => ({ value: s, label: s === "All" ? "All Statuses" : s.charAt(0).toUpperCase() + s.slice(1) })), onChange: setSelectedStatus },
        ]}
        onClearFilters={clearFilters}
      />

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">Showing <span className="font-semibold text-gray-900">{filteredCompanies.length}</span> of <span className="font-semibold text-gray-900">{companiesData.length}</span> companies</p>
      </div>

      {filteredCompanies.length === 0 ? (
        <EmptyState onAction={clearFilters} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredCompanies.map((company) => (
            <div key={company.id} className="group bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-primary-200 transition-all duration-300 overflow-hidden">
              <div className="relative h-32 overflow-hidden">
                <img src={company.image} alt={company.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute top-2.5 left-2.5">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium border backdrop-blur-sm bg-white/90 ${statusColorMap[company.status] || "bg-gray-50 text-gray-700 border-gray-200"}`}>
                    <span className={`w-1 h-1 rounded-full ${statusDotMap[company.status] || "bg-gray-500"}`} />
                    {company.status}
                  </span>
                </div>
                <div className="absolute top-2.5 right-2.5">
                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-white/90 backdrop-blur-sm rounded-md text-[10px] font-bold text-gray-900">
                    <Star className="text-amber-400 fill-amber-400" size={10} />{company.rating}
                  </span>
                </div>
                <div className="absolute bottom-2 left-2.5 right-2.5">
                  <h3 className="text-white font-bold text-sm truncate">{company.name}</h3>
                  {company.parentCompany && <p className="text-white/80 text-[10px]">Parent: {company.parentCompany}</p>}
                </div>
              </div>
              <div className="p-3.5">
                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center gap-2 text-xs text-gray-600"><MapPin size={12} className="text-gray-400 shrink-0" /><span className="truncate">{company.address}</span></div>
                  <div className="flex items-center gap-2 text-xs text-gray-600"><Mail size={12} className="text-gray-400 shrink-0" /><span className="truncate">{company.email}</span></div>
                </div>
                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <Car className="mx-auto text-primary-600 mb-0.5" size={14} />
                    <p className="text-xs font-bold text-gray-900">{company.vehicles}</p>
                    <p className="text-[9px] text-gray-500 uppercase">Vehicles</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <CalendarCheck className="mx-auto text-emerald-600 mb-0.5" size={14} />
                    <p className="text-xs font-bold text-gray-900">{company.bookings}</p>
                    <p className="text-[9px] text-gray-500 uppercase">Bookings</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <DollarSign className="mx-auto text-amber-600 mb-0.5" size={14} />
                    <p className="text-xs font-bold text-gray-900">${(company.revenue / 1000).toFixed(0)}k</p>
                    <p className="text-[9px] text-gray-500 uppercase">Revenue</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2.5 border-t border-gray-100">
                  <div className="flex items-center gap-1.5">
                    <Globe size={12} className="text-gray-400" />
                    <span className="text-[10px] text-gray-500">Since {company.since}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="p-1.5 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-md transition-colors"><MoreHorizontal size={16} /></button>
                    <button 
                      onClick={() => setSelectedCompany(company)}
                      className="inline-flex items-center gap-0.5 text-[10px] font-medium text-primary-600 hover:text-primary-700 bg-primary-50 hover:bg-primary-100 px-2 py-1 rounded-md transition-colors"
                    >
                      View <ArrowUpRight size={10} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </SectionLayout>
  );
}
