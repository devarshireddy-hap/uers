
import Link from 'next/link';
import { ShieldAlert, Activity, Building2 } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-2xl w-full space-y-12">
        <div className="space-y-4">
          <div className="mx-auto w-20 h-20 bg-primary rounded-3xl flex items-center justify-center text-white shadow-xl">
            <ShieldAlert size={40} />
          </div>
          <h1 className="text-4xl font-bold font-headline tracking-tight">UERS</h1>
          <p className="text-muted-foreground text-lg uppercase tracking-widest">Unified Emergency Response System</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Citizen Entry - Patients Only */}
          <Link href="/patient" className="group">
            <div className="h-full p-8 bg-white rounded-2xl border-2 border-transparent hover:border-accent transition-all shadow-sm hover:shadow-md flex flex-col items-center gap-4">
              <div className="p-4 bg-orange-50 text-accent rounded-xl group-hover:scale-110 transition-transform">
                <ShieldAlert size={32} />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-bold">Citizen</h2>
                <p className="text-xs text-muted-foreground">SOS & Medical ID</p>
              </div>
            </div>
          </Link>

          {/* Responder Entry - Volunteers & Ambulance */}
          <Link href="/responder" className="group">
            <div className="h-full p-8 bg-white rounded-2xl border-2 border-transparent hover:border-primary transition-all shadow-sm hover:shadow-md flex flex-col items-center gap-4">
              <div className="p-4 bg-blue-50 text-primary rounded-xl group-hover:scale-110 transition-transform">
                <Activity size={32} />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-bold">Responder</h2>
                <p className="text-xs text-muted-foreground">Ambulance & Volunteers</p>
              </div>
            </div>
          </Link>

          {/* Hospital Entry - Institutional Only */}
          <Link href="/hospital" className="group">
            <div className="h-full p-8 bg-white rounded-2xl border-2 border-transparent hover:border-slate-900 transition-all shadow-sm hover:shadow-md flex flex-col items-center gap-4">
              <div className="p-4 bg-slate-50 text-slate-900 rounded-xl group-hover:scale-110 transition-transform">
                <Building2 size={32} />
              </div>
              <div className="space-y-1">
                <h2 className="text-xl font-bold">Institutional</h2>
                <p className="text-xs text-muted-foreground">Hospital ER Portals</p>
              </div>
            </div>
          </Link>
        </div>

        <footer className="text-[10px] text-muted-foreground uppercase tracking-widest pt-12">
          Global Emergency Mesh Network v2.5.0
        </footer>
      </div>
    </div>
  );
}
