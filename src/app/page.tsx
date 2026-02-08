
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { ShieldAlert, Heart, Truck, Building2, Smartphone, Monitor, Activity } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="p-6 border-b bg-white/50 backdrop-blur-md sticky top-0 z-50 flex justify-center">
        <div className="flex items-center gap-3">
          <ShieldAlert className="text-primary h-6 w-6" />
          <span className="font-bold text-lg tracking-tight font-headline">UERS: UNIFIED EMERGENCY RESPONSE SYSTEM</span>
        </div>
      </div>

      <main className="flex-1 grid grid-cols-1 md:grid-cols-3">
        {/* 1. Patient Section */}
        <div className="flex flex-col items-center justify-center p-8 bg-white hover:bg-slate-50 transition-colors border-b md:border-b-0 md:border-r">
          <div className="max-w-xs w-full text-center space-y-6">
            <div className="mx-auto w-20 h-20 bg-accent rounded-3xl flex items-center justify-center text-white shadow-lg animate-pulse-orange">
              <ShieldAlert size={40} />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold font-headline">Citizens</h2>
              <p className="text-muted-foreground">Instant SOS, Medical ID sharing, and real-time help tracking.</p>
            </div>
            <Link href="/patient" className="block w-full">
              <Button className="w-full h-14 text-lg font-bold bg-accent hover:bg-orange-600">
                <Smartphone className="mr-2 h-5 w-5" />
                Patient App
              </Button>
            </Link>
          </div>
        </div>

        {/* 2. Responders Section */}
        <div className="flex flex-col items-center justify-center p-8 bg-blue-50/30 hover:bg-blue-50 transition-colors border-b md:border-b-0 md:border-r">
          <div className="max-w-xs w-full text-center space-y-6">
            <div className="mx-auto w-20 h-20 bg-primary rounded-3xl flex items-center justify-center text-white shadow-lg">
              <Activity size={40} />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold font-headline">Responders</h2>
              <p className="text-muted-foreground">Professional coordination for Volunteers and Ambulance crews.</p>
            </div>
            <div className="space-y-3">
              <Link href="/volunteer/login" className="block w-full">
                <Button variant="outline" className="w-full h-12 border-primary text-primary hover:bg-primary/10">
                  <Heart className="mr-2 h-5 w-5" />
                  Volunteer Hub
                </Button>
              </Link>
              <Link href="/ambulance/login" className="block w-full">
                <Button variant="outline" className="w-full h-12 border-primary text-primary hover:bg-primary/10">
                  <Truck className="mr-2 h-5 w-5" />
                  Ambulance Dispatch
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* 3. Hospital Section */}
        <div className="flex flex-col items-center justify-center p-8 bg-slate-900 hover:bg-slate-950 transition-colors text-white">
          <div className="max-w-xs w-full text-center space-y-6">
            <div className="mx-auto w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center text-white shadow-lg backdrop-blur-sm">
              <Building2 size={40} />
            </div>
            <div className="space-y-2">
              <h2 className="text-3xl font-bold font-headline">Institutions</h2>
              <p className="text-slate-400">ER Dashboard for managing trauma units and incoming patients.</p>
            </div>
            <Link href="/hospital/login" className="block w-full">
              <Button className="w-full h-14 text-lg font-bold bg-white text-slate-900 hover:bg-slate-100">
                <Monitor className="mr-2 h-5 w-5" />
                Hospital Portal
              </Button>
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center border-t text-[10px] text-muted-foreground uppercase tracking-widest bg-white">
        Global Emergency Mesh Network v2.5.0
      </footer>
    </div>
  );
}
