"use client";

import { ArrowLeft, Building2, MapPin, Mail, Phone, Star, Car, CalendarCheck, DollarSign, Globe, ShieldCheck, Clock, ExternalLink, User } from "lucide-react";
import StatsCard from "@/app/components/shared/StatsCard";

interface CompanyDetailsProps {
  company: any;
  onBack: () => void;
}

export default function CompanyDetails({ company, onBack }: CompanyDetailsProps) {
  if (!company) return null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <button 
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-primary-600 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Companies
        </button>
        <div className="flex gap-2">
          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${
            company.status === 'active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 
            company.status === 'pending' ? 'bg-amber-50 text-amber-700 border-amber-200' : 
            'bg-red-50 text-red-700 border-red-200'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${
              company.status === 'active' ? 'bg-emerald-500' : 
              company.status === 'pending' ? 'bg-amber-500' : 
              'bg-red-500'
            }`} />
            {company.status.charAt(0).toUpperCase() + company.status.slice(1)}
          </span>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="relative h-48 sm:h-64">
          <img src={company.image} alt={company.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">{company.name}</h1>
              <div className="flex flex-wrap gap-4 text-white/90 text-sm">
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} />
                  {company.address}
                </div>
                <div className="flex items-center gap-1.5">
                  <Globe size={14} />
                  {company.country}
                </div>
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-white">
                <div className="flex items-center gap-2 mb-1">
                  <Star className="text-amber-400 fill-amber-400" size={16} />
                  <span className="text-xl font-bold">{company.rating}</span>
                </div>
                <p className="text-xs text-white/70">Average Rating</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Company Overview</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {company.name} is a leading car rental provider in {company.country}, established in {company.since}. 
                  With a fleet of {company.vehicles} vehicles and a track record of {company.bookings} successful bookings, 
                  they provide exceptional service to customers across the region.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                  <Car className="text-primary-600 mb-2" size={20} />
                  <p className="text-xl font-bold text-gray-900">{company.vehicles}</p>
                  <p className="text-xs text-gray-500">Fleet Size</p>
                </div>
                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                  <CalendarCheck className="text-emerald-600 mb-2" size={20} />
                  <p className="text-xl font-bold text-gray-900">{company.bookings}</p>
                  <p className="text-xs text-gray-500">Total Bookings</p>
                </div>
                <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                  <DollarSign className="text-amber-600 mb-2" size={20} />
                  <p className="text-xl font-bold text-gray-900">${(company.revenue / 1000).toFixed(0)}k</p>
                  <p className="text-xs text-gray-500">Total Revenue</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-2xl">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Email Address</p>
                      <p className="text-sm font-medium text-gray-900">{company.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-white border border-gray-100 rounded-2xl">
                    <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                      <Phone size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Phone Number</p>
                      <p className="text-sm font-medium text-gray-900">{company.phone}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gray-50 rounded-3xl p-6 border border-gray-100">
                <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">Business Details</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-xs text-gray-500">Branch Name</span>
                    <span className="text-sm font-medium text-gray-900">{company.branchName}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-xs text-gray-500">Parent Company</span>
                    <span className="text-sm font-medium text-gray-900">{company.parentCompany || "Independent"}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-gray-200">
                    <span className="text-xs text-gray-500">Member Since</span>
                    <span className="text-sm font-medium text-gray-900">{company.since}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-xs text-gray-500">Role</span>
                    <span className="text-sm font-medium text-gray-900">Active Supplier</span>
                  </div>
                </div>
                <button className="w-full mt-6 flex items-center justify-center gap-2 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-100 transition-colors">
                  <ExternalLink size={16} />
                  Visit Website
                </button>
              </div>

              <div className="bg-primary-600 rounded-3xl p-6 text-white shadow-lg shadow-primary-200">
                <ShieldCheck size={32} className="mb-4 text-white/80" />
                <h3 className="text-lg font-bold mb-2">Verified Supplier</h3>
                <p className="text-sm text-white/80 mb-6">This company has passed all verification checks and is an authorized supplier on Autours.</p>
                <div className="flex items-center gap-2 text-xs font-medium bg-white/10 p-3 rounded-xl border border-white/10">
                  <Clock size={14} />
                  Last verified: 2 days ago
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
