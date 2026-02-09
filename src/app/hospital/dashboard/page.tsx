
"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Truck, Clock, Clipboard, ArrowRight, User, ShieldAlert, Loader2, FileText } from "lucide-react";
import { useFirestore, useCollection } from "@/firebase";
import { collection, query, where, orderBy } from "firebase/firestore";
import { useMemoFirebase } from "@/firebase/firestore/use-memo-firebase";
import { useState } from "react";

export default function HospitalDashboard() {
  const db = useFirestore();
  const [hospitalId] = useState("city-general-001"); // Mocked active hospital ID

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
      where("createdAt", ">", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()) // Last 24h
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
            <h1 className="text-xl font-bold font-headline">City General - ER Dashboard</h1>
          </div>
          <div className="flex gap-4">
             <div className="flex items-center gap-2 px-3 py-1 bg-green-50 text-green-700 rounded-lg text-sm font-bold border border-green-200">
               <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
               System Live
             </div>
             <Button variant="outline" size="sm">Log Out</Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <SummaryCard 
            title="Incoming Ambulances" 
            value={incomingCases?.length.toString() || "0"} 
            icon={<Truck className="h-5 w-5" />} 
            color="text-primary" 
          />
          <SummaryCard title="Avg ETA" value="~6m" icon={<Clock className="h-5 w-5" />} color="text-orange-500" />
          <SummaryCard title="Beds Available" value="14" icon={<Clipboard className="h-5 w-5" />} color="text-green-500" />
          <SummaryCard title="Staff On" value="28" icon={<User className="h-5 w-5" />} color="text-blue-500" />
        </div>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold font-headline">Live Emergency Feed</h2>
            <Badge variant="outline" className="text-xs uppercase px-3">Real-time Syncing</Badge>
          </div>
          <Card className="overflow-hidden">
            {loadingIncoming ? (
              <div className="flex justify-center p-20"><Loader2 className="animate-spin" /></div>
            ) : incomingCases && incomingCases.length > 0 ? (
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead>Ambulance ID</TableHead>
                    <TableHead>Emergency Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>ETA</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {incomingCases.map((c) => (
                    <TableRow key={c.id} className="hover:bg-blue-50/30 transition-colors">
                      <TableCell className="font-mono font-bold text-primary">
                        {c.assignedAmbulanceId || 'UNASSIGNED'}
                      </TableCell>
                      <TableCell>
                        <div className="font-bold capitalize">{c.emergencyType?.replace("_", " ") || "General"}</div>
                        <div className="text-xs text-muted-foreground">ID: {c.patientId.slice(0, 8)}</div>
                      </TableCell>
                      <TableCell>
                        <Badge variant={c.emergencyType === 'heart_attack' ? 'destructive' : 'secondary'}>
                          {c.status.toUpperCase()}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 font-bold text-primary">
                          <Clock className="h-4 w-4" /> 5-8 mins
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button size="sm" variant="outline" className="gap-2">
                          <FileText className="h-4 w-4" /> Medical Reports
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="text-center py-20 text-muted-foreground">No incoming ambulances at the moment.</div>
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
                    <Loader2 className="animate-spin mx-auto" />
                  ) : recentCases && recentCases.length > 0 ? (
                    recentCases.map(c => (
                      <div key={c.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/30 cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-blue-100 rounded-full text-primary">
                            <User className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-sm font-bold">Case #{c.id.slice(0, 5)} - {c.emergencyType?.toUpperCase()}</p>
                            <p className="text-xs text-muted-foreground">Arrived {new Date(c.createdAt).toLocaleTimeString()}</p>
                          </div>
                        </div>
                        <Badge>COMPLETED</Badge>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-sm text-muted-foreground py-10">No recent cases recorded.</p>
                  )}
                </div>
             </CardContent>
           </Card>

           <Card className="bg-primary text-white">
             <CardHeader>
               <CardTitle className="text-lg font-headline">System Node Status</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
                <div className="p-4 bg-white/10 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span>ER Response Network</span>
                    <span className="text-green-300 font-bold">CONNECTED</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span>Live GPS Link</span>
                    <span className="text-green-300 font-bold">STABLE</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span>UERS Cloud Sync</span>
                    <span className="text-green-300 font-bold">ACTIVE</span>
                  </div>
                </div>
                <p className="text-xs text-white/70 italic text-center">UERS Hospital Node v2.4.0</p>
             </CardContent>
           </Card>
        </section>
      </main>
    </div>
  );
}

function SummaryCard({ title, value, icon, color }: { title: string, value: string, icon: React.ReactNode, color: string }) {
  return (
    <Card className="shadow-sm border-none bg-white">
      <CardContent className="p-6 flex items-center gap-4">
        <div className={`p-3 rounded-2xl bg-muted ${color}`}>
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}
