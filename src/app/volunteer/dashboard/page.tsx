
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
  const [ambulanceStatus, setAmbulanceStatus] = useState<Record<string, 'reached' | 'waiting' | null>>({});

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
      latitude: 40.7128,
      longitude: -74.0060,
      status: "pending",
      createdAt: new Date().toISOString()
    }
  ];

  const displayEmergencies = (emergencies && emergencies.length > 0) ? emergencies : dummyEmergencies;

  const updateAmbulanceStatus = (id: string, status: 'reached' | 'waiting') => {
    setAmbulanceStatus(prev => ({ ...prev, [id]: status }));
  };

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartPulse className="text-primary h-6 w-6" />
            <span className="font-bold text-xl font-headline">Certified Medical Help</span>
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
          <h1 className="text-3xl font-bold font-headline">Live Emergencies</h1>
          <p className="text-muted-foreground">Certified responders needed at these locations.</p>
        </header>

        <div className="space-y-4">
          {loading && displayEmergencies.length === 0 ? (
            <div className="flex justify-center p-12"><Loader2 className="animate-spin h-8 w-8 text-primary" /></div>
          ) : (
            displayEmergencies.map((emergency) => (
              <Card key={emergency.id} className="border-l-4 border-l-red-500 overflow-hidden hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-2">
                        <Badge variant="destructive" className="uppercase font-black text-[10px] tracking-widest">
                          {emergency.emergencyType?.replace("_", " ") || "URGENT"}
                        </Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" /> Just Now
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex gap-2 items-start">
                          <MapPin className="h-4 w-4 text-primary mt-1 shrink-0" />
                          <div>
                            <p className="text-xs font-bold uppercase text-muted-foreground">Location</p>
                            <p className="text-sm font-bold">Broadway & 42nd St</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2 w-full md:w-56">
                      <Button className="w-full bg-primary font-bold">Respond Now</Button>
                      <Button variant="outline" className="w-full text-primary border-primary font-bold" onClick={() => setSelectedPatientId(emergency.patientId)}>
                        View Full Report
                      </Button>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <Button 
                          variant={ambulanceStatus[emergency.id] === 'reached' ? 'default' : 'outline'} 
                          className="text-[10px] h-9 gap-1"
                          onClick={() => updateAmbulanceStatus(emergency.id, 'reached')}
                        >
                          <CheckCircle2 className="h-3 w-3" /> Reached
                        </Button>
                        <Button 
                          variant={ambulanceStatus[emergency.id] === 'waiting' ? 'destructive' : 'outline'} 
                          className="text-[10px] h-9 gap-1"
                          onClick={() => updateAmbulanceStatus(emergency.id, 'waiting')}
                        >
                          <XCircle className="h-3 w-3" /> Waiting
                        </Button>
                      </div>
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
    fullName: "John Doe",
    bloodGroup: "O+",
    age: 28,
    allergies: "Penicillin, Peanuts",
    conditions: "Type 1 Diabetes, Mild Asthma. Patient is usually carrying an inhaler and glucose packets.",
    medicalReports: [
      { id: '1', title: 'Cardiology 2024 Summary', date: '2024-01-10' },
      { id: '2', title: 'Respiratory Assessment', date: '2023-11-05' }
    ]
  };

  const displayPatient = patient || dummyPatient;

  return (
    <Dialog open={!!patientId} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold font-headline">Patient Emergency Report</DialogTitle>
          <DialogDescription className="text-red-600 font-bold uppercase tracking-tight">Clinical baseline for responders</DialogDescription>
        </DialogHeader>
        
        {loading && patientId !== 'user-123-demo' ? (
          <div className="flex justify-center p-12"><Loader2 className="animate-spin h-10 w-10 text-primary" /></div>
        ) : (
          <div className="space-y-6 pt-4">
            <div className="grid grid-cols-2 gap-4 bg-slate-900 text-white p-6 rounded-xl">
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-400">Full Name</p>
                <p className="text-lg font-bold">{displayPatient.fullName}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-400">Blood Group</p>
                <p className="text-2xl font-black text-red-500">{displayPatient.bloodGroup}</p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="text-[10px] font-bold uppercase text-slate-400">Age</p>
                <p className="font-bold">{displayPatient.age} Years</p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="text-[10px] font-bold uppercase text-slate-400">Critical Allergies</p>
                <p className="font-bold text-orange-400">{displayPatient.allergies}</p>
              </div>
            </div>

            <section className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider border-b pb-1">Chronic History</h3>
              <p className="text-sm italic p-4 bg-red-50 border rounded-lg">{displayPatient.conditions}</p>
            </section>

            <section className="space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider border-b pb-1">Recent Medical Reports</h3>
              <div className="space-y-2">
                {displayPatient.medicalReports?.map((report: any) => (
                  <div key={report.id} className="p-3 border rounded-lg bg-white flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <FileText className="h-4 w-4 text-primary" />
                      <div>
                        <p className="text-sm font-bold">{report.title}</p>
                        <p className="text-[10px] text-muted-foreground italic">{report.date}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-primary font-bold">View PDF</Button>
                  </div>
                ))}
              </div>
            </section>

            <div className="pt-4 border-t">
              <Button variant="outline" className="w-full font-bold border-primary text-primary" onClick={() => onOpenChange(false)}>
                Close Report
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
