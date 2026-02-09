
"use client"

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, MapPin, User, HeartPulse, Clock, ChevronRight, Loader2, FileText, ShieldAlert } from "lucide-react";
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
      <nav className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartPulse className="text-primary h-6 w-6" />
            <span className="font-bold text-xl font-headline">UERS Volunteer</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative cursor-pointer">
              <Bell className="h-6 w-6 text-muted-foreground" />
              {emergencies && emergencies.length > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center border-2 border-white">
                  {emergencies.length}
                </span>
              )}
            </div>
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center cursor-pointer">
              <User className="h-5 w-5 text-primary" />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto p-6">
        <header className="mb-8">
          <h1 className="text-3xl font-bold font-headline mb-2">Nearby Alerts</h1>
          <p className="text-muted-foreground">Emergency requests awaiting immediate first aid</p>
        </header>

        <div className="grid grid-cols-1 gap-6">
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : emergencies && emergencies.length > 0 ? (
            emergencies.map((emergency) => (
              <Card key={emergency.id} className="overflow-hidden hover:shadow-lg transition-shadow border-l-4 border-l-red-500">
                <CardContent className="p-0">
                  <div className="p-6 flex flex-col md:flex-row gap-6 md:items-center">
                    <div className="flex-1 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Badge variant="destructive" className="uppercase">
                            {emergency.emergencyType || 'URGENT'}
                          </Badge>
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" /> Just now
                          </span>
                        </div>
                        <span className="text-xs font-mono text-muted-foreground">#{emergency.id.slice(0, 5)}</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3">
                          <MapPin className="h-5 w-5 text-primary shrink-0 mt-1" />
                          <div>
                            <p className="text-sm font-semibold">Coordinates</p>
                            <p className="text-sm text-muted-foreground">
                              {emergency.latitude?.toFixed(4)}, {emergency.longitude?.toFixed(4)}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <ShieldAlert className="h-5 w-5 text-primary shrink-0 mt-1" />
                          <div>
                            <p className="text-sm font-semibold">Incident Type</p>
                            <p className="text-sm text-muted-foreground capitalize">
                              {emergency.emergencyType?.replace("_", " ") || "Medical Emergency"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2 md:w-48">
                      <Button className="w-full bg-primary hover:bg-primary/90">Respond</Button>
                      <Button variant="outline" className="w-full" onClick={() => setSelectedPatientId(emergency.patientId)}>
                        View Full Report
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <div className="text-center py-20 bg-muted/20 rounded-xl border-2 border-dashed">
              <HeartPulse className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No active emergencies in your area.</p>
            </div>
          )}
        </div>

        <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Assists" value="12" icon={<HeartPulse className="h-5 w-5" />} />
          <StatCard title="Lives Impacted" value="8" icon={<User className="h-5 w-5" />} />
          <StatCard title="Status" value="Online" icon={<div className="h-3 w-3 rounded-full bg-green-500" />} />
        </section>
      </main>

      <PatientReportDialog patientId={selectedPatientId} onOpenChange={(open) => !open && setSelectedPatientId(null)} />
    </div>
  );
}

function PatientReportDialog({ patientId, onOpenChange }: { patientId: string | null, onOpenChange: (open: boolean) => void }) {
  const db = useFirestore();
  const patientDocRef = useMemoFirebase(() => {
    if (!db || !patientId) return null;
    return collection(db, "users").withConverter(null as any).doc(patientId);
  }, [db, patientId]);

  // Use raw Firestore doc since patientId might be a subpath or doc ID
  // For simplicity here, we assume patientId is a UID in /users
  const { data: patient, loading } = useDoc(patientId ? `users/${patientId}` : null);

  return (
    <Dialog open={!!patientId} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Patient Medical Report</DialogTitle>
          <DialogDescription>Confidential information for emergency response only.</DialogDescription>
        </DialogHeader>
        {loading ? (
          <div className="flex justify-center p-8"><Loader2 className="animate-spin" /></div>
        ) : patient ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 bg-muted p-4 rounded-lg">
              <div>
                <p className="text-xs font-bold uppercase text-muted-foreground">Name</p>
                <p className="font-bold">{patient.fullName || 'Unknown'}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-muted-foreground">Blood Group</p>
                <p className="font-bold text-red-600">{patient.bloodGroup || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-muted-foreground">Age</p>
                <p className="font-bold">{patient.age || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-muted-foreground">Allergies</p>
                <p className="font-bold text-orange-600">{patient.allergies || 'None listed'}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-muted-foreground mb-2">Known Conditions</p>
              <p className="text-sm border p-3 rounded bg-white italic">
                {patient.conditions || "No chronic conditions reported."}
              </p>
            </div>
            <div>
               <p className="text-xs font-bold uppercase text-muted-foreground mb-2">Emergency Contacts</p>
               <div className="space-y-2">
                 {patient.emergencyContacts?.map((c: any, i: number) => (
                   <div key={i} className="text-sm flex justify-between p-2 border rounded">
                     <span>{c.name} ({c.relationship})</span>
                     <span className="font-mono">{c.phone}</span>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        ) : (
          <p className="text-center p-8 text-muted-foreground">Profile not found for this user.</p>
        )}
      </DialogContent>
    </Dialog>
  );
}

function StatCard({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) {
  return (
    <Card className="bg-white">
      <CardContent className="p-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className="p-3 bg-blue-50 rounded-xl text-primary">
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}
