
"use client"

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ShieldAlert, ArrowLeft, HeartPulse, Activity, Zap, Info } from "lucide-react";

export default function FirstAidGuidance() {
  const searchParams = useSearchParams();
  const type = searchParams.get('type') || 'other';

  const allGuides: Record<string, { title: string, icon: any, steps: string[] }> = {
    heart_attack: {
      title: "Chest Pain / Heart Attack",
      icon: <HeartPulse className="h-6 w-6 text-red-500" />,
      steps: [
        "Sit the person down and keep them calm.",
        "Loosen any tight clothing.",
        "If they have prescribed chest pain medication, help them take it.",
        "Do not leave them alone."
      ]
    },
    accident: {
      title: "Accident / Trauma",
      icon: <Activity className="h-6 w-6 text-blue-500" />,
      steps: [
        "Do not move the person unless there is immediate danger.",
        "Check for consciousness and breathing.",
        "Apply pressure to any bleeding areas with clean cloth.",
        "Keep the person warm and still."
      ]
    },
    breathing_difficulty: {
      title: "Breathing Difficulty",
      icon: <Zap className="h-6 w-6 text-orange-500" />,
      steps: [
        "Help the person sit upright.",
        "Assist with their inhaler if available.",
        "Loosen tight clothing around the neck.",
        "Encourage slow, deep breaths."
      ]
    },
    other: {
      title: "Basic Emergency Steps",
      icon: <Info className="h-6 w-6 text-slate-500" />,
      steps: [
        "Stay on the line with dispatch if possible.",
        "Check responsiveness and breathing.",
        "Clear the area for ambulance arrival.",
        "Gather any medication the person is taking."
      ]
    }
  };

  const guide = allGuides[type] || allGuides.other;

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <header className="flex items-center gap-4">
        <Link href="/patient">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold font-headline flex items-center gap-2">
            <ShieldAlert className="text-red-600" /> Emergency Guidance
          </h1>
          <p className="text-sm text-muted-foreground uppercase font-black">Dispatch teams are in transit</p>
        </div>
      </header>

      <div className="space-y-6">
        <div className="p-4 bg-red-600 text-white rounded-xl shadow-lg flex items-center gap-4 animate-pulse">
          <Zap className="h-8 w-8" />
          <p className="font-bold text-lg">STAY CALM. HELP IS COMING.</p>
        </div>

        <Card className="border-l-4 border-l-primary overflow-hidden shadow-xl">
          <CardHeader className="flex flex-row items-center gap-3 bg-muted/30">
            {guide.icon}
            <CardTitle className="text-lg font-headline">{guide.title}</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <ul className="space-y-3">
              {guide.steps.map((step, sIdx) => (
                <li key={sIdx} className="flex gap-3 text-sm">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                    {sIdx + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <footer className="pt-8 text-center">
        <Link href="/patient">
          <Button className="w-full bg-slate-900 h-12 font-bold uppercase tracking-widest rounded-xl">Return to Portal</Button>
        </Link>
      </footer>
    </div>
  );
}
