
"use client"

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Building2, User, ChevronRight, AlertCircle, Info, Loader2, Activity, Clock, Heart } from "lucide-react";
import { useFirestore, useCollection } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/firestore/use-memo-firebase";

export default function AmbulanceDashboard() {
  const db = useFirestore();
  const vehicleId = "AMB-DL-9876";

  const activeEmergencyQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(
      collection(db, "emergencies"),
      where("assignedAmbulanceId", "==", vehicleId),
      where("status", "in", ["dispatched", "on-site", "transporting"]),
      limit(1)
    );
  }, [db, vehicleId]);

  const { data: emergencies, loading } = useCollection(activeEmergencyQuery);
  
  const dummyCase = {
    id: "case-99881",
    patientId: "John Doe",
    patientAge: 28,
    patientBlood: "O+",
    patientGender: "Male",
    status: "transporting",
    emergencyType: "heart_attack",
    latitude: 28.6139,
    longitude: 77.2090,
    patientName: "Rajesh Kumar",
    locationName: "Connaught Place, New Delhi"
  };

  const activeCase = (emergencies && emergencies.length > 0) ? {
    ...emergencies[0],
    patientName: "Rajesh Kumar",
    patientAge: 28,
    patientBlood: "O+",
    patientGender: "Male",
    locationName: "Sector 18, Noida"
  } : dummyCase;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <nav className="bg-slate-900 text-white p-4 shadow-xl flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary rounded-lg">
            <Navigation className="h-6 w-6" />
          </div>
          <span className="font-black text-xl font-headline tracking-tighter">UNIT: {vehicleId}</span>
        </div>
        <Badge status={activeCase?.status} />
      </nav>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Navigation Map View - Indian Context */}
        <div className="flex-1 relative bg-slate-200 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/india-map/1200/800" 
            alt="Regional Map" 
            className="w-full h-full object-cover opacity-90 grayscale-[0.2]"
            data-ai-hint="india city map"
          />
          <div className="absolute inset-0 bg-blue-900/10 pointer-events-none"></div>
          
          {/* Navigation Overlay */}
          <div className="absolute top-6 left-6 p-6 bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 max-w-sm">
             <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-red-100 text-red-600 rounded-full animate-pulse">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Current Destination</p>
                  <p className="text-lg font-black leading-tight">{activeCase.locationName}</p>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
               <div className="bg-slate-100 p-3 rounded-2xl">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">ETA</p>
                  <p className="text-2xl font-black text-primary">12m</p>
               </div>
               <div className="bg-slate-100 p-3 rounded-2xl">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase">Dist.</p>
                  <p className="text-2xl font-black text-primary">4.2 km</p>
               </div>
             </div>
          </div>

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative h-12 w-12 flex items-center justify-center">
              <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping"></div>
              <div className="absolute inset-2 bg-primary/40 rounded-full animate-pulse"></div>
              <div className="relative bg-primary h-4 w-4 rounded-full border-2 border-white shadow-lg"></div>
            </div>
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="w-full lg:w-[420px] bg-white border-l shadow-2xl p-6 space-y-8 overflow-y-auto">
          <section className="space-y-4">
             <div className="flex items-center justify-between border-b pb-2">
               <h2 className="text-xs font-black text-muted-foreground uppercase tracking-widest">Active Patient Profile</h2>
               <span className="text-[10px] font-black text-red-600 uppercase flex items-center gap-1">
                 <Activity className="h-3 w-3" /> Priority 1
               </span>
             </div>
             <Card className="bg-slate-900 text-white border-none rounded-3xl overflow-hidden shadow-xl">
               <CardContent className="p-6 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Identification</p>
                      <p className="text-3xl font-black">{activeCase.patientName}</p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-black">{activeCase.patientAge} YRS</span>
                        <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-black uppercase">{activeCase.patientGender}</span>
                        <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-[10px] font-black">BLOOD: {activeCase.patientBlood}</span>
                      </div>
                    </div>
                    <User className="h-10 w-10 text-slate-400" />
                  </div>
                  
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Diagnosed Context</p>
                    <p className="text-lg font-black uppercase text-red-400">
                      {activeCase.emergencyType === 'heart_attack' ? 'Heart Related' : activeCase.emergencyType?.replace("_", " ")}
                    </p>
                  </div>
               </CardContent>
             </Card>
          </section>

          <section className="space-y-4">
            <h2 className="text-xs font-black text-muted-foreground uppercase tracking-widest border-b pb-2">Target Facility</h2>
            <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-3xl">
              <div className="p-4 bg-white rounded-2xl shadow-sm text-primary">
                <Building2 className="h-7 w-7" />
              </div>
              <div>
                <p className="text-lg font-black text-slate-900">AIIMS - New Delhi</p>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-tight">Ansari Nagar, New Delhi</p>
              </div>
            </div>
          </section>

          <div className="pt-6 flex flex-col gap-3">
             <Button className="h-16 bg-primary hover:bg-primary/90 text-white rounded-2xl font-black uppercase tracking-widest shadow-lg shadow-primary/20 transition-all active:scale-95">
               Arrived at Location
             </Button>
             <Button variant="outline" className="h-16 border-2 border-slate-200 hover:bg-slate-50 text-slate-900 rounded-2xl font-black uppercase tracking-widest transition-all active:scale-95">
               Handover Completed
             </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Badge({ status }: { status?: string }) {
  const safeStatus = status || "PENDING";
  return (
    <div className="px-4 py-1.5 bg-primary/20 text-primary rounded-full text-[10px] font-black uppercase tracking-widest border border-primary/30 animate-pulse">
      {safeStatus.replace("-", " ")}
    </div>
  );
}
