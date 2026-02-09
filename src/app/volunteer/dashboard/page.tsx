
"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, MapPin, User, HeartPulse, Clock, ChevronRight, Loader2, FileText, ShieldAlert, Heart, Phone, CheckCircle2, XCircle } from "lucide-react";
import { useFirestore, useCollection, useDoc } from "@/firebase";
import { collection, query, where, orderBy } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/firestore/use-memo-firebase";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export default function VolunteerDashboard() {
  const db = useFirestore();
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  
  // Simulated state for ambulance status per emergency ID
  const [ambulanceReached, setAmbulanceReached] = useState<Record<string, boolean>>({});

  const activeEmergenciesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(
      collection(db, "emergencies"),
      where("status", "==", "pending"),
      orderBy("createdAt", "desc")
    );
  }, [db]);

  const { data: emergencies, loading } = useCollection(activeEmergenciesQuery);

  const dummyEmergencies = [
    {
      id: "demo-sos-1",
      patientId: "user-123-demo",
      emergencyType: "heart_attack",
      latitude: 28.6139,
      longitude: 77.2090,
      status: "pending",
      createdAt: new Date().toISOString()
    }
  ];

  const displayEmergencies = (emergencies && emergencies.length > 0) ? emergencies : dummyEmergencies;

  const toggleAmbulanceStatus = (id: string) => {
    setAmbulanceReached(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartPulse className="text-primary h-6 w-6" />
            <span className="font-black text-xl font-headline uppercase tracking-tighter">Certified Help</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative p-2 rounded-full hover:bg-muted cursor-pointer">
              <Bell className="h-6 w-6 text-muted-foreground" />
              <span className="absolute top-1 right-1 h-3 w-3 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
            <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-primary font-bold border-2 border-primary/20">JV</div>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto p-6">
        <header className="mb-8">
          <h1 className="text-3xl font-black font-headline uppercase tracking-tight">Active Emergencies</h1>
          <p className="font-bold text-muted-foreground uppercase text-[10px] tracking-widest">Immediate Response Required</p>
        </header>

        <div className="space-y-6">
          {loading && emergencies === null ? (
            <div className="flex justify-center p-12"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>
          ) : (
            displayEmergencies.map((emergency) => (
              <Card key={emergency.id} className="border-none shadow-xl rounded-3xl overflow-hidden bg-white">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    <div className="p-8 flex-1 space-y-4">
                      <div className="flex items-center justify-between">
                        <Badge variant="destructive" className="px-4 py-1.5 rounded-full font-black text-[10px] tracking-widest uppercase">
                          {emergency.emergencyType === 'heart_attack' ? 'Heart Related' : emergency.emergencyType?.replace("_", " ")}
                        </Badge>
                        <span className="text-[10px] font-black text-muted-foreground uppercase flex items-center gap-1">
                          <Clock className="h-3 w-3" /> Just Now
                        </span>
                      </div>

                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Incident Location</p>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-primary" />
                          <p className="text-xl font-black">Connaught Place, New Delhi</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 pt-2">
                        <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full">
                          <div className={`h-3 w-3 rounded-full ${ambulanceReached[emergency.id] ? 'bg-green-500' : 'bg-orange-500 animate-pulse'}`}></div>
                          <span className="text-[10px] font-black uppercase">
                            Ambulance: {ambulanceReached[emergency.id] ? 'Reached' : 'In Transit'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-slate-50 p-6 md:w-80 flex flex-col justify-center gap-3 border-l">
                      <Button className="h-12 w-full bg-primary hover:bg-primary/90 rounded-xl font-black uppercase text-xs tracking-widest transition-transform active:scale-95">
                        Respond Now
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-12 w-full border-2 border-primary text-primary hover:bg-primary/5 rounded-xl font-black uppercase text-xs tracking-widest transition-transform active:scale-95" 
                        onClick={() => setSelectedPatientId(emergency.patientId)}
                      >
                        View Full Report
                      </Button>
                      <Button 
                        variant="ghost" 
                        className={`h-12 w-full rounded-xl font-black uppercase text-[10px] tracking-widest flex items-center gap-2 ${ambulanceReached[emergency.id] ? 'text-green-600' : 'text-slate-500'}`}
                        onClick={() => toggleAmbulanceStatus(emergency.id)}
                      >
                        {ambulanceReached[emergency.id] ? <CheckCircle2 className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                        {ambulanceReached[emergency.id] ? 'Arrived at Scene' : 'Mark as Arrived'}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>

      <PatientReportDialog patientId={selectedPatientId} onOpenChange={(open) => !open && setSelectedPatientId(null)} />
    </div>
  );
}

function PatientReportDialog({ patientId, onOpenChange }: { patientId: string | null, onOpenChange: (open: boolean) => void }) {
  const { data: patient, loading } = useDoc(patientId ? `users/${patientId}` : null);
  
  const dummyPatient = {
    fullName: "Rajesh Kumar",
    bloodGroup: "O+",
    age: 28,
    gender: "Male",
    allergies: "Penicillin, Peanuts",
    conditions: "Type 1 Diabetes, Mild Asthma. Patient is usually carrying an inhaler.",
    medicalReports: [
      { id: '1', title: 'Cardiology 2024 Summary', date: '2024-01-10' },
      { id: '2', title: 'Respiratory Assessment', date: '2023-11-05' }
    ]
  };

  const displayPatient = patient || dummyPatient;

  return (
    <Dialog open={!!patientId} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl border-none shadow-2xl rounded-3xl overflow-hidden">
        <DialogHeader className="p-4 bg-slate-50">
          <DialogTitle className="text-2xl font-black font-headline uppercase tracking-tight">Clinical Emergency Intel</DialogTitle>
          <DialogDescription className="text-red-600 font-black uppercase tracking-tight text-xs">Responder Baseline Data</DialogDescription>
        </DialogHeader>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4 bg-slate-900 text-white p-6 rounded-2xl shadow-xl">
            <div className="col-span-2 space-y-1">
              <p className="text-[10px] font-black uppercase text-slate-400">Patient Identity</p>
              <p className="text-2xl font-black">{displayPatient.fullName}</p>
            </div>
            <div className="border-t border-white/10 pt-4">
              <p className="text-[10px] font-black uppercase text-slate-400">Blood Group</p>
              <p className="text-3xl font-black text-red-500">{displayPatient.bloodGroup}</p>
            </div>
            <div className="border-t border-white/10 pt-4">
              <p className="text-[10px] font-black uppercase text-slate-400">Vitals</p>
              <p className="font-black">{displayPatient.age}Y | {displayPatient.gender}</p>
            </div>
          </div>

          <section className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-widest border-b pb-1 text-slate-400">Chronic History</h3>
            <p className="text-sm font-bold italic p-4 bg-red-50 border border-red-100 rounded-xl text-slate-800">{displayPatient.conditions}</p>
          </section>

          <section className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-widest border-b pb-1 text-slate-400">Clinical Reports</h3>
            <div className="space-y-2">
              {displayPatient.medicalReports?.map((report: any) => (
                <div key={report.id} className="p-3 border rounded-xl bg-white flex justify-between items-center hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-primary" />
                    <div>
                      <p className="text-sm font-black text-slate-900">{report.title}</p>
                      <p className="text-[10px] text-muted-foreground font-bold uppercase">{report.date}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary font-black uppercase text-[10px] tracking-widest">View PDF</Button>
                </div>
              ))}
            </div>
          </section>

          <div className="pt-4 flex gap-3">
            <Button className="flex-1 h-14 bg-primary hover:bg-primary/90 font-black uppercase tracking-widest rounded-xl">Download Summary</Button>
            <Button variant="outline" className="flex-1 h-14 border-2 border-slate-200 font-black uppercase tracking-widest rounded-xl" onClick={() => onOpenChange(false)}>Close</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
