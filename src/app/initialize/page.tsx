"use client"

import { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useFirestore } from '@/firebase';
import { initializeSeedData, clearSeedData } from '@/lib/seed-initialization';
import { toast } from "@/hooks/use-toast";
import { Database, Trash2, ArrowLeft, CheckCircle } from "lucide-react";

export default function DataInitializationPage() {
  const db = useFirestore();
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const handleInitialize = async () => {
    setLoading(true);
    try {
      const result = await initializeSeedData(db);
      if (result.success) {
        setInitialized(true);
        toast({
          title: "Data Initialized Successfully!",
          description: `Added ${result.counts.hospitals} hospitals, ${result.counts.ambulances} ambulances, ${result.counts.volunteers} volunteers, and ${result.counts.users} users.`,
        });
      } else {
        toast({
          title: "Initialization Failed",
          description: result.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClear = async () => {
    if (!window.confirm('Are you sure you want to delete all seed data? This cannot be undone!')) {
      return;
    }
    
    setLoading(true);
    try {
      const success = await clearSeedData(db);
      if (success) {
        setInitialized(false);
        toast({
          title: "Data Cleared",
          description: "All seed data has been removed from the database.",
        });
      } else {
        toast({
          title: "Clear Failed",
          description: "An error occurred while clearing data",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-2xl mx-auto">
        <Link href="/" className="text-slate-600 hover:text-slate-900 mb-6 inline-flex items-center gap-2">
          <ArrowLeft className="h-4 w-4" /> Back to Home
        </Link>

        <Card className="border-none shadow-xl rounded-3xl">
          <CardHeader className="text-center pb-4">
            <div className="mx-auto p-4 bg-primary/10 text-primary rounded-full w-fit mb-4">
              <Database className="h-10 w-10" />
            </div>
            <CardTitle className="text-4xl font-black font-headline">Data Initialization</CardTitle>
            <CardDescription className="text-lg mt-2">Set up demonstration data for cross-platform testing</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {initialized && (
              <Alert className="bg-green-50 border-green-200">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800 font-bold">
                  ✓ Seed data has been initialized. You can now test all portals with demo accounts!
                </AlertDescription>
              </Alert>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
              <h3 className="font-black text-lg mb-3">📊 What Gets Loaded:</h3>
              <ul className="space-y-2 text-sm font-bold text-slate-700">
                <li>✓ 5 Hospital Facilities with ER bed management</li>
                <li>✓ 10 Ambulance Units assigned to hospitals</li>
                <li>✓ 5 Certified Medical Volunteers with verification status</li>
                <li>✓ 5 User Records with emergency profiles</li>
              </ul>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6">
              <h3 className="font-black text-lg mb-3">🔗 Cross-Platform Coordination:</h3>
              <ul className="space-y-2 text-sm font-bold text-slate-700">
                <li>• Hospitals see assigned ambulances and active emergencies</li>
                <li>• Ambulances sync with hospital dashboards in real-time</li>
                <li>• Volunteers connect to nearby emergencies within 5-10km radius</li>
                <li>• Patients see responder availability and hospital bed status</li>
                <li>• All emergencies coordinate across all platforms</li>
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-black uppercase text-slate-500 mb-2">Hospital Demo Logins:</p>
                <div className="bg-slate-50 p-4 rounded-xl text-xs font-mono space-y-1 text-slate-700">
                  <p>Code: HOS-DL-001 to HOS-DL-005</p>
                  <p>Access Code: ••••••••</p>
                </div>
              </div>
              <div>
                <p className="text-xs font-black uppercase text-slate-500 mb-2">Ambulance Demo Logins:</p>
                <div className="bg-slate-50 p-4 rounded-xl text-xs font-mono space-y-1 text-slate-700">
                  <p>ID: AMB-DL-0001 to AMB-DL-0010</p>
                  <p>PIN: 1234, 5678, etc.</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                onClick={handleInitialize}
                disabled={loading || initialized}
                className="flex-1 h-14 bg-primary hover:bg-primary/90 rounded-xl text-lg font-black uppercase tracking-widest shadow-lg transition-all active:scale-95"
              >
                {loading ? "Initializing..." : "Load Demo Data"}
              </Button>
              
              {initialized && (
                <Button
                  onClick={handleClear}
                  disabled={loading}
                  variant="destructive"
                  className="h-14 px-6 rounded-xl font-black uppercase tracking-widest gap-2"
                >
                  <Trash2 className="h-4 w-4" /> Clear
                </Button>
              )}
            </div>

            <div className="text-center pt-4 border-t">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Quick Access Links</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Link href="/user/login">
                  <Button variant="outline" className="w-full text-xs font-black">User</Button>
                </Link>
                <Link href="/volunteer/login">
                  <Button variant="outline" className="w-full text-xs font-black">Volunteer</Button>
                </Link>
                <Link href="/ambulance/login">
                  <Button variant="outline" className="w-full text-xs font-black">Ambulance</Button>
                </Link>
                <Link href="/hospital/login">
                  <Button variant="outline" className="w-full text-xs font-black">Hospital</Button>
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mt-8 text-center text-xs font-bold text-slate-500 uppercase tracking-widest">
          <p>🔐 Secure Data Coordination System • Real-Time Emergency Management</p>
        </div>
      </div>
    </div>
  );
}
