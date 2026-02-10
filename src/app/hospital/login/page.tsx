
"use client"

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building2, ArrowLeft } from "lucide-react";

export default function HospitalLogin() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/hospital/dashboard');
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
          <div className="mx-auto p-4 bg-slate-100 text-slate-700 rounded-full w-fit mb-4">
            <Building2 className="h-10 w-10" />
          </div>
          <CardTitle className="text-3xl font-black font-headline tracking-tighter">Hospital Portal</CardTitle>
          <CardDescription className="font-bold text-slate-500">Secure login for medical facilities</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="hospital-name" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Hospital Name</Label>
              <Input id="hospital-name" placeholder="e.g. City General Hospital" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="branch" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Branch</Label>
              <Select required>
                <SelectTrigger className="h-12 rounded-xl bg-slate-100 border-none font-bold">
                  <SelectValue placeholder="Select branch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="central">Central Wing</SelectItem>
                  <SelectItem value="north">North Campus</SelectItem>
                  <SelectItem value="east">East Emergency Hub</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Access Code</Label>
              <Input id="password" type="password" placeholder="••••••••" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
            </div>
            <Button type="submit" className="w-full h-14 bg-slate-700 hover:bg-slate-800 rounded-xl text-lg font-black uppercase tracking-widest shadow-lg shadow-slate-700/20 transition-all active:scale-95">
              Login to ER Dashboard
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t">
          <p className="text-sm text-slate-600 py-4">
            New facility?{' '}
            <Link href="/hospital/registration" className="text-slate-700 font-black hover:underline">
              Register here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
