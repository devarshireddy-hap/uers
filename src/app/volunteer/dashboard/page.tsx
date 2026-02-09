
"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, MapPin, User, HeartPulse, Clock, ChevronRight, Loader2, FileText, ShieldAlert, Heart, Phone } from "lucide-react";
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

  const activeEmergenciesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(
      collection(db, "emergencies"),
      where("status", "==", "pending"),
      orderBy("createdAt", "desc")
    );
  }, [db]);

  const { data: emergencies, loading } = useCollection(activeEmergenciesQuery);

  // Mock data for when DB is empty for demo purposes
  const dummyEmergencies = [
    {
      id: "demo-sos-1",
      patientId: "user-123-demo",
      emergencyType: "heart_attack",
      latitude: 40.7128,
      longitude: -74.0060,
      status: "pending",
      createdAt: new Date().toISOString()
    },
    {
      id: "demo-sos-2",
      patientId: "user-456-demo",
      emergencyType: "breathing_difficulty",
      latitude: 40.7130,
      longitude: -74.0070,
      status: "pending",
      createdAt: new Date().toISOString()
    }
  ];

  const displayEmergencies = (emergencies && emergencies.length > 0) ? emergencies : dummyEmergencies;

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartPulse className="text-primary h-6 w-6" />
            <span className="font-bold text-xl font-headline">Volunteer Hub</span>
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
          <h1 className="text-3xl font-bold font-headline">Immediate Actions</h1>
          <p className="text-muted-foreground">Nearby emergencies requiring first-aid or assistance.</p>
        </header>

        <div className="space-y-4">
          {loading ? (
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
                          <Clock className="h-3 w-3" /> Reported Just Now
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
                        <div className="flex gap-2 items-start">
                          <ShieldAlert className="h-4 w-4 text-red-500 mt-1 shrink-0" />
                          <div>
                            <p className="text-xs font-bold uppercase text-muted-foreground">Situation</p>
                            <p className="text-sm font-bold capitalize">{emergency.emergencyType?.replace("_", " ")}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2 w-full md:w-48">
                      <Button className="w-full bg-primary font-bold">Respond Now</Button>
                      <Button variant="outline" className="w-full text-primary border-primary font-bold" onClick={() => setSelectedPatientId(emergency.patientId)}>
                        View Full Report
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
           <StatCard title="Total Assists" value="14" description="Life-saving interventions" icon={<HeartPulse className="h-5 w-5" />} />
           <StatCard title="Rank" value="Gold" description="Certified Responder" icon={<Heart className="h-5 w-5 fill-primary" />} />
           <StatCard title="Lives Saved" value="5" description="Direct impact" icon={<User className="h-5 w-5" />} />
        </div>
      </main>

      <PatientReportDialog patientId={selectedPatientId} onOpenChange={(open) => !open && setSelectedPatientId(null)} />
    </div>
  );
}

function StatCard({ title, value, description, icon }: { title: string, value: string, description: string, icon: React.ReactNode }) {
  return (
    <Card className="bg-white">
      <CardContent className="p-6 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold text-muted-foreground uppercase">{title}</p>
          <p className="text-2xl font-black">{value}</p>
          <p className="text-[10px] italic text-muted-foreground">{description}</p>
        </div>
        <div className="p-3 bg-blue-50 text-primary rounded-xl">{icon}</div>
      </CardContent>
    </Card>
  );
}

function PatientReportDialog({ patientId, onOpenChange }: { patientId: string | null, onOpenChange: (open: boolean) => void }) {
  const { data: patient, loading } = useDoc(patientId ? `users/${patientId}` : null);
  
  // Dummy patient data if not found in DB
  const dummyPatient = {
    fullName: "John Doe",
    bloodGroup: "O+",
    age: 28,
    allergies: "Penicillin, Peanuts",
    conditions: "Type 1 Diabetes, Mild Asthma. Patient is usually carrying an inhaler and glucose packets.",
    emergencyContacts: [
      { name: "Mary Doe", relationship: "Spouse", phone: "+1 234 567 890" },
      { name: "Robert Doe", relationship: "Parent", phone: "+1 987 654 321" }
    ]
  };

  const displayPatient = patient || dummyPatient;

  return (
    <Dialog open={!!patientId} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold font-headline">Patient Emergency Report</DialogTitle>
          <DialogDescription className="text-red-600 font-bold uppercase tracking-tight">Access for Authorized Responders Only</DialogDescription>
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
              <h3 className="text-sm font-bold uppercase tracking-wider border-b pb-1">Emergency Contacts</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {displayPatient.emergencyContacts?.map((c: any, i: number) => (
                  <div key={i} className="p-3 border rounded-lg bg-white flex justify-between items-center">
                    <div>
                      <p className="text-[10px] font-bold uppercase text-muted-foreground">{c.relationship}</p>
                      <p className="font-bold">{c.name}</p>
                      <p className="text-sm text-primary font-mono">{c.phone}</p>
                    </div>
                    <Phone className="h-4 w-4 text-primary" />
                  </div>
                ))}
              </div>
            </section>

            <div className="flex gap-3 pt-4 border-t">
              <Button className="flex-1 bg-slate-900 font-bold gap-2">
                <Phone className="h-4 w-4" /> Call Family
              </Button>
              <Button variant="outline" className="flex-1 font-bold border-primary text-primary" onClick={() => window.print()}>
                <FileText className="h-4 w-4" /> Export Summary
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
