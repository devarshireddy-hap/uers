import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { User, Heart, Truck, Building2, ShieldAlert } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gradient-to-b from-background to-blue-50">
      <div className="max-w-4xl w-full space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center p-3 bg-primary rounded-2xl text-white mb-4">
            <ShieldAlert size={48} />
          </div>
          <h1 className="text-5xl font-bold tracking-tight text-primary font-headline">UERS</h1>
          <p className="text-xl text-muted-foreground">Unified Emergency Response System</p>
          <p className="text-muted-foreground">Choose your portal to begin</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <PortalCard 
            href="/patient" 
            title="Patient" 
            description="Manage medical info & emergency SOS" 
            icon={<User className="h-8 w-8" />} 
          />
          <PortalCard 
            href="/volunteer/login" 
            title="Volunteer" 
            description="Verified aid and emergency notifications" 
            icon={<Heart className="h-8 w-8" />} 
          />
          <PortalCard 
            href="/ambulance/login" 
            title="Ambulance" 
            description="Critical dispatch and navigation" 
            icon={<Truck className="h-8 w-8" />} 
          />
          <PortalCard 
            href="/hospital/login" 
            title="Hospital" 
            description="Manage incoming emergency patients" 
            icon={<Building2 className="h-8 w-8" />} 
          />
        </div>
      </div>
    </div>
  );
}

function PortalCard({ href, title, description, icon }: { href: string, title: string, description: string, icon: React.ReactNode }) {
  return (
    <Link href={href}>
      <Card className="hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer border-2 hover:border-primary group h-full">
        <CardHeader className="flex flex-col items-center text-center">
          <div className="p-4 bg-blue-100 rounded-full text-primary group-hover:bg-primary group-hover:text-white transition-colors mb-4">
            {icon}
          </div>
          <CardTitle className="text-2xl font-headline">{title}</CardTitle>
          <CardDescription className="mt-2">{description}</CardDescription>
        </CardHeader>
      </Card>
    </Link>
  );
}
