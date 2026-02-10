"use client"

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Truck, ArrowLeft } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useFirestore } from '@/firebase';
import { addAmbulance } from '@/lib/seed-initialization';
import type { AmbulanceUnit } from '@/lib/types';

export default function AmbulanceRegistration() {
  const router = useRouter();
  const db = useFirestore();
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const ambulanceId = `amb-${Date.now()}`;

    const ambulanceData: AmbulanceUnit = {
      id: ambulanceId,
      vehicleId: formData.get('vehicleId') as string,
      driverName: formData.get('driverName') as string,
      operatorName: formData.get('operatorName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      crewPin: formData.get('pin') as string,
      status: 'active',
      totalEmergenciesHandled: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      const success = await addAmbulance(db, ambulanceData);
      if (success) {
        toast({
          title: "Registration Successful!",
          description: "Ambulance unit registered successfully. Welcome to UERS!",
        });
        router.push('/ambulance/dashboard');
      } else {
        throw new Error('Failed to register ambulance');
      }
    } catch (error) {
      toast({
        title: "Registration Failed",
        description: error instanceof Error ? error.message : "An error occurred",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="absolute top-6 left-6">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
      </div>
      
      <Card className="max-w-md w-full bg-white shadow-2xl border-none rounded-3xl">
        <CardHeader className="text-center">
          <div className="mx-auto p-4 bg-blue-100 text-blue-600 rounded-full w-fit mb-4">
            <Truck className="h-10 w-10" />
          </div>
          <CardTitle className="text-3xl font-black font-headline tracking-tighter">Unit Registration</CardTitle>
          <CardDescription className="font-bold text-slate-500">Register your ambulance crew</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="vehicle-id" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Vehicle ID</Label>
              <Input id="vehicle-id" placeholder="AMB-DL-XXXX" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="driver-name" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Driver Name</Label>
                <Input id="driver-name" placeholder="John" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="operator-name" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Operator Name</Label>
                <Input id="operator-name" placeholder="Jane" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Email Address</Label>
              <Input id="email" type="email" placeholder="crew@ambulance.org" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+1 234 567 8900" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pin" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Create Crew PIN</Label>
              <Input id="pin" type="password" placeholder="****" className="h-12 rounded-xl bg-slate-100 border-none font-bold text-2xl" required />
            </div>
            <Button type="submit" className="w-full h-14 bg-blue-600 hover:bg-blue-700 rounded-xl text-lg font-black uppercase tracking-widest shadow-lg shadow-blue-600/20 transition-all active:scale-95">
              Register Unit
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t">
          <p className="text-sm text-slate-600 py-4">
            Already registered?{' '}
            <Link href="/ambulance/login" className="text-blue-600 font-black hover:underline">
              Sign in here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
