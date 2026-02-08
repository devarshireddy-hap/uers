
"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Truck, Clock, Clipboard, ArrowRight, User, ShieldAlert } from "lucide-react";

const incomingCases = [
  {
    id: "AMB-405",
    patient: "John Doe",
    age: 28,
    blood: "O+",
    eta: "4 mins",
    condition: "Critical",
    vitals: "98/60 BP, 110 HR",
    action: "Prep Trauma 1"
  },
  {
    id: "AMB-212",
    patient: "Sarah Smith",
    age: 45,
    blood: "B-",
    eta: "12 mins",
    condition: "Urgent",
    vitals: "120/80 BP, 88 HR",
    action: "ER Bed 4"
  }
];

export default function HospitalDashboard() {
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
          <SummaryCard title="Incoming" value="2" icon={<Truck className="h-5 w-5" />} color="text-primary" />
          <SummaryCard title="Wait Time" value="~5m" icon={<Clock className="h-5 w-5" />} color="text-orange-500" />
          <SummaryCard title="Beds Available" value="14" icon={<Clipboard className="h-5 w-5" />} color="text-green-500" />
          <SummaryCard title="Staff On" value="28" icon={<User className="h-5 w-5" />} color="text-blue-500" />
        </div>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold font-headline">Live Emergency Feed</h2>
            <Badge variant="outline" className="text-xs uppercase px-3">Real-time Syncing</Badge>
          </div>
          <Card className="overflow-hidden">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead>Ambulance ID</TableHead>
                  <TableHead>Patient Details</TableHead>
                  <TableHead>Condition</TableHead>
                  <TableHead>ETA</TableHead>
                  <TableHead>Vitals / Report</TableHead>
                  <TableHead className="text-right">Quick Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {incomingCases.map((c) => (
                  <TableRow key={c.id} className="hover:bg-blue-50/30 transition-colors">
                    <TableCell className="font-mono font-bold text-primary">{c.id}</TableCell>
                    <TableCell>
                      <div className="font-bold">{c.patient}</div>
                      <div className="text-xs text-muted-foreground">{c.age} yrs • {c.blood}</div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={c.condition === 'Critical' ? 'destructive' : 'secondary'}>
                        {c.condition}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2 font-bold text-primary">
                        <Clock className="h-4 w-4" /> {c.eta}
                      </div>
                    </TableCell>
                    <TableCell className="max-w-[200px]">
                      <div className="text-xs font-mono bg-muted p-2 rounded">{c.vitals}</div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button size="sm" className="bg-primary hover:bg-primary/90">
                        {c.action} <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <Card>
             <CardHeader>
               <CardTitle className="text-lg font-headline">Recent Reports</CardTitle>
             </CardHeader>
             <CardContent>
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/30 cursor-pointer">
                      <div className="flex items-center gap-4">
                        <div className="p-2 bg-blue-100 rounded-full text-primary">
                          <Clipboard className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-bold">Patient Report #PR-102{i}</p>
                          <p className="text-xs text-muted-foreground">Admitted 2h ago</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">View PDF</Button>
                    </div>
                  ))}
                </div>
             </CardContent>
           </Card>

           <Card className="bg-primary text-white">
             <CardHeader>
               <CardTitle className="text-lg font-headline">System Status</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
                <div className="p-4 bg-white/10 rounded-xl space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span>Emergency Response Network</span>
                    <span className="text-green-300 font-bold">CONNECTED</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span>Ambulance GPS Link</span>
                    <span className="text-green-300 font-bold">STABLE</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span>Local Volunteer Mesh</span>
                    <span className="text-green-300 font-bold">128 ACTIVE</span>
                  </div>
                </div>
                <p className="text-xs text-white/70 italic text-center">MediSOS Hospital Node v2.4.0</p>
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
