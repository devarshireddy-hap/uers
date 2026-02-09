
"use client"

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { ShieldAlert, User, Phone, ClipboardList, MapPin, ArrowLeft, FileUp, FileText, Trash2, Plus, HeartPulse, Activity, Zap, Info } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useFirestore } from '@/firebase';
import { triggerSOS, type EmergencyType } from '@/lib/sos';

export default function PatientDashboard() {
  const db = useFirestore();
  const router = useRouter();
  const [isSOSActive, setIsSOSActive] = useState(false);
  const [showSOSOptions, setShowSOSOptions] = useState(false);
  const [patientId] = useState("user-123-demo");
  const [autoShare, setAutoShare] = useState(true);
  const [address, setAddress] = useState("123 Manhattan Ave, NY 10001");
  const [isAddingContact, setIsAddingContact] = useState(false);
  const [newContact, setNewContact] = useState({ name: '', phone: '', relationship: '' });
  
  const [reports, setReports] = useState([
    { id: '1', title: 'Cardiology Assessment', date: '2024-02-15', type: 'Clinical' },
    { id: '2', title: 'Lung Capacity Test', date: '2023-11-10', type: 'Radiology' },
    { id: '3', title: 'Blood Work Summary', date: '2024-01-05', type: 'Laboratory' },
  ]);

  const [contacts, setContacts] = useState([
    { id: '1', name: 'Mary Doe', phone: '+1 234 567 890', relationship: 'Spouse' },
    { id: '2', name: 'Robert Doe', phone: '+1 987 654 321', relationship: 'Parent' },
  ]);

  const handleSOSClick = () => {
    setShowSOSOptions(true);
  };

  const handleSOSFinal = (type: EmergencyType) => {
    setIsSOSActive(true);
    triggerSOS(db, patientId, 40.7128, -74.0060, type);
    
    toast({
      title: "SOS ALERT SENT",
      description: "Dispatch teams notified. Redirecting to guidance...",
      variant: "destructive",
    });
    
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    audio.play().catch(() => {});

    setTimeout(() => {
      router.push(`/patient/guidance?type=${type}`);
    }, 1500);
  };

  const handleAddContact = () => {
    if (newContact.name && newContact.phone) {
      setContacts([...contacts, { ...newContact, id: Date.now().toString() }]);
      setNewContact({ name: '', phone: '', relationship: '' });
      setIsAddingContact(false);
      toast({ title: "Contact Added", description: "Successfully saved new emergency contact." });
    }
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
            <p className="text-xs text-muted-foreground">O+ | 28 Years</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold">JD</div>
        </div>
      </header>

      {!showSOSOptions ? (
        <div className="flex flex-col items-center justify-center py-6">
          <button 
            onClick={handleSOSClick}
            disabled={isSOSActive}
            className={`relative w-48 h-48 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-2xl ${
              isSOSActive ? 'bg-red-600 scale-95 opacity-50 cursor-not-allowed' : 'bg-accent hover:bg-orange-600 active:scale-90 animate-pulse-orange'
            }`}
          >
            <ShieldAlert className="w-16 h-16 text-white mb-2" />
            <span className="text-white text-2xl font-bold tracking-widest">SOS</span>
            <p className="text-white/80 text-xs mt-1 px-4 text-center uppercase">Emergency Only</p>
          </button>
        </div>
      ) : (
        <div className="py-6 space-y-4">
          <h2 className="text-center text-xl font-black uppercase tracking-tight text-red-600">Select Emergency Type</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <SOSOptionButton icon={<HeartPulse className="h-6 w-6"/>} label="Heart" onClick={() => handleSOSFinal('heart_attack')} />
            <SOSOptionButton icon={<Activity className="h-6 w-6"/>} label="Accident" onClick={() => handleSOSFinal('accident')} />
            <SOSOptionButton icon={<Zap className="h-6 w-6"/>} label="Respiratory" onClick={() => handleSOSFinal('breathing_difficulty')} />
            <SOSOptionButton icon={<Info className="h-6 w-6"/>} label="Fire" onClick={() => handleSOSFinal('fire')} />
            <SOSOptionButton icon={<ShieldAlert className="h-6 w-6"/>} label="Other" onClick={() => handleSOSFinal('other')} />
            <Button variant="ghost" onClick={() => setShowSOSOptions(false)} className="h-16 font-bold uppercase text-xs">Cancel</Button>
          </div>
        </div>
      )}

      <Tabs defaultValue="medical" className="w-full">
        <TabsList className="grid w-full grid-cols-4 rounded-xl">
          <TabsTrigger value="medical" className="flex gap-2"><ClipboardList className="h-4 w-4" /> Profile</TabsTrigger>
          <TabsTrigger value="reports" className="flex gap-2"><FileText className="h-4 w-4" /> Reports</TabsTrigger>
          <TabsTrigger value="contacts" className="flex gap-2"><Phone className="h-4 w-4" /> Contacts</TabsTrigger>
          <TabsTrigger value="location" className="flex gap-2"><MapPin className="h-4 w-4" /> Location</TabsTrigger>
        </TabsList>
        
        <TabsContent value="medical">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Emergency Profile</CardTitle>
              <CardDescription>Vital signs and baseline medical data.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Blood Group</Label>
                  <Input readOnly value="O+" className="bg-muted" />
                </div>
                <div className="space-y-2">
                  <Label>Age</Label>
                  <Input readOnly value="28" className="bg-muted" />
                </div>
                <div className="space-y-2">
                  <Label>Allergies</Label>
                  <Input readOnly value="Penicillin, Peanuts" className="bg-muted" />
                </div>
                <div className="space-y-2">
                  <Label>Weight</Label>
                  <Input readOnly value="78 kg" className="bg-muted" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Chronic Conditions</Label>
                <div className="p-3 bg-muted rounded-md text-sm italic">
                  Type 1 Diabetes, Mild Asthma. Responds well to standard inhalers.
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Medical Reports</CardTitle>
              <CardDescription>Responders access these during active SOS events.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="report-upload" className="cursor-pointer">
                  <div className="border-2 border-dashed border-muted rounded-lg p-8 flex flex-col items-center justify-center bg-blue-50/20 hover:bg-blue-50/40 transition-colors">
                    <FileUp className="h-8 w-8 text-primary mb-2" />
                    <p className="text-sm font-medium">Upload New Document</p>
                  </div>
                </Label>
                <Input id="report-upload" type="file" className="hidden" onChange={handleFileUpload} />
              </div>

              <div className="space-y-2">
                {reports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-3 border rounded-lg bg-white">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm font-bold">{report.title}</p>
                        <p className="text-[10px] text-muted-foreground">{report.type} • {report.date}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-destructive" onClick={() => deleteReport(report.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline">Emergency Contacts</CardTitle>
                <CardDescription>People we notify when SOS is pressed.</CardDescription>
              </div>
              <Button size="sm" variant="outline" className="gap-2" onClick={() => setIsAddingContact(true)}>
                <Plus className="h-4 w-4" /> Add Contact
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {isAddingContact && (
                <div className="p-4 border rounded-xl bg-muted/30 space-y-3">
                  <div className="grid grid-cols-3 gap-2">
                    <Input placeholder="Name" value={newContact.name} onChange={e => setNewContact({...newContact, name: e.target.value})} />
                    <Input placeholder="Phone" value={newContact.phone} onChange={e => setNewContact({...newContact, phone: e.target.value})} />
                    <Input placeholder="Rel." value={newContact.relationship} onChange={e => setNewContact({...newContact, relationship: e.target.value})} />
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="w-full" onClick={handleAddContact}>Save</Button>
                    <Button size="sm" variant="ghost" className="w-full" onClick={() => setIsAddingContact(false)}>Cancel</Button>
                  </div>
                </div>
              )}
              {contacts.map((contact) => (
                <div key={contact.id} className="p-4 rounded-lg border bg-blue-50/50 flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold text-primary uppercase">Contact: {contact.relationship}</p>
                    <p className="font-bold">{contact.name}</p>
                    <p className="text-sm">{contact.phone}</p>
                  </div>
                  <Phone className="h-5 w-5 text-primary" />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="location">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Security & Location</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div className="space-y-1">
                  <p className="font-semibold">Auto-Share Location on SOS</p>
                  <p className="text-xs text-muted-foreground italic">Required for accurate dispatching.</p>
                </div>
                <Switch 
                  checked={autoShare} 
                  onCheckedChange={setAutoShare}
                />
              </div>
              <div className="space-y-2">
                <Label>Registered Home Address</Label>
                <Input 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  placeholder="Enter your home address"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function SOSOptionButton({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <Button 
      variant="outline" 
      onClick={onClick} 
      className="h-24 flex flex-col gap-2 border-2 hover:border-primary hover:bg-primary/5 group"
    >
      <div className="group-hover:scale-110 transition-transform">{icon}</div>
      <span className="text-[10px] font-black uppercase tracking-widest">{label}</span>
    </Button>
  );
}
