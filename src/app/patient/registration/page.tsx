"use client"

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { User, ArrowLeft } from "lucide-react";

export default function PatientRegistration() {
  const router = useRouter();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/patient/dashboard');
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
          <div className="mx-auto p-4 bg-red-100 text-red-600 rounded-full w-fit mb-4">
            <User className="h-10 w-10" />
          </div>
          <CardTitle className="text-3xl font-black font-headline tracking-tighter">Patient Registration</CardTitle>
          <CardDescription className="font-bold text-slate-500">Create your emergency profile</CardDescription>
        </CardHeader>
        <CardContent>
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
              <Input id="email" type="email" placeholder="patient@example.com" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="+1 234 567 8900" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirm-password" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Confirm Password</Label>
              <Input id="confirm-password" type="password" placeholder="••••••••" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bloodgroup" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Blood Group</Label>
              <Input id="bloodgroup" placeholder="O+" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
            </div>
            <Button type="submit" className="w-full h-14 bg-red-600 hover:bg-red-700 rounded-xl text-lg font-black uppercase tracking-widest shadow-lg shadow-red-600/20 transition-all active:scale-95">
              Create Account
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t">
          <p className="text-sm text-slate-600 py-4">
            Already have an account?{' '}
            <Link href="/patient/login" className="text-red-600 font-black hover:underline">
              Sign in here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
