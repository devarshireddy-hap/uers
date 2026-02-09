
"use client"

import { useState, useMemo } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Building2, User, ChevronRight, AlertCircle, Info, Loader2 } from "lucide-react";
import { useFirestore, useCollection } from "@/firebase";
import { collection, query, where, limit } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/firestore/use-memo-firebase";

export default function AmbulanceDashboard() {
  const db = useFirestore();
  
  // In a real app, this ID would come from the logged-in vehicle session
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
  const activeCase = emergencies?.[0];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="bg-primary text-white p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Navigation className="h-6 w-6" />
            <span className="font-bold text-xl font-headline">Dispatch: {vehicleId}</span>
          </div>
          <div className="flex items-center gap-4">
            {activeCase ? (
              <span className="text-sm font-bold bg-red-600 px-3 py-1 rounded-full animate-pulse uppercase">
                {activeCase.status.replace("-", " ")}
              </span>
            ) : (
              <span className="text-sm font-medium bg-green-600 px-3 py-1 rounded-full">AVAILABLE</span>
            )}
          </div>
        </div>
      </nav>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3">
        {/* Navigation Map Mockup */}
        <div className="lg:col-span-2 relative bg-blue-100 min-h-[400px]">
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            <img 
              src="https://picsum.photos/seed/map-u/1200/800" 
              alt="Map" 
              className="w-full h-full object-cover opacity-60 grayscale" 
              data-ai-hint="map navigation"
            />
            <div className="absolute inset-0 bg-blue-500/10 pointer-events-none"></div>
            
            {activeCase && (
              <svg className="absolute w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 10 90 Q 50 50 90 10" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" strokeDasharray="5,5" className="animate-[dash_2s_linear_infinite]" />
              </svg>
            )}
            
            <div className="absolute top-[10%] right-[10%] p-2 bg-white rounded-lg shadow-xl border-2 border-primary">
              <Building2 className="h-6 w-6 text-primary" />
              <div className="absolute top-10 right-0 whitespace-nowrap bg-black text-white text-[10px] px-2 py-1 rounded">City General</div>
            </div>
            
            {activeCase && (
              <div className="absolute bottom-[10%] left-[10%] p-2 bg-white rounded-lg shadow-xl border-2 border-red-500 animate-bounce">
                <User className="h-6 w-6 text-red-500" />
                <div className="absolute top-10 left-0 whitespace-nowrap bg-black text-white text-[10px] px-2 py-1 rounded">Emergency Location</div>
              </div>
            )}
          </div>
          
          {activeCase && (
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-2xl border border-primary/20 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary rounded-full text-white">
                  <Navigation className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Next Turn</p>
                  <p className="text-xl font-bold">400m - Turn Right on Broadway</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-primary">4 min</p>
                <p className="text-sm text-muted-foreground">To Destination</p>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar Info */}
        <div className="p-6 bg-white border-l space-y-6 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center h-40">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : activeCase ? (
            <>
              <section className="space-y-3">
                <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Active Patient</h2>
                <Card className="bg-red-50 border-red-200">
                  <CardContent className="p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold">Case #{activeCase.id.slice(0, 5)}</span>
                      <span className="text-xs font-bold bg-red-100 text-red-700 px-2 py-1 rounded uppercase">
                        {activeCase.emergencyType || 'Unknown'}
                      </span>
                    </div>
                    <p className="text-sm">Patient ID: <span className="font-bold">{activeCase.patientId}</span></p>
                    <p className="text-xs text-muted-foreground italic">GPS: {activeCase.latitude?.toFixed(4)}, {activeCase.longitude?.toFixed(4)}</p>
                  </CardContent>
                </Card>
              </section>

              <section className="space-y-3">
                <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Hospital ETA</h2>
                <Card>
                  <CardContent className="p-4 space-y-4">
                    <div className="flex items-center gap-3">
                      <Building2 className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm font-bold">City General Hospital</p>
                        <p className="text-xs text-muted-foreground">3.2 km via Main St</p>
                      </div>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-lg flex items-center gap-3">
                      <AlertCircle className="h-4 w-4 text-primary" />
                      <p className="text-xs">Trauma unit notified. ER Team on standby.</p>
                    </div>
                    <Button className="w-full bg-primary">Recalculate Route</Button>
                  </CardContent>
                </Card>
              </section>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 py-20">
              <div className="p-6 bg-muted rounded-full">
                <Navigation className="h-12 w-12 text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold">No Active Assignment</h3>
                <p className="text-sm text-muted-foreground">Waiting for dispatch orders...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
