
"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Truck, Clock, Clipboard, ArrowRight, User, ShieldAlert, Loader2, FileText, Activity } from "lucide-react";
import { useFirestore, useCollection } from "@/firebase";
import { collection, query, where, orderBy, limit } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/firestore/use-memo-firebase";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useDoc } from "@/firebase";

export default function HospitalDashboard() {
  const db = useFirestore();
  const [hospitalId] = useState("city-general-001");
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);

  const incomingQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(
      collection(db, "emergencies"),
      where("hospitalId", "==", hospitalId),
      where("status", "in", ["dispatched", "transporting"]),
      orderBy("createdAt", "desc")
    );
  }, [db, hospitalId]);

  const recentCasesQuery = useMemoFirebase(() => {
    if (!db) return null;
    return query(
      collection(db, "emergencies"),
      where("hospitalId", "==", hospitalId),
      where("status", "==", "completed"),
      orderBy("createdAt", "desc"),
      limit(10)
    );
  }, [db, hospitalId]);

  const { data: incomingCases, loading: loadingIncoming } = useCollection(incomingQuery);
  const { data: recentCases, loading: loadingRecent } = useCollection(recentCasesQuery);

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="text-primary h-7 w-7" />
            <h1 className="text-xl font-bold font-headline">City General - ER Command</h1>
          </div>
          <div className="flex gap-4">
             <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-bold border border-green-200">
               <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
               Live Feed Active
             </div>
             <Button variant="outline" size="sm">System Settings</Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SummaryCard 
            title="Incoming Ambulances" 
            value={incomingCases?.length.toString() || "0"} 
            icon={<Truck className="h-6 w-6" />} 
            color="text-primary" 
            description="Active vehicle approach"
          />
          <SummaryCard 
            title="Avg Arrival ETA" 
            value="~7m" 
            icon={<Clock className="h-6 w-6" />} 
            color="text-orange-500" 
            description="Network traffic estimation"
          />
          <SummaryCard 
            title="Trauma Units" 
            value="4/6" 
            icon={<Activity className="h-6 w-6" />} 
            color="text-green-500" 
            description="Beds ready for intake"
          />
        </div>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold font-headline">Live Emergency Intake</h2>
            <Badge variant="outline" className="text-xs uppercase px-3">Real-time GPS Sync</Badge>
          </div>
          <Card className="overflow-hidden">
            {loadingIncoming ? (
              <div className="flex justify-center p-20"><Loader2 className="animate-spin text-primary" /></div>
            ) : incomingCases && incomingCases.length > 0 ? (
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead>Ambulance ID</TableHead>
                    <TableHead>Condition / Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>ETA</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {incomingCases.map((c) => (
                    <TableRow key={c.id} className="hover:bg-blue-50/30 transition-colors">
                      <TableCell className="font-mono font-bold text-primary">
                        {c.assignedAmbulanceId || 'PENDING'}
                      </TableCell>
                      <TableCell>
                        <div className="font-bold capitalize text-red-600">
                          {c.emergencyType === 'heart_attack' ? 'Heart (Cardiac)' : 
                           c.emergencyType === 'breathing_difficulty' ? 'Lungs (Respiratory)' : 
                           c.emergencyType === 'accident' ? 'Accident (Trauma)' : 'Unknown / Other'}
                        </div>
                        <div className="text-xs text-muted-foreground uppercase tracking-tight">Case ID: {c.id.slice(0, 8)}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={c.status === 'transporting' ? 'destructive' : 'secondary'} className="animate-pulse">
                          {c.status.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 font-bold text-primary">
                          <Clock className="h-4 w-4" /> 4-6 mins
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="gap-2 border-primary text-primary hover:bg-primary hover:text-white"
                          onClick={() => setSelectedPatientId(c.patientId)}
                        >
                          <FileText className="h-4 w-4" /> Medical Report
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-20 text-muted-foreground">No incoming emergencies reported.</div>
            )}
          </Card>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <Card>
             <CardHeader>
               <CardTitle className="text-lg font-headline">Recent Emergency Cases (24h)</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="space-y-4">
                  {loadingRecent ? (
                    <Loader2 className="animate-spin mx-auto text-primary" />
                  ) : recentCases && recentCases.length > 0 ? (
                    recentCases.map(c => (
                      <div key={c.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/30 cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-blue-100 rounded-full text-primary">
                            <User className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-sm font-bold">Case #{c.id.slice(0, 5)} - {c.emergencyType?.toUpperCase()}</p>
                            <p className="text-xs text-muted-foreground">Handover at {new Date(c.createdAt).toLocaleTimeString()}</p>
                          </div>
                        </div>
                        <Badge variant="secondary">HANDED OVER</Badge>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-sm text-muted-foreground py-10">No recent handover cases.</p>
                  )}
                </div>
             </CardContent>
           </Card>

           <Card className="bg-primary text-white">
             <CardHeader>
               <CardTitle className="text-lg font-headline">ER Status Information</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
                <div className="p-4 bg-white/10 rounded-xl space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="flex items-center gap-2"><Activity className="h-4 w-4" /> Ventilation Status</span>
                    <span className="text-green-300 font-bold">80% CAPACITY</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="flex items-center gap-2"><User className="h-4 w-4" /> On-Call Surgeons</span>
                    <span className="text-green-300 font-bold">4 AVAILABLE</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="flex items-center gap-2"><Truck className="h-4 w-4" /> Ambulance Link</span>
                    <span className="text-green-300 font-bold">ENCRYPTED</span>
                  </div>
                </div>
                <p className="text-[10px] text-white/50 uppercase tracking-widest text-center">UERS Institutional Network v2.4</p>
             </CardContent>
           </Card>
        </section>
      </main>

      <MedicalReportDialog patientId={selectedPatientId} onOpenChange={(open) => !open && setSelectedPatientId(null)} />
    </div>
  );
}

function MedicalReportDialog({ patientId, onOpenChange }: { patientId: string | null, onOpenChange: (open: boolean) => void }) {
  const { data: patient, loading } = useDoc(patientId ? `users/${patientId}` : null);

  return (
    <Dialog open={!!patientId} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Emergency Medical History</DialogTitle>
          <DialogDescription>Accessing patient baseline data for ER preparation.</DialogDescription>
        </DialogHeader>
        {loading ? (
          <div className="flex justify-center p-8"><Loader2 className="animate-spin text-primary" /></div>
        ) : patient ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4 bg-red-50 p-4 rounded-lg border border-red-100">
              <div>
                <p className="text-[10px] font-bold uppercase text-muted-foreground">Full Name</p>
                <p className="font-bold text-lg">{patient.fullName || 'Anonymous User'}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-muted-foreground">Blood Type</p>
                <p className="font-black text-2xl text-red-600">{patient.bloodGroup || 'UNKNOWN'}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-muted-foreground">Age</p>
                <p className="font-bold">{patient.age || 'N/A'}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase text-muted-foreground">Allergies</p>
                <p className="font-bold text-orange-600">{patient.allergies || 'NONE REPORTED'}</p>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-muted-foreground mb-2">Chronic Conditions</p>
              <div className="p-3 bg-white border rounded shadow-inner min-h-[60px] italic text-sm">
                {patient.conditions || "No chronic history recorded."}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="outline" className="w-full gap-2">
                <FileText className="h-4 w-4" /> Lab Results
              </Button>
              <Button variant="outline" className="w-full gap-2">
                <ShieldAlert className="h-4 w-4" /> Medications
              </Button>
            </div>
          </div>
        ) : (
          <p className="text-center p-8 text-muted-foreground">No baseline records found for this patient.</p>
        )}
      </DialogContent>
    </Dialog>
  );
}

function SummaryCard({ title, value, icon, color, description }: { title: string, value: string, icon: React.ReactNode, color: string, description: string }) {
  return (
    <Card className="shadow-sm border-none bg-white">
      <CardContent className="p-6 flex items-center gap-5">
        <div className={`p-4 rounded-2xl bg-muted ${color}`}>
          {icon}
        </div>
        <div>
          <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{title}</p>
          <p className="text-3xl font-black">{value}</p>
          <p className="text-[10px] text-muted-foreground italic">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}
