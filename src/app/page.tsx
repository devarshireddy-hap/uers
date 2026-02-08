
import Link from 'next/link';
import { ShieldAlert, Activity, Building2, UserCircle, HeartHandshake, Truck } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-4xl w-full space-y-16">
        {/* Brand Header */}
        <div className="space-y-4">
          <div className="mx-auto w-24 h-24 bg-primary rounded-[2rem] flex items-center justify-center text-white shadow-2xl transform hover:rotate-12 transition-transform duration-300">
            <ShieldAlert size={48} />
          </div>
          <div className="space-y-2">
            <h1 className="text-5xl font-bold font-headline tracking-tight text-slate-900">UERS</h1>
            <p className="text-slate-500 text-sm font-medium uppercase tracking-[0.3em]">Unified Emergency Response System</p>
          </div>
        </div>

        {/* Portal Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Citizen Portal Card */}
          <Link href="/patient" className="group">
            <div className="h-full p-8 bg-white rounded-3xl border border-slate-200 hover:border-accent transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col items-center gap-6 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <UserCircle size={120} className="-mr-10 -mt-10" />
              </div>
              <div className="p-5 bg-orange-50 text-accent rounded-2xl group-hover:scale-110 group-hover:bg-orange-100 transition-all">
                <ShieldAlert size={36} />
              </div>
              <div className="space-y-2 relative z-10">
                <h2 className="text-2xl font-bold text-slate-900">Citizen</h2>
                <p className="text-sm text-slate-500 leading-relaxed">SOS Alerts, Medical ID, and Personal Emergency Dashboard.</p>
              </div>
              <div className="mt-auto pt-4 w-full">
                <span className="text-xs font-bold text-accent uppercase tracking-widest group-hover:underline">Open Patient App</span>
              </div>
            </div>
          </Link>

          {/* Responder Portal Card */}
          <Link href="/responder" className="group">
            <div className="h-full p-8 bg-white rounded-3xl border border-slate-200 hover:border-primary transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col items-center gap-6 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Truck size={120} className="-mr-10 -mt-10" />
              </div>
              <div className="p-5 bg-blue-50 text-primary rounded-2xl group-hover:scale-110 group-hover:bg-blue-100 transition-all">
                <Activity size={36} />
              </div>
              <div className="space-y-2 relative z-10">
                <h2 className="text-2xl font-bold text-slate-900">Responder</h2>
                <p className="text-sm text-slate-500 leading-relaxed">Ambulance Crews & Community Volunteers Dispatch Hub.</p>
              </div>
              <div className="mt-auto pt-4 w-full">
                <span className="text-xs font-bold text-primary uppercase tracking-widest group-hover:underline">Open Responder Hub</span>
              </div>
            </div>
          </Link>

          {/* Institutional Portal Card */}
          <Link href="/hospital" className="group">
            <div className="h-full p-8 bg-white rounded-3xl border border-slate-200 hover:border-slate-900 transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col items-center gap-6 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Building2 size={120} className="-mr-10 -mt-10" />
              </div>
              <div className="p-5 bg-slate-50 text-slate-900 rounded-2xl group-hover:scale-110 group-hover:bg-slate-100 transition-all">
                <Building2 size={36} />
              </div>
              <div className="space-y-2 relative z-10">
                <h2 className="text-2xl font-bold text-slate-900">Institutional</h2>
                <p className="text-sm text-slate-500 leading-relaxed">Hospital ER Portals, Bed Management & Trauma Coordination.</p>
              </div>
              <div className="mt-auto pt-4 w-full">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-widest group-hover:underline">Enter ER Dashboard</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Footer Info */}
        <div className="pt-12 space-y-4">
          <div className="flex items-center justify-center gap-6 opacity-30">
            <div className="flex items-center gap-2"><HeartHandshake size={16} /> <span className="text-[10px] font-bold uppercase">Community Backed</span></div>
            <div className="h-4 w-px bg-slate-300"></div>
            <div className="flex items-center gap-2"><ShieldAlert size={16} /> <span className="text-[10px] font-bold uppercase">AES-256 Secured</span></div>
          </div>
          <p className="text-[10px] text-slate-400 uppercase tracking-[0.4em]">Global Emergency Mesh Network v2.5.0</p>
        </div>
      </div>
    </div>
  );
}
