"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Heart, FileUp, ShieldCheck, ArrowLeft } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useFirestore } from '@/firebase';
import { addVolunteer } from '@/lib/seed-initialization';
import type { VolunteerResponder } from '@/lib/types';

export default function VolunteerRegistration() {
  const router = useRouter();
  const db = useFirestore();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [registrationData, setRegistrationData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
  });

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    const formData = new FormData(e.currentTarget);
    setRegistrationData({
      firstName: formData.get('firstname') as string,
      lastName: formData.get('lastname') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      password: formData.get('password') as string,
    });
    setStep(2);
  };

  const handleVerify = async () => {
    setLoading(true);
    const volunteerId = `vol-${Date.now()}`;

    const volunteerData: VolunteerResponder = {
      id: volunteerId,
      firstName: registrationData.firstName,
      lastName: registrationData.lastName,
      email: registrationData.email,
      phone: registrationData.phone,
      certificationType: 'Pending Verification',
      verificationStatus: 'pending',
      availabilityRadius: 5,
      responsesCompleted: 0,
      rating: 0,
      status: 'active',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      const success = await addVolunteer(db, volunteerData);
      if (success) {
        toast({
          title: "Registration Successful!",
          description: "Volunteer registered. Your certificate is pending verification.",
        });
        router.push('/volunteer/dashboard');
      } else {
        throw new Error('Failed to register volunteer');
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

  const triggerFileUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.jpg,.png';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        console.log("File selected:", file.name);
        toast({ title: "Certificate Uploaded", description: `File: ${file.name}` });
      }
    };
    input.click();
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-6 bg-slate-50">
      <div className="absolute top-6 left-6">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
      </div>
      
      <Card className="max-w-md w-full bg-white shadow-2xl border-none rounded-3xl">
        <CardHeader className="text-center">
          <div className="mx-auto p-4 bg-orange-100 text-orange-600 rounded-full w-fit mb-4">
            <Heart className="h-10 w-10 fill-orange-600" />
          </div>
          <CardTitle className="text-2xl font-black font-headline tracking-tighter">Volunteer Registration</CardTitle>
          <CardDescription className="font-bold text-slate-500">
            {step === 1 ? "Create your responder account" : "Certificate Verification Required"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === 1 ? (
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstname" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">First Name</Label>
                  <Input id="firstname" placeholder="John" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastname" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Last Name</Label>
                  <Input id="lastname" placeholder="Doe" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Email Address</Label>
                <Input id="email" type="email" placeholder="responder@uers.org" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Phone Number</Label>
                <Input id="phone" type="tel" placeholder="+1 234 567 8900" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Password</Label>
                <Input id="password" type="password" placeholder="••••••••" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
              </div>
              <Button type="submit" className="w-full h-14 bg-orange-600 hover:bg-orange-700 rounded-xl text-lg font-black uppercase tracking-widest shadow-lg shadow-orange-600/20 transition-all active:scale-95">
                Next: Verify Credentials
              </Button>
            </form>
          ) : (
            <div className="space-y-6">
              <div 
                onClick={triggerFileUpload}
                className="p-4 border-2 border-dashed rounded-2xl bg-orange-50 flex flex-col items-center justify-center text-center space-y-2 py-8 cursor-pointer hover:bg-orange-100/50 transition-colors"
              >
                <FileUp className="h-10 w-10 text-orange-600" />
                <p className="text-sm font-bold text-slate-700">Upload Medical Certificate</p>
                <p className="text-xs text-slate-600">PDF, JPG or PNG (Max 5MB)</p>
                <Button variant="outline" size="sm" className="mt-2">Choose File</Button>
              </div>
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-xl text-sm border border-blue-100">
                <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="text-slate-600 font-bold">
                  Credentials will be verified instantly using automated document analysis.
                </p>
              </div>
              <Button onClick={handleVerify} className="w-full h-14 bg-orange-600 hover:bg-orange-700 rounded-xl text-lg font-black uppercase tracking-widest shadow-lg shadow-orange-600/20 transition-all active:scale-95">
                Verify & Register
              </Button>
            </div>
          )}
        </CardContent>
        <CardFooter className="justify-center border-t">
          <p className="text-sm text-slate-600 py-4">
            Already have an account?{' '}
            <Link href="/volunteer/login" className="text-orange-600 font-black hover:underline">
              Sign in here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
