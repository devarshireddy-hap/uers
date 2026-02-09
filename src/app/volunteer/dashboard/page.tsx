
"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, MapPin, User, HeartPulse, Clock, ChevronRight, Loader2, FileText, ShieldAlert, Heart } from "lucide-react";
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

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartPulse className="text-primary h-6 w-6" />
            <span className="font-bold text-xl font-headline">UERS Volunteer</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative cursor-pointer hover:bg-muted p-2 rounded-full transition-colors">
              <Bell className="h-6 w-6 text-muted-foreground" />
              {emergencies && emergencies.length > 0 && (
                <span className="absolute top-1 right-1 h-4 w-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center border-2 border-white font-bold">
                  {emergencies.length}
                </span>
              )}
            </div>
            <div className="flex items-center gap-3 pl-2 border-l">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold">Jane Volunteer</p>
                <p className="text-[10px] text-green-600 font-bold">LEVEL 4 RESPONDER</p>
              </div>
              <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center cursor-pointer border-2 border-primary/20">
                <User className="h-5 w-5 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto p-6">
        <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline mb-2 text-slate-900">Immediate Actions</h1>
            <p className="text-muted-foreground">Emergencies within 5km of your current location</p>
          </div>
          <div className="flex gap-2">
            <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100 px-3 py-1">
              Active GPS: BROADWAY ST
            </Badge>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 className="h-10 w-10 animate-spin text-primary" />
              <p className="text-sm font-bold text-muted-foreground animate-pulse">SCANNING LOCAL NETWORK...</p>
            </div>
          ) : emergencies && emergencies.length > 0 ? (
            emergencies.map((emergency) => (
              <Card key={emergency.id} className="overflow-hidden hover:shadow-xl transition-all border-l-[6px] border-l-red-500 bg-white">
                <CardContent className="p-0">
                  <div className="p-6 flex flex-col md:flex-row gap-6 md:items-center">
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Badge variant="destructive" className="uppercase font-bold tracking-tighter px-3">
                            {emergency.emergencyType?.replace("_", " ") || 'URGENT MEDICAL'}
                          </Badge>
                          <span className="text-xs font-bold text-red-600 flex items-center gap-1 bg-red-50 px-2 py-1 rounded">
                            <Clock className="h-3 w-3 animate-pulse" /> 0.8 KM AWAY
                          </span>
                        </div>
                        <span className="text-xs font-mono text-muted-foreground">ID: {emergency.id.slice(0, 8)}</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-blue-50 rounded-lg">
                            <MapPin className="h-5 w-5 text-primary shrink-0" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase">Patient Location</p>
                            <p className="text-sm font-bold">Main St & 4th Avenue Cross</p>
                            <p className="text-[10px] text-muted-foreground">{emergency.latitude?.toFixed(4)}, {emergency.longitude?.toFixed(4)}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <div className="p-2 bg-red-50 rounded-lg">
                            <ShieldAlert className="h-5 w-5 text-red-500 shrink-0" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold text-muted-foreground uppercase">Situation Detail</p>
                            <p className="text-sm font-bold capitalize">
                              {emergency.emergencyType?.replace("_", " ") || "Medical Assistance Required"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-3 md:w-56">
                      <Button className="w-full bg-primary hover:bg-primary/90 h-12 font-bold shadow-md">
                        ACCEPT & START NAVIGATION
                      </Button>
                      <Button variant="outline" className="w-full h-12 border-primary text-primary hover:bg-primary/5 font-bold" onClick={() => setSelectedPatientId(emergency.patientId)}>
                        VIEW PATIENT REPORT
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-20 bg-muted/20 rounded-xl border-2 border-dashed flex flex-col items-center">
              <HeartPulse className="h-16 w-16 text-muted-foreground/30 mb-4" />
              <h3 className="text-xl font-bold text-slate-400">Area is Clear</h3>
              <p className="text-sm text-muted-foreground">No pending emergency alerts in your radius.</p>
            </div>
          )}
        </div>

        <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Assists" value="12" icon={<HeartPulse className="h-6 w-6" />} description="Lifetime contribution" />
          <StatCard title="Lives Impacted" value="8" icon={<Heart className="h-6 w-6 fill-primary" />} description="Direct interventions" />
          <StatCard title="Volunteer Rank" value="Expert" icon={<User className="h-6 w-6" />} description="Certified Responder" />
        </section>
      </main>

      <PatientReportDialog patientId={selectedPatientId} onOpenChange={(open) => !open && setSelectedPatientId(null)} />
    </div>
  );
}

function PatientReportDialog({ patientId, onOpenChange }: { patientId: string | null, onOpenChange: (open: boolean) => void }) {
  const { data: patient, loading } = useDoc(patientId ? `users/${patientId}` : null);

  return (
    <Dialog open={!!patientId} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold font-headline">Patient Emergency Data</DialogTitle>
          <DialogDescription className="text-red-600 font-bold">CONFIDENTIAL: FOR MEDICAL EMERGENCY USE ONLY</DialogDescription>
        </DialogHeader>
        {loading ? (
          <div className="flex justify-center p-12"><Loader2 className="animate-spin text-primary h-10 w-10" /></div>
        ) : patient ? (
          <div className="space-y-6 pt-4">
            <div className="grid grid-cols-2 gap-4 bg-slate-900 text-white p-6 rounded-xl shadow-lg">
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-400">Full Legal Name</p>
                <p className="text-lg font-bold">{patient.fullName || 'UNAVAILABLE'}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-400">Critical Blood Group</p>
                <p className="text-2xl font-black text-red-500">{patient.bloodGroup || 'UNKNOWN'}</p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="text-[10px] font-bold uppercase text-slate-400">Age / Gender</p>
                <p className="font-bold">{patient.age || 'N/A'} yrs</p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <p className="text-[10px] font-bold uppercase text-slate-400">Allergies (High Risk)</p>
                <p className="font-bold text-orange-400">{patient.allergies || 'NONE LISTED'}</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider border-b pb-2">Medical History</h3>
              <div className="p-4 bg-red-50 border border-red-100 rounded-lg text-sm text-red-800 italic">
                {patient.conditions || "No known chronic conditions reported in UERS profile."}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider border-b pb-2">Emergency Contacts</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                 {patient.emergencyContacts && patient.emergencyContacts.length > 0 ? (
                   patient.emergencyContacts.map((c: any, i: number) => (
                     <div key={i} className="flex flex-col p-3 bg-white border rounded-lg shadow-sm">
                       <span className="text-xs font-bold text-muted-foreground uppercase">{c.relationship}</span>
                       <span className="font-bold">{c.name}</span>
                       <span className="text-primary font-mono text-sm">{c.phone}</span>
                     </div>
                   ))
                 ) : (
                   <p className="text-xs text-muted-foreground italic col-span-2">No emergency contacts listed for this user.</p>
                 )}
              </div>
            </div>

            <div className="pt-4 border-t flex gap-3">
               <Button className="flex-1 gap-2 bg-slate-900 h-12">
                 <Phone className="h-4 w-4" /> Call Contacts
               </Button>
               <Button variant="outline" className="flex-1 gap-2 h-12 border-primary text-primary" onClick={() => window.print()}>
                 <FileText className="h-4 w-4" /> Export Summary
               </Button>
            </div>
          </div>
        ) : (
          <div className="text-center p-12 space-y-4">
            <User className="h-12 w-12 text-muted-foreground mx-auto" />
            <p className="text-slate-500 font-bold">This patient has not completed their UERS Medical Profile.</p>
            <p className="text-xs text-muted-foreground">Baseline data unavailable. Proceed with standard first aid protocols.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function StatCard({ title, value, icon, description }: { title: string, value: string, icon: React.ReactNode, description: string }) {
  return (
    <Card className="bg-white hover:shadow-md transition-shadow">
      <CardContent className="p-6 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">{title}</p>
          <p className="text-3xl font-black text-slate-900">{value}</p>
          <p className="text-[10px] text-muted-foreground italic">{description}</p>
        </div>
        <div className="p-4 bg-blue-50 rounded-2xl text-primary shadow-sm">
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}

import { Phone } from 'lucide-react';
