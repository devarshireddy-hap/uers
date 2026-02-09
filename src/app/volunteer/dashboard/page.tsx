
"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, MapPin, User, HeartPulse, Clock, Loader2, FileText, Activity, Navigation } from "lucide-react";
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
      latitude: 28.5355,
      longitude: 77.3910,
      status: "dispatched",
      createdAt: new Date().toISOString()
    },
    {
      id: "demo-sos-3",
      patientId: "user-789-demo",
      patientName: "Anita Sharma",
      patientAge: 62,
      patientBlood: "A+",
      patientGender: "Female",
      latitude: 28.6542,
      longitude: 77.2341,
      status: "transporting",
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
        <header className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
          <div>
            <h1 className="text-3xl font-black font-headline uppercase tracking-tight">Nearby Emergencies</h1>
            <p className="font-bold text-muted-foreground uppercase text-[10px] tracking-widest">Real-time Volunteer Responder View</p>
          </div>
          <Badge variant="outline" className="font-black border-primary text-primary px-4 py-1 uppercase tracking-widest bg-white">
            {displayEmergencies.length} Active Missions
          </Badge>
        </header>

        <div className="grid grid-cols-1 gap-8">
          {loading && emergencies === null ? (
            <div className="flex justify-center p-12"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>
          ) : (
            displayEmergencies.map((emergency) => (
              <Card key={emergency.id} className="border-none shadow-xl rounded-[32px] overflow-hidden bg-white hover:shadow-2xl transition-all duration-300">
                <CardContent className="p-0">
                  <div className="flex flex-col lg:flex-row">
                    <div className="p-8 flex-1 space-y-6">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                        <div className="space-y-1">
                          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Incident Assignment</p>
                          <Badge variant="outline" className="text-[10px] font-black uppercase border-red-500 text-red-600 bg-red-50">Immediate Action Required</Badge>
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-black text-muted-foreground uppercase flex items-center gap-1 justify-end">
                            <Clock className="h-3 w-3" /> Updated Now
                          </span>
                        </div>
                      </div>

                      <Card className="bg-slate-900 text-white border-none rounded-[24px] overflow-hidden shadow-xl">
                        <CardContent className="p-8 space-y-6">
                           <div className="flex justify-between items-start">
                             <div className="space-y-2">
                               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Patient Identification</p>
                               <p className="text-4xl font-black">{emergency.patientName}</p>
                               <div className="flex flex-wrap gap-3 pt-3">
                                 <span className="bg-white/10 px-4 py-1.5 rounded-full text-[10px] font-black uppercase border border-white/5 tracking-widest">
                                   {emergency.patientAge} YRS
                                 </span>
                                 <span className="bg-white/10 px-4 py-1.5 rounded-full text-[10px] font-black uppercase border border-white/5 tracking-widest">
                                   {emergency.patientGender}
                                 </span>
                                 <span className="bg-red-500 text-white px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-500/20">
                                   BLOOD: {emergency.patientBlood}
                                 </span>
                               </div>
                             </div>
                             <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                               <User className="h-10 w-10 text-slate-300" />
                             </div>
                           </div>
                           <div className="pt-4 flex items-center gap-3 text-[11px] font-black uppercase text-slate-400 border-t border-white/10">
                             <MapPin className="h-4 w-4 text-primary" /> 
                             <span>Live Location: Sector {Math.floor(Math.random() * 50) + 1}, North New Delhi</span>
                           </div>
                        </CardContent>
                      </Card>

                      <div className="flex flex-col sm:flex-row items-center justify-between bg-slate-50 p-6 rounded-[24px] border border-slate-200 gap-4">
                         <div className="flex items-center gap-4 w-full sm:w-auto">
                           <div className={`p-3 rounded-2xl ${ambulanceStatus[emergency.id] ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600 animate-pulse'}`}>
                             <Navigation className="h-6 w-6" />
                           </div>
                           <div>
                             <p className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Dispatch Status</p>
                             <p className={`text-sm font-black uppercase ${ambulanceStatus[emergency.id] ? 'text-green-600' : 'text-orange-600'}`}>
                               {ambulanceStatus[emergency.id] ? "Ambulance Reached" : "Ambulance Not Reached Yet"}
                             </p>
                           </div>
                         </div>
                         <Button 
                           variant={ambulanceStatus[emergency.id] ? "secondary" : "outline"}
                           onClick={() => toggleAmbulanceStatus(emergency.id)}
                           className={`w-full sm:w-auto font-black uppercase text-[10px] tracking-widest h-12 px-6 rounded-xl border-2 transition-all active:scale-95 ${
                             ambulanceStatus[emergency.id] 
                               ? 'bg-green-600 text-white border-green-600 hover:bg-green-700' 
                               : 'border-slate-300 hover:border-primary text-slate-600'
                           }`}
                         >
                           {ambulanceStatus[emergency.id] ? "Reset Status" : "Mark as Reached"}
                         </Button>
                      </div>
                    </div>

                    <div className="bg-slate-100/50 p-8 lg:w-80 flex flex-col justify-center gap-4 border-t lg:border-t-0 lg:border-l border-slate-200">
                      <Button className="h-16 w-full bg-primary hover:bg-primary/90 text-white rounded-[20px] font-black uppercase text-xs tracking-widest shadow-xl shadow-primary/20 transition-all active:scale-95">
                        Accept Mission
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-16 w-full border-2 border-slate-300 bg-white text-slate-900 hover:bg-slate-50 rounded-[20px] font-black uppercase text-xs tracking-widest transition-all active:scale-95" 
                        onClick={() => setSelectedPatientId(emergency.patientId)}
                      >
                        Full Medical Intel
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
  const { data: patient } = useDoc(patientId ? `users/${patientId}` : null);
  
  const dummyPatient = {
    fullName: "Patient Profile",
    bloodGroup: "O+",
    age: 28,
    gender: "Male",
    allergies: "Penicillin, Peanuts",
    conditions: "Type 1 Diabetes, Mild Asthma. Patient is usually carrying an inhaler.",
    medicalReports: [
      { id: '1', title: 'Clinical Summary 2024', date: '2024-01-15' },
      { id: '2', title: 'Radiology Assessment', date: '2023-11-22' }
    ]
  };

  const displayPatient = patient || dummyPatient;

  return (
    <Dialog open={!!patientId} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl border-none shadow-3xl rounded-[32px] overflow-hidden p-0">
        <DialogHeader className="p-8 bg-slate-900 text-white">
          <DialogTitle className="text-3xl font-black font-headline uppercase tracking-tight">Clinical Intelligence</DialogTitle>
          <DialogDescription className="text-primary font-black uppercase tracking-widest text-xs pt-1 opacity-90">Confidential Medical Record</DialogDescription>
        </DialogHeader>
        
        <div className="p-8 space-y-8">
          <div className="grid grid-cols-2 gap-6 bg-slate-50 p-8 rounded-[24px] border border-slate-200 shadow-inner">
            <div className="col-span-2 space-y-1">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Full Name</p>
              <p className="text-2xl font-black text-slate-900">{displayPatient.fullName}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Blood Type</p>
              <p className="text-3xl font-black text-red-600">{displayPatient.bloodGroup}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Vitals</p>
              <p className="font-black text-slate-900 text-lg">{displayPatient.age}Y | {displayPatient.gender || "Male"}</p>
            </div>
          </div>

          <section className="space-y-3">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 pb-2">Medical History</h3>
            <p className="text-sm font-bold italic p-5 bg-blue-50/50 border border-blue-100 rounded-[20px] text-slate-800 leading-relaxed">
              {displayPatient.conditions}
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 border-b border-slate-100 pb-2">Recent Reports</h3>
            <div className="space-y-3">
              {(displayPatient.medicalReports || dummyPatient.medicalReports).map((report: any) => (
                <div key={report.id} className="p-4 border border-slate-200 rounded-[20px] bg-white flex justify-between items-center hover:bg-slate-50 hover:border-primary/30 transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-100 rounded-xl text-primary">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900">{report.title}</p>
                      <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">{report.date}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary font-black uppercase text-[10px] tracking-widest hover:bg-primary/5">View PDF</Button>
                </div>
              ))}
            </div>
          </section>

          <div className="pt-4 flex flex-col sm:flex-row gap-4">
            <Button className="flex-1 h-16 bg-slate-900 hover:bg-slate-800 text-white font-black uppercase tracking-widest rounded-[20px] shadow-xl transition-all active:scale-95">
              Secure Download
            </Button>
            <Button variant="outline" className="flex-1 h-16 border-2 border-slate-200 font-black uppercase tracking-widest rounded-[20px] transition-all active:scale-95" onClick={() => onOpenChange(false)}>
              Close Intelligence
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
