
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Building2, ArrowLeft, Monitor, ShieldCheck } from "lucide-react";

export default function HospitalLanding() {
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-center text-white">
      <div className="max-w-md w-full space-y-8">
        <div className="space-y-2">
          <div className="mx-auto p-4 bg-white/10 rounded-full w-fit mb-4">
            <Building2 className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-3xl font-bold font-headline">Institutional Portal</h1>
          <p className="text-slate-400">Secure entry for Hospitals, Trauma Centers, and Medical Facilities.</p>
        </div>

        <div className="space-y-4">
          <Link href="/hospital/login" className="block">
            <Button className="w-full h-16 text-lg bg-white text-slate-900 hover:bg-slate-100 font-bold transition-transform active:scale-95">
              <Monitor className="mr-2 h-5 w-5" />
              Login to ER Dashboard
            </Button>
          </Link>
          
          <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
            <ShieldCheck size={14} />
            <span>Encrypted Institutional Access Only</span>
          </div>
        </div>

        <div className="pt-8">
          <Link href="/">
            <Button variant="ghost" className="text-white/50 hover:text-white hover:bg-white/10">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Main Hub
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
