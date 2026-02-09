
"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Bell, MapPin, User, HeartPulse, Clock, Loader2, FileText, Heart, Activity } from "lucide-react";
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
  
  // Track ambulance arrival status per emergency ID locally for demo
  const [ambulanceStatus, setAmbulanceStatus] = useState<Record<string, boolean>>({});

  const activeEmergenciesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(
      collection(db, "emergencies"),
      where("status", "in", ["pending", "dispatched", "transporting"]),
      orderBy("createdAt", "desc")
    );
  }, [db]);

  const { data: emergencies, loading } = useCollection(activeEmergenciesQuery);

  const dummyEmergencies = [
    {
      id: "demo-sos-1",
      patientId: "user-123-demo",
      patientName: "Rajesh Kumar",
      patientAge: 28,
      patientBlood: "O+",
      patientGender: "Male",
      emergencyType: "heart_attack",
      latitude: 28.6139,
      longitude: 77.2090,
      status: "pending",
      createdAt: new Date().toISOString()
    },
    {
      id: "demo-sos-2",
      patientId: "user-456-demo",
      patientName: "Sunita Verma",
      patientAge: 45,
      patientBlood: "B-",
      patientGender: "Female",
      emergencyType: "accident",
      latitude: 28.5355,
      longitude: 77.3910,
      status: "dispatched",
      createdAt: new Date().toISOString()
    }
  ];

  const displayEmergencies = (emergencies && emergencies.length > 0) ? emergencies : dummyEmergencies;

  const toggleAmbulanceStatus = (id: string) => {
    setAmbulanceStatus(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartPulse className="text-primary h-6 w-6" />
            <span className="font-black text-xl font-headline uppercase tracking-tighter text-slate-900">Certified Medical Help</span>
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
        <header className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-black font-headline uppercase tracking-tight">Nearby Emergencies</h1>
            <p className="font-bold text-muted-foreground uppercase text-[10px] tracking-widest">Real-time Responder View</p>
          </div>
          <Badge variant="outline" className="font-black border-primary text-primary px-4 py-1 uppercase tracking-widest">
            {displayEmergencies.length} Active Cases
          </Badge>
        </header>

        <div className="grid grid-cols-1 gap-6">
          {loading && emergencies === null ? (
            <div className="flex justify-center p-12"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>
          ) : (
            displayEmergencies.map((emergency) => (
              <Card key={emergency.id} className="border-none shadow-xl rounded-3xl overflow-hidden bg-white hover:shadow-2xl transition-shadow">
                <CardContent className="p-0">
                  <div className="flex flex-col md:flex-row">
                    <div className="p-8 flex-1 space-y-6">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <div className="space-y-1">
                          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Suspected Issue</p>
                          <p className="text-lg font-black uppercase text-red-600">
                            {emergency.emergencyType === 'heart_attack' ? 'Heart Related' : emergency.emergencyType?.replace("_", " ")}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-black text-muted-foreground uppercase flex items-center gap-1 justify-end">
                            <Clock className="h-3 w-3" /> Reported Recently
                          </span>
                        </div>
                      </div>

                      {/* Identification Card - Synchronized with Ambulance UI */}
                      <Card className="bg-slate-900 text-white border-none rounded-2xl overflow-hidden shadow-lg">
                        <CardContent className="p-6 space-y-4">
                           <div className="flex justify-between items-start">
                             <div className="space-y-1">
                               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Identification</p>
                               <p className="text-3xl font-black">{emergency.patientName || "Rajesh Kumar"}</p>
                               <div className="flex flex-wrap gap-2 pt-2">
                                 <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-black">
                                   {emergency.patientAge || 28} YRS
                                 </span>
                                 <span className="bg-white/10 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                                   {emergency.patientGender || "Male"}
                                 </span>
                                 <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-full text-[10px] font-black uppercase">
                                   BLOOD: {emergency.patientBlood || "O+"}
                                 </span>
                               </div>
                             </div>
                             <User className="h-8 w-8 text-slate-400" />
                           </div>
                           <div className="pt-2 flex items-center gap-2 text-[10px] font-black uppercase text-slate-400">
                             <MapPin className="h-3 w-3 text-primary" /> Location Pin: CP, Delhi
                           </div>
                        </CardContent>
                      </Card>

                      <div className="flex items-center justify-between bg-primary/5 p-4 rounded-2xl border border-primary/10">
                         <div className="flex items-center gap-3">
                           <Activity className={`h-5 w-5 ${ambulanceStatus[emergency.id] ? 'text-green-600' : 'text-orange-500 animate-pulse'}`} />
                           <div>
                             <p className="text-[10px] font-black uppercase text-slate-500">Ambulance Arrival Status</p>
                             <p className="text-sm font-black uppercase">
                               {ambulanceStatus[emergency.id] ? "Ambulance Reached" : "Ambulance in Transit"}
                             </p>
                           </div>
                         </div>
                         <div className="flex items-center gap-3">
                           <span className="text-[10px] font-black uppercase text-slate-400">{ambulanceStatus[emergency.id] ? 'Arrived' : 'In Transit'}</span>
                           <Switch 
                            checked={ambulanceStatus[emergency.id] || false} 
                            onCheckedChange={() => toggleAmbulanceStatus(emergency.id)}
                            className="data-[state=checked]:bg-green-600"
                           />
                         </div>
                      </div>
                    </div>

                    <div className="bg-slate-100 p-6 md:w-72 flex flex-col justify-center gap-3 border-l">
                      <Button className="h-14 w-full bg-primary hover:bg-primary/90 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-lg shadow-primary/20 transition-all active:scale-95">
                        Respond Now
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-14 w-full border-2 border-slate-300 text-slate-900 hover:bg-white rounded-2xl font-black uppercase text-xs tracking-widest transition-all active:scale-95" 
                        onClick={() => setSelectedPatientId(emergency.patientId)}
                      >
                        View Full Report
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
      <DialogContent className="max-w-2xl border-none shadow-2xl rounded-3xl overflow-hidden p-0">
        <DialogHeader className="p-6 bg-slate-900 text-white">
          <DialogTitle className="text-2xl font-black font-headline uppercase tracking-tight">Clinical Responder Intel</DialogTitle>
          <DialogDescription className="text-primary font-black uppercase tracking-tight text-xs">Priority Medical Records</DialogDescription>
        </DialogHeader>
        
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4 bg-slate-50 p-6 rounded-2xl border border-slate-200">
            <div className="col-span-2 space-y-1">
              <p className="text-[10px] font-black uppercase text-slate-400">Patient Identity</p>
              <p className="text-2xl font-black text-slate-900">{displayPatient.fullName}</p>
            </div>
            <div className="pt-2">
              <p className="text-[10px] font-black uppercase text-slate-400">Blood Group</p>
              <p className="text-3xl font-black text-red-600">{displayPatient.bloodGroup}</p>
            </div>
            <div className="pt-2">
              <p className="text-[10px] font-black uppercase text-slate-400">Basic Vitals</p>
              <p className="font-black text-slate-900">{displayPatient.age}Y | {displayPatient.gender || "Male"}</p>
            </div>
          </div>

          <section className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-widest border-b pb-1 text-slate-400">Chronic History</h3>
            <p className="text-sm font-bold italic p-4 bg-red-50 border border-red-100 rounded-xl text-slate-800">
              {displayPatient.conditions}
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-widest border-b pb-1 text-slate-400">Clinical History Reports</h3>
            <div className="space-y-2">
              {(displayPatient.medicalReports || dummyPatient.medicalReports).map((report: any) => (
                <div key={report.id} className="p-3 border rounded-xl bg-white flex justify-between items-center hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-primary" />
                    <div>
                      <p className="text-sm font-black text-slate-900">{report.title}</p>
                      <p className="text-[10px] text-muted-foreground font-bold uppercase">{report.date}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary font-black uppercase text-[10px] tracking-widest hover:bg-primary/5">View PDF</Button>
                </div>
              ))}
            </div>
          </section>

          <div className="pt-4 flex gap-3">
            <Button className="flex-1 h-14 bg-slate-900 hover:bg-slate-800 text-white font-black uppercase tracking-widest rounded-xl shadow-lg transition-all active:scale-95">
              Download Clinical Summary
            </Button>
            <Button variant="outline" className="flex-1 h-14 border-2 border-slate-200 font-black uppercase tracking-widest rounded-xl transition-all active:scale-95" onClick={() => onOpenChange(false)}>
              Close Intelligence
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
