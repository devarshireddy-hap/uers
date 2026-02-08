
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { User, Heart, Truck, Building2, ShieldAlert, ChevronRight, Smartphone, Monitor } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* App Section - Citizens & Responders */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-primary/10 to-blue-50 border-r border-border">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center p-4 bg-primary rounded-3xl text-white shadow-xl mb-2">
              <Smartphone size={40} />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-primary font-headline">UERS App</h1>
            <p className="text-muted-foreground">For Citizens, Medical Volunteers, and Ambulance Crews.</p>
          </div>

          <div className="space-y-4">
            <AppPortalCard 
              href="/patient" 
              title="Patient Access" 
              description="Emergency SOS & Medical ID" 
              icon={<User className="h-6 w-6" />} 
            />
            <AppPortalCard 
              href="/volunteer/login" 
              title="First Responder" 
              description="Volunteer aid & certifications" 
              icon={<Heart className="h-6 w-6 text-red-500" />} 
            />
            <AppPortalCard 
              href="/ambulance/login" 
              title="Ambulance Crew" 
              description="Dispatch & navigation hub" 
              icon={<Truck className="h-6 w-6 text-blue-600" />} 
            />
          </div>
        </div>
      </div>

      {/* Web Section - Hospitals */}
      <div className="flex-1 flex flex-col items-center justify-center p-8 bg-white">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center p-4 bg-slate-900 rounded-3xl text-white shadow-xl mb-2">
              <Monitor size={40} />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 font-headline">UERS Portal</h1>
            <p className="text-muted-foreground">Professional interface for Hospital ER Management.</p>
          </div>

          <Link href="/hospital/login" className="block group">
            <Card className="hover:shadow-2xl transition-all border-2 group-hover:border-slate-900 bg-slate-50 overflow-hidden">
              <div className="aspect-video relative overflow-hidden">
                <img 
                  src="https://picsum.photos/seed/hospital-view/800/400" 
                  alt="Hospital Hub" 
                  className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-500"
                  data-ai-hint="hospital building"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-6">
                  <div className="text-white">
                    <p className="text-xs font-bold uppercase tracking-widest opacity-80">Institutional Access</p>
                    <p className="text-2xl font-bold">City General Hub</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground mb-4">Monitor incoming ambulances, manage trauma units, and access real-time patient vitals.</p>
                <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white gap-2 h-12 text-lg">
                  <Building2 className="h-5 w-5" />
                  Enter Hospital Dashboard
                  <ChevronRight className="h-5 w-5 ml-auto" />
                </Button>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>

      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none">
        <div className="bg-white/90 backdrop-blur-md px-6 py-2 rounded-full border shadow-sm flex items-center gap-3">
          <ShieldAlert className="text-primary h-5 w-5" />
          <span className="font-bold text-sm tracking-tighter">UNIFIED EMERGENCY RESPONSE SYSTEM</span>
        </div>
      </div>
    </div>
  );
}

function AppPortalCard({ href, title, description, icon }: { href: string, title: string, description: string, icon: React.ReactNode }) {
  return (
    <Link href={href}>
      <div className="flex items-center gap-4 p-5 bg-white rounded-2xl border shadow-sm hover:shadow-md hover:border-primary transition-all group cursor-pointer">
        <div className="p-3 bg-muted rounded-xl group-hover:bg-primary/10 transition-colors">
          {icon}
        </div>
        <div className="flex-1">
          <h3 className="font-bold text-lg">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>
    </Link>
  );
}
