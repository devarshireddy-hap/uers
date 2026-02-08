
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Truck, Heart, Activity, ArrowLeft } from "lucide-react";

export default function ResponderLanding() {
  return (
    <div className="min-h-screen bg-blue-50/30 flex flex-col items-center justify-center p-6 text-center">
      <div className="max-w-md w-full space-y-8">
        <div className="space-y-2">
          <Activity className="mx-auto h-12 w-12 text-primary" />
          <h1 className="text-3xl font-bold font-headline">Responder Hub</h1>
          <p className="text-muted-foreground">Select your specialized dispatch portal to coordinate emergency efforts.</p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <Link href="/ambulance/login">
            <Button className="w-full h-20 text-xl gap-4 bg-primary hover:bg-primary/90">
              <Truck size={28} />
              Ambulance Crew
            </Button>
          </Link>
          
          <Link href="/volunteer/login">
            <Button variant="outline" className="w-full h-20 text-xl gap-4 border-primary text-primary hover:bg-primary/5">
              <Heart size={28} className="fill-primary" />
              Community Volunteer
            </Button>
          </Link>
        </div>

        <div className="pt-8">
          <Link href="/">
            <Button variant="ghost" className="text-muted-foreground hover:text-primary">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Main Hub
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
