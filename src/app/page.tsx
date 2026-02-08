
import Link from 'next/link';
import { ShieldAlert, Heart, Truck, Building2, UserCircle, Activity } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-5xl w-full space-y-12">
        {/* Brand Header */}
        <div className="space-y-4">
          <div className="mx-auto w-20 h-20 bg-primary rounded-2xl flex items-center justify-center text-white shadow-xl">
            <ShieldAlert size={40} />
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-bold font-headline tracking-tight text-slate-900">UERS</h1>
            <p className="text-slate-500 text-xs font-medium uppercase tracking-[0.2em]">Unified Emergency Response System</p>
          </div>
        </div>

        {/* 4-Card Role Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Patient Card */}
          <Link href="/patient" className="group">
            <div className="h-full p-6 bg-white rounded-2xl border border-slate-200 hover:border-accent transition-all duration-300 shadow-sm hover:shadow-md flex flex-col items-center gap-4">
              <div className="p-4 bg-orange-50 text-accent rounded-xl group-hover:scale-110 transition-transform">
                <UserCircle size={32} />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-900">Patient</h2>
                <p className="text-xs text-slate-500">SOS Alerts & Medical ID</p>
              </div>
            </div>
          </Link>

          {/* Volunteer Card */}
          <Link href="/volunteer/login" className="group">
            <div className="h-full p-6 bg-white rounded-2xl border border-slate-200 hover:border-primary transition-all duration-300 shadow-sm hover:shadow-md flex flex-col items-center gap-4">
              <div className="p-4 bg-blue-50 text-primary rounded-xl group-hover:scale-110 transition-transform">
                <Heart size={32} className="fill-primary" />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-900">Volunteer</h2>
                <p className="text-xs text-slate-500">Community Response</p>
              </div>
            </div>
          </Link>

          {/* Ambulance Card */}
          <Link href="/ambulance/login" className="group">
            <div className="h-full p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-600 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col items-center gap-4">
              <div className="p-4 bg-slate-50 text-blue-600 rounded-xl group-hover:scale-110 transition-transform">
                <Truck size={32} />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-900">Ambulance</h2>
                <p className="text-xs text-slate-500">EMS Crew Dispatch</p>
              </div>
            </div>
          </Link>

          {/* Hospital Card */}
          <Link href="/hospital/login" className="group">
            <div className="h-full p-6 bg-white rounded-2xl border border-slate-200 hover:border-slate-900 transition-all duration-300 shadow-sm hover:shadow-md flex flex-col items-center gap-4">
              <div className="p-4 bg-slate-900 text-white rounded-xl group-hover:scale-110 transition-transform">
                <Building2 size={32} />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-900">Hospital</h2>
                <p className="text-xs text-slate-500">ER Facility Portal</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Footer */}
        <div className="pt-8 opacity-40">
          <p className="text-[10px] font-bold uppercase tracking-widest">Global Emergency Mesh Network v2.5.0</p>
        </div>
      </div>
    </div>
  );
}
