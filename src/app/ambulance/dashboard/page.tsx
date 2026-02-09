
"use client"

import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Building2, User, ChevronRight, AlertCircle, Info, Loader2, Activity } from "lucide-react";
import { useFirestore, useCollection } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/firestore/use-memo-firebase";

export default function AmbulanceDashboard() {
  const db = useFirestore();
  const vehicleId = "AMB-NYC-405";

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
  
  // Dummy case if DB is empty
  const dummyCase = {
    id: "case-99881",
    patientId: "user-123-demo",
    status: "transporting",
    emergencyType: "heart_attack",
    latitude: 40.7128,
    longitude: -74.0060,
  };

  const activeCase = (emergencies && emergencies.length > 0) ? emergencies[0] : dummyCase;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="bg-primary text-white p-4 shadow-lg flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Navigation className="h-6 w-6" />
          <span className="font-bold text-xl font-headline">Unit: {vehicleId}</span>
        </div>
        <Badge status={activeCase.status} />
      </nav>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Navigation Mock */}
        <div className="flex-1 relative bg-blue-50 overflow-hidden">
          <img 
            src="https://picsum.photos/seed/map-nyc/1200/800" 
            alt="Map Navigation" 
            className="w-full h-full object-cover opacity-50 grayscale"
            data-ai-hint="map satellite"
          />
          <div className="absolute inset-0 bg-blue-500/5 pointer-events-none"></div>
          
          {/* Mock Path */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M 10 90 L 50 50 L 90 10" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" strokeDasharray="5,5" className="animate-[dash_2s_linear_infinite]" />
          </svg>

          {/* Current ETA Overlay */}
          <div className="absolute top-6 left-6 p-4 bg-white/90 backdrop-blur rounded-2xl shadow-xl border border-primary/20 space-y-1">
             <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Estimated Arrival</p>
             <p className="text-4xl font-black text-primary">04:22</p>
             <p className="text-xs font-bold text-green-600 flex items-center gap-1">
               <Navigation className="h-3 w-3" /> Clear Path - Broadway
             </p>
          </div>

          {/* Destination Marker */}
          <div className="absolute bottom-[10%] right-[10%] p-3 bg-white rounded-full shadow-2xl border-4 border-primary animate-pulse">
            <Building2 className="h-8 w-8 text-primary" />
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="w-full lg:w-96 bg-white border-l p-6 space-y-6 overflow-y-auto">
          <section className="space-y-4">
             <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest border-b pb-2">Active Mission</h2>
             <Card className="bg-red-50 border-red-200">
               <CardContent className="p-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-black uppercase">{activeCase.emergencyType?.replace("_", " ")}</span>
                    <AlertCircle className="text-red-600 h-5 w-5 animate-pulse" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-muted-foreground uppercase">Patient ID</p>
                    <p className="font-bold">{activeCase.patientId}</p>
                  </div>
                  <div className="p-2 bg-white rounded border flex items-center justify-between">
                    <span className="text-xs font-bold">O+ Blood Type</span>
                    <Activity className="h-4 w-4 text-red-500" />
                  </div>
               </CardContent>
             </Card>
          </section>

          <section className="space-y-4">
            <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-widest border-b pb-2">Hospital Status</h2>
            <Card>
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-bold">City General Hospital</p>
                    <p className="text-[10px] text-muted-foreground italic tracking-tight">3.1km via East Bypass</p>
                  </div>
                </div>
                <div className="p-3 bg-green-50 rounded-lg text-xs text-green-700 font-bold border border-green-200">
                  TRAUMA UNIT ALERTED & STANDING BY
                </div>
                <Button className="w-full h-12 bg-primary font-bold">Open Patient Full History</Button>
              </CardContent>
            </Card>
          </section>

          <div className="pt-10 flex flex-col gap-2">
             <Button variant="outline" className="h-14 font-bold uppercase tracking-widest border-red-500 text-red-600">Cancel Mission</Button>
             <Button className="h-14 bg-slate-900 font-bold uppercase tracking-widest">Mark as Completed</Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Badge({ status }: { status: string }) {
  return (
    <div className="px-3 py-1 bg-white text-primary rounded-full text-xs font-bold uppercase tracking-widest border-2 border-white/20 animate-pulse">
      {status.replace("-", " ")}
    </div>
  );
}
