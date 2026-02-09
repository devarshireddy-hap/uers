
"use client"

import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ShieldAlert, ArrowLeft, HeartPulse, Activity, Zap } from "lucide-react";

export default function FirstAidGuidance() {
  const guides = [
    {
      title: "Chest Pain / Heart Attack",
      icon: <HeartPulse className="h-6 w-6 text-red-500" />,
      steps: [
        "Sit the person down and keep them calm.",
        "Loosen any tight clothing.",
        "If they have prescribed chest pain medication (like nitroglycerin), help them take it.",
        "Do not leave them alone."
      ]
    },
    {
      title: "Unconscious / Not Breathing",
      icon: <Zap className="h-6 w-6 text-orange-500" />,
      steps: [
        "Check responsiveness. Tap and shout.",
        "Open airway by tilting head back slightly.",
        "If not breathing, start CPR: 30 compressions followed by 2 breaths.",
        "Continue until help arrives or they start breathing."
      ]
    },
    {
      title: "Severe Bleeding",
      icon: <Activity className="h-6 w-6 text-red-600" />,
      steps: [
        "Apply direct pressure to the wound using a clean cloth.",
        "Keep pressure firm until bleeding stops.",
        "If bleeding is through the cloth, add another layer on top. Do not remove the first.",
        "Elevate the limb if possible."
      ]
    }
  ];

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
          <p className="text-sm text-muted-foreground uppercase font-black">Ambulance is on the way</p>
        </div>
      </header>

      <div className="space-y-6">
        <div className="p-4 bg-red-600 text-white rounded-xl shadow-lg flex items-center gap-4 animate-pulse">
          <Zap className="h-8 w-8" />
          <p className="font-bold text-lg">STAY CALM. DO NOT PANIC.</p>
        </div>

        {guides.map((guide, idx) => (
          <Card key={idx} className="border-l-4 border-l-primary overflow-hidden">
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
        ))}
      </div>

      <footer className="pt-8 text-center">
        <Link href="/patient">
          <Button className="w-full bg-slate-900 h-12 font-bold uppercase tracking-widest">Return to Status</Button>
        </Link>
      </footer>
    </div>
  );
}
