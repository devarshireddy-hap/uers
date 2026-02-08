
"use client"

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Building2, User, ChevronRight, AlertCircle, Info } from "lucide-react";

export default function AmbulanceDashboard() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <nav className="bg-primary text-white p-4 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Navigation className="h-6 w-6" />
            <span className="font-bold text-xl font-headline">Dispatch: AMB-NYC-405</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium bg-red-600 px-3 py-1 rounded-full animate-pulse">EN ROUTE</span>
          </div>
        </div>
      </nav>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3">
        {/* Navigation Map Mockup */}
        <div className="lg:col-span-2 relative bg-blue-100 min-h-[400px]">
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
            {/* Mock Map Image */}
            <img 
              src="https://picsum.photos/seed/map/1200/800" 
              alt="Map" 
              className="w-full h-full object-cover opacity-60 grayscale" 
            />
            {/* Navigation Overlay */}
            <div className="absolute inset-0 bg-blue-500/10 pointer-events-none"></div>
            
            {/* Route Path (SVG Mock) */}
            <svg className="absolute w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M 10 90 Q 50 50 90 10" stroke="hsl(var(--primary))" strokeWidth="2" fill="none" strokeDasharray="5,5" className="animate-[dash_2s_linear_infinite]" />
            </svg>
            
            {/* Locations */}
            <div className="absolute top-[10%] right-[10%] p-2 bg-white rounded-lg shadow-xl border-2 border-primary animate-bounce">
              <Building2 className="h-6 w-6 text-primary" />
              <div className="absolute top-10 right-0 whitespace-nowrap bg-black text-white text-[10px] px-2 py-1 rounded">City General</div>
            </div>
            <div className="absolute bottom-[10%] left-[10%] p-2 bg-white rounded-lg shadow-xl border-2 border-red-500">
              <User className="h-6 w-6 text-red-500" />
              <div className="absolute top-10 left-0 whitespace-nowrap bg-black text-white text-[10px] px-2 py-1 rounded">Emergency Location</div>
            </div>
          </div>
          
          <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-2xl border border-primary/20 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-primary rounded-full text-white">
                <Navigation className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Next Turn</p>
                <p className="text-xl font-bold">400m - Turn Right on Broadway</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-primary">4 min</p>
              <p className="text-sm text-muted-foreground">To Hospital</p>
            </div>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="p-6 bg-white border-l space-y-6 overflow-y-auto">
          <section className="space-y-3">
            <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Patient Details</h2>
            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold">John Doe</span>
                  <span className="text-xs font-bold bg-red-100 text-red-700 px-2 py-1 rounded">CRITICAL</span>
                </div>
                <p className="text-sm">Blood: <span className="font-bold">O+</span> | Age: <span className="font-bold">28</span></p>
                <p className="text-sm text-muted-foreground italic">"Patient found unconscious, suspected anaphylaxis."</p>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-3">
            <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Hospital ETA</h2>
            <Card>
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-sm font-bold">City General Hospital</p>
                    <p className="text-xs text-muted-foreground">3.2 km via Main St</p>
                  </div>
                </div>
                <div className="p-3 bg-blue-50 rounded-lg flex items-center gap-3">
                  <AlertCircle className="h-4 w-4 text-primary" />
                  <p className="text-xs">Trauma unit notified. ER Team on standby.</p>
                </div>
                <Button className="w-full bg-primary">Best Shortest Path Recalculated</Button>
              </CardContent>
            </Card>
          </section>

          <section className="space-y-3">
             <h2 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">Nearby Volunteers</h2>
             <div className="space-y-2">
               {[1, 2].map(i => (
                 <div key={i} className="flex items-center justify-between p-3 border rounded-lg">
                   <div className="flex items-center gap-3">
                     <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold">V{i}</div>
                     <div>
                       <p className="text-xs font-bold">Vol. ID #123{i}</p>
                       <p className="text-[10px] text-green-600 font-bold">ON SITE</p>
                     </div>
                   </div>
                   <Button size="icon" variant="ghost" className="h-8 w-8"><Info className="h-4 w-4" /></Button>
                 </div>
               ))}
             </div>
          </section>
        </div>
      </div>
    </div>
  );
}
