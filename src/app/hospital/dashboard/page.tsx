
"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Truck, Clock, Activity, ShieldAlert, Loader2, FileText, User, Heart } from "lucide-react";
import { useFirestore, useCollection, useDoc } from "@/firebase";
import { collection, query, where, orderBy, limit } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/firestore/use-memo-firebase";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export default function HospitalDashboard() {
  const db = useFirestore();
  const hospitalId = "city-general-001";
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

  const { data: incomingCases, loading } = useCollection(incomingQuery);

  // Dummy data for when DB is empty
  const dummyIncoming = [
    {
      id: "SOS-1002",
      assignedAmbulanceId: "AMB-NYC-405",
      emergencyType: "heart_attack",
      status: "transporting",
      patientId: "user-123-demo",
      createdAt: new Date().toISOString()
    },
    {
      id: "SOS-1005",
      assignedAmbulanceId: "AMB-NYC-902",
      emergencyType: "breathing_difficulty",
      status: "dispatched",
      patientId: "user-456-demo",
      createdAt: new Date().toISOString()
    }
  ];

  const displayCases = (incomingCases && incomingCases.length > 0) ? incomingCases : dummyIncoming;

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="text-primary h-7 w-7" />
            <h1 className="text-xl font-bold font-headline">ER Command: City General</h1>
          </div>
          <div className="flex items-center gap-4">
             <div className="text-sm font-bold bg-green-50 text-green-700 px-3 py-1 rounded-full flex items-center gap-2 border border-green-200">
                <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></span>
                System Live
             </div>
             <Button variant="outline" size="sm">Settings</Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <SummaryCard 
            title="Incoming Units" 
            value={displayCases.length.toString()} 
            icon={<Truck className="h-6 w-6" />} 
            color="text-primary"
            description="Active approach"
          />
          <SummaryCard 
            title="Avg ETA" 
            value="~8m" 
            icon={<Clock className="h-6 w-6" />} 
            color="text-orange-500"
            description="Fleet estimation"
          />
          <SummaryCard 
            title="Heart Cases" 
            value={displayCases.filter(c => c.emergencyType === 'heart_attack').length.toString()} 
            icon={<Heart className="h-6 w-6" />} 
            color="text-red-500"
            description="Cardiac priority"
          />
          <SummaryCard 
            title="Resp. Cases" 
            value={displayCases.filter(c => c.emergencyType === 'breathing_difficulty').length.toString()} 
            icon={<Activity className="h-6 w-6" />} 
            color="text-blue-500"
            description="Lungs priority"
          />
        </div>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-black font-headline tracking-tight uppercase">Emergency Intake Queue</h2>
            <Badge variant="outline" className="text-[10px] tracking-widest font-black uppercase">Real-Time Sync</Badge>
          </div>
          <Card className="overflow-hidden border-none shadow-xl">
            {loading && displayCases.length === 0 ? (
              <div className="flex justify-center p-20"><Loader2 className="animate-spin text-primary" /></div>
            ) : (
              <Table>
                <TableHeader className="bg-slate-900">
                  <TableRow className="hover:bg-slate-900 border-none">
                    <TableHead className="text-slate-400 uppercase font-black text-[10px]">Ambulance ID</TableHead>
                    <TableHead className="text-slate-400 uppercase font-black text-[10px]">Patient Condition</TableHead>
                    <TableHead className="text-slate-400 uppercase font-black text-[10px]">Status</TableHead>
                    <TableHead className="text-slate-400 uppercase font-black text-[10px]">Arrival ETA</TableHead>
                    <TableHead className="text-right text-slate-400 uppercase font-black text-[10px]">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody className="bg-white">
                  {displayCases.map((c) => (
                    <TableRow key={c.id} className="hover:bg-blue-50/50 transition-colors">
                      <TableCell className="font-mono font-black text-primary text-sm">{c.assignedAmbulanceId || 'PENDING'}</TableCell>
                      <TableCell>
                        <div className="font-black text-slate-900 uppercase text-xs">
                          {c.emergencyType === 'heart_attack' ? 'HEART (CARDIAC)' : 
                           c.emergencyType === 'breathing_difficulty' ? 'LUNGS (RESPIRATORY)' : 
                           c.emergencyType === 'accident' ? 'ACCIDENT (TRAUMA)' : 'UNKNOWN CONDITION'}
                        </div>
                        <p className="text-[10px] text-muted-foreground uppercase">Case ID: {c.id.slice(0, 8)}</p>
                      </TableCell>
                      <TableCell>
                        <Badge variant={c.status === 'transporting' ? 'destructive' : 'secondary'} className="animate-pulse px-3 py-1 text-[10px] font-black">
                          {c.status.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 font-black text-primary text-sm">
                          <Clock className="h-4 w-4" /> 5-7 MINS
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="gap-2 border-primary text-primary hover:bg-primary hover:text-white font-black text-[10px] uppercase h-8 px-4"
                          onClick={() => setSelectedPatientId(c.patientId)}
                        >
                          <FileText className="h-3 w-3" /> Medical Report
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </Card>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <Card>
             <CardHeader className="pb-2">
                <CardTitle className="text-lg font-headline flex justify-between items-center">
                   Recent Emergency Cases
                   <Badge variant="outline" className="text-[10px]">LAST 24H</Badge>
                </CardTitle>
             </CardHeader>
             <CardContent className="space-y-4 pt-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="flex items-center justify-between p-3 border rounded-lg bg-muted/20">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white rounded-full"><User className="h-4 w-4 text-slate-400" /></div>
                      <div>
                        <p className="text-xs font-bold">Case #DEMO-{i}0{i}</p>
                        <p className="text-[10px] text-muted-foreground uppercase">Handover Complete • 2h ago</p>
                      </div>
                    </div>
                    <Badge variant="outline" className="text-[10px] uppercase">Closed</Badge>
                  </div>
                ))}
             </CardContent>
           </Card>

           <Card className="bg-primary text-white border-none shadow-2xl">
             <CardHeader>
               <CardTitle className="text-lg font-headline uppercase tracking-widest">ER Status Intel</CardTitle>
             </CardHeader>
             <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/10 rounded-xl space-y-1">
                    <p className="text-[10px] font-bold text-white/50 uppercase">Ventilation</p>
                    <p className="text-xl font-black">4 AVAIL</p>
                  </div>
                  <div className="p-4 bg-white/10 rounded-xl space-y-1">
                    <p className="text-[10px] font-bold text-white/50 uppercase">On-Call Team</p>
                    <p className="text-xl font-black">12 ACTIVE</p>
                  </div>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex items-center gap-4">
                   <Activity className="h-8 w-8 text-green-400" />
                   <div>
                     <p className="text-sm font-bold">System Integrity</p>
                     <p className="text-[10px] text-white/40 uppercase tracking-widest">Encrypted Institutional Node Active</p>
                   </div>
                </div>
             </CardContent>
           </Card>
        </section>
      </main>

      <MedicalReportDialog patientId={selectedPatientId} onOpenChange={(open) => !open && setSelectedPatientId(null)} />
    </div>
  );
}

function SummaryCard({ title, value, icon, color, description }: { title: string, value: string, icon: React.ReactNode, color: string, description: string }) {
  return (
    <Card className="shadow-lg border-none bg-white">
      <CardContent className="p-6 flex items-center gap-5">
        <div className={`p-4 rounded-2xl bg-muted ${color}`}>
          {icon}
        </div>
        <div>
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">{title}</p>
          <p className="text-3xl font-black text-slate-900">{value}</p>
          <p className="text-[10px] text-muted-foreground italic">{description}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function MedicalReportDialog({ patientId, onOpenChange }: { patientId: string | null, onOpenChange: (open: boolean) => void }) {
  const { data: patient, loading } = useDoc(patientId ? `users/${patientId}` : null);
  
  const dummyPatient = {
    fullName: "John Doe",
    bloodGroup: "O+",
    age: 28,
    allergies: "Penicillin, Peanuts",
    conditions: "Type 1 Diabetes, Mild Asthma. Patient is usually carrying an inhaler.",
  };

  const displayPatient = patient || dummyPatient;

  return (
    <Dialog open={!!patientId} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl border-none shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black font-headline uppercase tracking-tight">Patient Baseline Intel</DialogTitle>
          <DialogDescription className="text-red-600 font-bold uppercase text-xs">Critical clinical history for emergency prep.</DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 pt-4">
          <div className="grid grid-cols-2 gap-4 bg-slate-900 text-white p-6 rounded-2xl shadow-inner">
            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase text-slate-400">Full Name</p>
              <p className="text-lg font-black">{displayPatient.fullName}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-bold uppercase text-slate-400">Blood Group</p>
              <p className="text-3xl font-black text-red-500">{displayPatient.bloodGroup}</p>
            </div>
            <div className="border-t border-white/10 pt-4 space-y-1">
              <p className="text-[10px] font-bold uppercase text-slate-400">Age</p>
              <p className="font-black">{displayPatient.age} YRS</p>
            </div>
            <div className="border-t border-white/10 pt-4 space-y-1">
              <p className="text-[10px] font-bold uppercase text-slate-400">Critical Allergies</p>
              <p className="font-black text-orange-400">{displayPatient.allergies}</p>
            </div>
          </div>

          <section className="space-y-2">
            <h3 className="text-xs font-black uppercase tracking-widest border-b pb-1 text-muted-foreground">Clinical Conditions</h3>
            <div className="p-4 bg-muted/50 rounded-xl text-sm italic border-l-4 border-l-primary shadow-sm">
              {displayPatient.conditions}
            </div>
          </section>

          <div className="grid grid-cols-2 gap-3 pt-4 border-t">
            <Button variant="outline" className="w-full h-12 font-black uppercase tracking-tight text-[10px] border-primary text-primary">
              <FileText className="h-3 w-3 mr-2" /> Recent Lab Results
            </Button>
            <Button variant="outline" className="w-full h-12 font-black uppercase tracking-tight text-[10px] border-primary text-primary">
              <Activity className="h-3 w-3 mr-2" /> Medication List
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
