
"use client"

import { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldAlert, User, Phone, ClipboardList, MapPin, ArrowLeft, FileUp, FileText, Trash2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function PatientDashboard() {
  const [isSOSActive, setIsSOSActive] = useState(false);
  const [reports, setReports] = useState([
    { id: '1', title: 'Blood Test Results', date: '2024-02-15', type: 'Laboratory' },
    { id: '2', title: 'Chest X-Ray', date: '2023-11-10', type: 'Radiology' },
  ]);

  const handleSOS = () => {
    setIsSOSActive(true);
    toast({
      title: "SOS ALERT SENT",
      description: "Dispatch teams and emergency contacts notified with your location.",
      variant: "destructive",
    });
    // Mock beep sound
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    audio.play().catch(() => {});
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const newReport = {
        id: Math.random().toString(36).substr(2, 9),
        title: file.name,
        date: new Date().toISOString().split('T')[0],
        type: 'Uploaded'
      };
      setReports([newReport, ...reports]);
      toast({
        title: "Report Uploaded",
        description: `${file.name} has been added to your profile.`,
      });
    }
  };

  const deleteReport = (id: string) => {
    setReports(reports.filter(r => r.id !== id));
    toast({
      title: "Report Deleted",
      description: "The document has been removed.",
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <header className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <ShieldAlert className="text-primary h-8 w-8" />
            <h1 className="text-2xl font-bold font-headline">Citizen Portal</h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="font-semibold text-sm">John Doe</p>
            <p className="text-xs text-muted-foreground">Verified User</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-primary font-bold">JD</div>
        </div>
      </header>

      <div className="flex flex-col items-center justify-center py-10">
        <button 
          onClick={handleSOS}
          disabled={isSOSActive}
          className={`relative w-48 h-48 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-2xl ${
            isSOSActive ? 'bg-red-600 scale-95 opacity-50 cursor-not-allowed' : 'bg-accent hover:bg-orange-600 active:scale-90 animate-pulse-orange'
          }`}
        >
          <ShieldAlert className="w-16 h-16 text-white mb-2" />
          <span className="text-white text-2xl font-bold tracking-widest">SOS</span>
          <p className="text-white/80 text-xs mt-1 px-4 text-center">Press for immediate help</p>
        </button>
        {isSOSActive && (
          <p className="mt-4 text-red-600 font-bold animate-pulse">EMERGENCY ACTIVE - HELP IS ON THE WAY</p>
        )}
      </div>

      <Tabs defaultValue="medical" className="w-full">
        <TabsList className="grid w-full grid-cols-4 rounded-xl">
          <TabsTrigger value="medical" className="flex gap-2 text-xs sm:text-sm"><ClipboardList className="h-4 w-4" /> Profile</TabsTrigger>
          <TabsTrigger value="reports" className="flex gap-2 text-xs sm:text-sm"><FileText className="h-4 w-4" /> Reports</TabsTrigger>
          <TabsTrigger value="contacts" className="flex gap-2 text-xs sm:text-sm"><Phone className="h-4 w-4" /> Contacts</TabsTrigger>
          <TabsTrigger value="location" className="flex gap-2 text-xs sm:text-sm"><MapPin className="h-4 w-4" /> Location</TabsTrigger>
        </TabsList>
        
        <TabsContent value="medical">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Medical Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="blood-group">Blood Group</Label>
                  <Select defaultValue="O+">
                    <SelectTrigger id="blood-group">
                      <SelectValue placeholder="Select blood group" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A+">A+</SelectItem>
                      <SelectItem value="A-">A-</SelectItem>
                      <SelectItem value="B+">B+</SelectItem>
                      <SelectItem value="B-">B-</SelectItem>
                      <SelectItem value="O+">O+</SelectItem>
                      <SelectItem value="O-">O-</SelectItem>
                      <SelectItem value="AB+">AB+</SelectItem>
                      <SelectItem value="AB-">AB-</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="age">Age</Label>
                  <Input id="age" type="number" defaultValue="28" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  <Select defaultValue="male">
                    <SelectTrigger id="gender">
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="allergies">Known Allergies</Label>
                  <Input id="allergies" placeholder="e.g. Penicillin, Peanuts" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="conditions">Chronic Conditions</Label>
                <textarea 
                  id="conditions" 
                  className="w-full min-h-[100px] p-3 rounded-md border border-input bg-background text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="Describe any chronic medical conditions..."
                ></textarea>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-primary hover:bg-primary/90">Update Medical Profile</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Medical Reports & Documents</CardTitle>
              <CardDescription>Upload tests, prescriptions, or imaging reports for emergency responders to access.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="report-upload" className="cursor-pointer">
                  <div className="border-2 border-dashed border-muted rounded-lg p-8 flex flex-col items-center justify-center bg-blue-50/20 hover:bg-blue-50/40 transition-colors">
                    <FileUp className="h-10 w-10 text-primary mb-2" />
                    <p className="text-sm font-medium">Click to upload medical document</p>
                    <p className="text-xs text-muted-foreground mt-1">PDF, JPG, PNG (max 10MB)</p>
                  </div>
                </Label>
                <Input id="report-upload" type="file" className="hidden" onChange={handleFileUpload} />
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Recent Documents</h3>
                {reports.length === 0 ? (
                  <p className="text-sm text-center py-4 text-muted-foreground">No reports uploaded yet.</p>
                ) : (
                  <div className="space-y-2">
                    {reports.map((report) => (
                      <div key={report.id} className="flex items-center justify-between p-3 border rounded-lg bg-white hover:shadow-sm transition-shadow">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-blue-100 rounded-md text-primary">
                            <FileText className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="text-sm font-bold">{report.title}</p>
                            <p className="text-xs text-muted-foreground">{report.type} • {report.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => deleteReport(report.id)}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Emergency Contacts</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {[1, 2].map((i) => (
                <div key={i} className="p-4 rounded-lg border bg-blue-50/50 space-y-4">
                  <h3 className="font-bold text-sm text-primary uppercase">Contact {i}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Name</Label>
                      <Input placeholder="Full Name" />
                    </div>
                    <div className="space-y-2">
                      <Label>Relationship</Label>
                      <Input placeholder="e.g. Spouse, Parent" />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label>Phone Number</Label>
                      <Input type="tel" placeholder="+1 234 567 890" />
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full border-dashed">+ Add Another Contact</Button>
            </CardContent>
            <CardFooter>
              <Button className="w-full bg-primary hover:bg-primary/90">Save Contacts</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="location">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Live Location Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div className="space-y-1">
                  <p className="font-semibold">Auto-share location on SOS</p>
                  <p className="text-sm text-muted-foreground">Recommended for faster emergency response</p>
                </div>
                <div className="h-6 w-11 rounded-full bg-primary relative cursor-pointer">
                  <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Home Address</Label>
                <Input placeholder="Enter your residential address" />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
