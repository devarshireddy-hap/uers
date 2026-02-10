
"use client";

import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { User, Heart, Truck, Building2, ShieldAlert, ArrowRight } from "lucide-react";

export default function Home() {
  const roles = [
    {
      title: "Patient Portal",
      description: "Send SOS alerts and manage your medical profile",
      icon: <User className="h-8 w-8 text-red-500" />,
      link: "/patient/login",
      color: "bg-red-50",
      borderColor: "border-red-100",
    },
    {
      title: "Certified Medical Help",
      description: "Receive nearby alerts and provide immediate first aid",
      icon: <Heart className="h-8 w-8 text-orange-500" />,
      link: "/volunteer/login",
      color: "bg-orange-50",
      borderColor: "border-orange-100",
    },
    {
      title: "Ambulance Dispatch",
      description: "Coordinate vehicle routing and trauma team alerts",
      icon: <Truck className="h-8 w-8 text-blue-500" />,
      link: "/ambulance/login",
      color: "bg-blue-50",
      borderColor: "border-blue-100",
    },
    {
      title: "Hospital Portal",
      description: "Monitor incoming cases and manage ER bed capacity",
      icon: <Building2 className="h-8 w-8 text-slate-700" />,
      link: "/hospital/login",
      color: "bg-slate-50",
      borderColor: "border-slate-100",
    },
  ];

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center p-6 sm:p-12">
      <div className="max-w-4xl w-full text-center space-y-6 mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <ShieldAlert className="h-12 w-12 text-primary animate-pulse" />
          <h1 className="text-4xl sm:text-6xl font-black font-headline tracking-tighter text-slate-900">
            UERS
          </h1>
        </div>
        <h2 className="text-2xl font-bold text-slate-700">Unified Emergency Response System</h2>
        <p className="text-slate-500 max-w-2xl mx-auto">
          An integrated ecosystem connecting patients, volunteers, ambulance crews, and hospitals for lightning-fast emergency intervention.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl w-full">
        {roles.map((role) => (
          <Link key={role.title} href={role.link} className="group transition-transform active:scale-[0.98]">
            <Card className={`h-full border-2 ${role.borderColor} ${role.color} hover:shadow-xl transition-all duration-300 overflow-hidden rounded-3xl`}>
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="p-3 bg-white rounded-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">
                  {role.icon}
                </div>
                <div>
                  <CardTitle className="text-xl font-black font-headline tracking-tight">{role.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <CardDescription className="text-slate-600 font-medium text-sm leading-relaxed">
                  {role.description}
                </CardDescription>
                <div className="flex items-center text-sm font-black uppercase tracking-widest text-primary group-hover:translate-x-1 transition-transform">
                  Enter Portal <ArrowRight className="ml-2 h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <footer className="mt-16 text-slate-400 text-[10px] font-bold uppercase tracking-widest text-center border-t pt-8 w-full max-w-md">
        <p>&copy; {new Date().getFullYear()} UERS Network • Secure Infrastructure</p>
      </footer>
    </main>
  );
}
