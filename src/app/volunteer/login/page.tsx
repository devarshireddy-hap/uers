
"use client"

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Heart, ArrowLeft } from "lucide-react";

export default function VolunteerLogin() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/volunteer/dashboard');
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
          <CardTitle className="text-3xl font-black font-headline tracking-tighter">Certified Medical Help</CardTitle>
          <CardDescription className="font-bold text-slate-500">Sign in to your responder account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Email Address</Label>
              <Input id="email" type="email" placeholder="responder@uers.org" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password" className="font-bold uppercase text-[10px] tracking-widest text-slate-500">Password</Label>
              <Input id="password" type="password" placeholder="••••••••" className="h-12 rounded-xl bg-slate-100 border-none font-bold" required />
            </div>
            <Button type="submit" className="w-full h-14 bg-orange-600 hover:bg-orange-700 rounded-xl text-lg font-black uppercase tracking-widest shadow-lg shadow-orange-600/20 transition-all active:scale-95">
              Sign In
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t">
          <p className="text-sm text-slate-600 py-4">
            Don't have an account?{' '}
            <Link href="/volunteer/registration" className="text-orange-600 font-black hover:underline">
              Register here
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
