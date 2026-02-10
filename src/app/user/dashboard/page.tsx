
"use client"

import { useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { ShieldAlert, Phone, ClipboardList, MapPin, ArrowLeft, FileUp, FileText, Trash2, Plus, Zap } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useFirestore } from '@/firebase';
import { triggerSOS } from '@/lib/sos';

export default function UserDashboard() {
  const [_isPending, startTransition] = useTransition();
  const db = useFirestore();
  const router = useRouter();
  const [isSOSActive, setIsSOSActive] = useState(false);
  const [userId] = useState("user-123-demo");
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
    setIsSOSActive(true);

    // Show toast and play audio immediately
    toast({
      title: "SOS ALERT SENT",
      description: "Emergency teams notified. Showing first-aid guidance...",
      variant: "destructive",
    });

    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    audio.play().catch(() => {});

    // Navigate to guidance page immediately
    const finalEid = `local-${Date.now()}`;
    const params = new URLSearchParams({ eid: finalEid, type: 'other' });
    router.push(`/user/guidance?${params.toString()}`);

    // Send SOS in background without blocking navigation
    triggerSOS(db, userId, 28.6139, 77.2090, 'other').finally(() => {
      setIsSOSActive(false);
    });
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

      <div className="flex flex-col items-center justify-center py-12 space-y-6">
        <button 
          onClick={handleSOSClick}
          disabled={isSOSActive}
          className={`relative w-64 h-64 rounded-full flex flex-col items-center justify-center transition-all duration-300 shadow-[0_0_50px_rgba(255,153,51,0.3)] ${
            isSOSActive ? 'bg-red-600 scale-95 opacity-50 cursor-not-allowed' : 'bg-accent hover:bg-orange-600 active:scale-90 animate-pulse-orange'
          }`}
        >
          <ShieldAlert className="w-24 h-24 text-white mb-2" />
          <span className="text-white text-4xl font-black tracking-widest">SOS</span>
          <p className="text-white/80 text-xs mt-2 px-6 text-center font-black uppercase tracking-tight">Tap to Broadcast Emergency</p>
        </button>
        <div className="bg-red-50 text-red-600 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest border border-red-100 flex items-center gap-2">
          <Zap className="h-3 w-3" /> Satellite Uplink Active
        </div>
      </div>

      <Tabs defaultValue="medical" className="w-full">
        <TabsList className="grid w-full grid-cols-4 rounded-2xl h-14 bg-white border p-1 shadow-sm">
          <TabsTrigger value="medical" className="rounded-xl flex gap-2 font-black uppercase text-[10px] tracking-widest"><ClipboardList className="h-4 w-4" /> Profile</TabsTrigger>
          <TabsTrigger value="reports" className="rounded-xl flex gap-2 font-black uppercase text-[10px] tracking-widest"><FileText className="h-4 w-4" /> Reports</TabsTrigger>
          <TabsTrigger value="contacts" className="rounded-xl flex gap-2 font-black uppercase text-[10px] tracking-widest"><Phone className="h-4 w-4" /> Contacts</TabsTrigger>
          <TabsTrigger value="location" className="rounded-xl flex gap-2 font-black uppercase text-[10px] tracking-widest"><MapPin className="h-4 w-4" /> Safety</TabsTrigger>
        </TabsList>
        
        <TabsContent value="medical" className="mt-6">
          <Card className="rounded-3xl shadow-lg border-none">
            <CardHeader>
              <CardTitle className="font-headline text-2xl font-black">Emergency Profile</CardTitle>
              <CardDescription className="font-bold">Critical clinical data shared with responders instantly on SOS.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label className="font-black uppercase text-[10px] tracking-widest text-muted-foreground">Blood Group</Label>
                  <Input readOnly value="O+" className="h-12 bg-slate-50 border-none font-black text-red-600" />
                </div>
                <div className="space-y-2">
                  <Label className="font-black uppercase text-[10px] tracking-widest text-muted-foreground">Age</Label>
                  <Input readOnly value="28" className="h-12 bg-slate-50 border-none font-black" />
                </div>
                <div className="space-y-2">
                  <Label className="font-black uppercase text-[10px] tracking-widest text-muted-foreground">Allergies</Label>
                  <Input readOnly value="Penicillin, Peanuts" className="h-12 bg-slate-50 border-none font-black text-orange-600" />
                </div>
                <div className="space-y-2">
                  <Label className="font-black uppercase text-[10px] tracking-widest text-muted-foreground">Weight</Label>
                  <Input readOnly value="78 kg" className="h-12 bg-slate-50 border-none font-black" />
                </div>
              </div>
              <div className="space-y-2 pt-4 border-t">
                <Label className="font-black uppercase text-[10px] tracking-widest text-muted-foreground">Chronic Conditions</Label>
                <div className="p-4 bg-slate-50 rounded-2xl text-sm font-bold italic leading-relaxed text-slate-700">
                  Type 1 Diabetes, Mild Asthma. User is usually carrying a portable inhaler in right pocket.
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="mt-6">
          <Card className="rounded-3xl shadow-lg border-none">
            <CardHeader>
              <CardTitle className="font-headline text-2xl font-black">Medical Documents</CardTitle>
              <CardDescription className="font-bold">Historical reports accessible by trauma teams during SOS events.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="report-upload" className="cursor-pointer group">
                  <div className="border-4 border-dashed border-slate-100 rounded-3xl p-12 flex flex-col items-center justify-center bg-blue-50/10 hover:bg-blue-50/40 hover:border-primary/20 transition-all duration-300">
                    <div className="p-4 bg-white rounded-full shadow-sm mb-4 group-hover:scale-110 transition-transform">
                      <FileUp className="h-10 w-10 text-primary" />
                    </div>
                    <p className="text-sm font-black uppercase tracking-widest">Upload Clinical Report</p>
                    <p className="text-[10px] text-muted-foreground mt-2 font-bold">PDF, JPG, OR DICOM (MAX 20MB)</p>
                  </div>
                </Label>
                <Input id="report-upload" type="file" className="hidden" onChange={handleFileUpload} />
              </div>

              <div className="space-y-3">
                {reports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-4 border rounded-2xl bg-white hover:border-primary/30 transition-all shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-slate-100 rounded-xl text-primary">
                        <FileText className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-sm font-black uppercase tracking-tight">{report.title}</p>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase">{report.type} • {report.date}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-destructive hover:bg-red-50 rounded-xl" onClick={() => deleteReport(report.id)}>
                      <Trash2 className="h-5 w-5" />
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contacts" className="mt-6">
          <Card className="rounded-3xl shadow-lg border-none">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="font-headline text-2xl font-black">Emergency Network</CardTitle>
                <CardDescription className="font-bold">Automated SMS and calling sequence triggered on SOS.</CardDescription>
              </div>
              <Button size="sm" variant="outline" className="gap-2 font-black uppercase text-[10px] tracking-widest rounded-xl border-2" onClick={() => setIsAddingContact(true)}>
                <Plus className="h-4 w-4" /> New Contact
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {isAddingContact && (
                <div className="p-6 border-2 border-primary/20 rounded-3xl bg-blue-50/30 space-y-4 animate-in fade-in slide-in-from-top-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <Label className="text-[10px] font-black uppercase">Full Name</Label>
                      <Input placeholder="e.g. Mary Doe" value={newContact.name} onChange={e => setNewContact({...newContact, name: e.target.value})} className="h-12 bg-white rounded-xl border-none font-bold" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-black uppercase">Phone Number</Label>
                      <Input placeholder="+1..." value={newContact.phone} onChange={e => setNewContact({...newContact, phone: e.target.value})} className="h-12 bg-white rounded-xl border-none font-bold" />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-[10px] font-black uppercase">Relation</Label>
                      <Input placeholder="e.g. Spouse" value={newContact.relationship} onChange={e => setNewContact({...newContact, relationship: e.target.value})} className="h-12 bg-white rounded-xl border-none font-bold" />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button className="flex-1 h-12 rounded-xl font-black uppercase tracking-widest" onClick={handleAddContact}>Save Contact</Button>
                    <Button variant="ghost" className="flex-1 h-12 rounded-xl font-black uppercase tracking-widest" onClick={() => setIsAddingContact(false)}>Cancel</Button>
                  </div>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contacts.map((contact) => (
                  <div key={contact.id} className="p-5 rounded-2xl border-2 border-slate-100 bg-white flex justify-between items-center group hover:border-primary/20 transition-all shadow-sm">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-primary uppercase tracking-widest">{contact.relationship}</p>
                      <p className="font-black text-lg">{contact.name}</p>
                      <p className="text-sm font-bold text-muted-foreground">{contact.phone}</p>
                    </div>
                    <div className="p-4 bg-slate-50 rounded-2xl text-slate-400 group-hover:bg-primary/10 group-hover:text-primary transition-all">
                      <Phone className="h-6 w-6" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="location" className="mt-6">
          <Card className="rounded-3xl shadow-lg border-none">
            <CardHeader>
              <CardTitle className="font-headline text-2xl font-black">Safety Preferences</CardTitle>
              <CardDescription className="font-bold">Manage location broadcasting and residency data.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between p-6 bg-blue-50/50 rounded-3xl border border-blue-100">
                <div className="space-y-1">
                  <p className="font-black uppercase tracking-tight text-slate-900">Auto-Share Location on SOS</p>
                  <p className="text-[10px] text-muted-foreground font-bold uppercase leading-tight max-w-xs">Recommended: Broadcasts coordinates to nearest help centers instantly.</p>
                </div>
                <Switch 
                  checked={autoShare} 
                  onCheckedChange={setAutoShare}
                  className="data-[state=checked]:bg-primary"
                />
              </div>
              <div className="space-y-2 pt-4 border-t">
                <Label className="font-black uppercase text-[10px] tracking-widest text-muted-foreground">Primary Residence Address</Label>
                <Input 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  placeholder="Enter your registered address"
                  className="h-14 rounded-2xl bg-slate-50 border-none font-bold text-slate-900"
                />
                <p className="text-[10px] text-muted-foreground font-bold uppercase pt-1">Used for dispatch fallback if GPS is unavailable.</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
