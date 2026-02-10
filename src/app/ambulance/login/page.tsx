
"use client"

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Truck, ArrowLeft } from "lucide-react";

export default function AmbulanceLogin() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/ambulance/dashboard');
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
          <div className="mx-auto p-4 bg-primary/10 text-primary rounded-full w-fit mb-4">
            <Truck className="h-10 w-10" />
          </div>
          <CardTitle className="text-3xl font-black font-headline tracking-tighter">Unit Login</CardTitle>
          <CardDescription className="font-bold text-slate-500">Secure Dispatch Authentication</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="vehicle-id" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Vehicle ID</Label>
              <Input id="vehicle-id" placeholder="AMB-DL-XXXX" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pin" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Crew PIN</Label>
              <Input id="pin" type="password" placeholder="****" className="h-12 rounded-xl bg-slate-100 border-none font-bold text-2xl" required />
            </div>
            <Button type="submit" className="w-full h-14 bg-primary hover:bg-primary/90 rounded-xl text-lg font-black uppercase tracking-widest shadow-lg shadow-primary/20 transition-all active:scale-95">
              Access Dispatch
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t">
          <p className="text-sm text-slate-600 py-4">
            New unit?{' '}
            <Link href="/ambulance/registration" className="text-primary font-black hover:underline">
              Register here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
