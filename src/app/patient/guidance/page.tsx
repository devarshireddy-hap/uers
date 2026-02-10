
"use client"

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ShieldAlert, ArrowLeft, HeartPulse, Activity, Zap, Info, Wind, Thermometer } from "lucide-react";

export default function FirstAidGuidance() {
  const searchParams = useSearchParams();
  const type = searchParams.get('type') || 'other';

  const allGuides: Record<string, { title: string, icon: any, steps: string[] }> = {
    heart_attack: {
      title: "Chest Pain / Heart Related",
      icon: <HeartPulse className="h-6 w-6 text-red-500" />,
      steps: [
        "Sit the person down and keep them calm.",
        "Loosen any tight clothing around the neck and chest.",
        "Ask if they have prescribed chest pain medication (like Nitroglycerin).",
        "Monitor breathing and consciousness closely.",
        "If they lose consciousness, be prepared to start CPR if trained."
      ]
    },
    accident: {
      title: "Accident / Trauma / Bleeding",
      icon: <Activity className="h-6 w-6 text-blue-500" />,
      steps: [
        "Do not move the person unless there is immediate danger (fire, explosion).",
        "Apply firm, direct pressure to any bleeding areas with a clean cloth.",
        "If an object is embedded in the wound, do not remove it; pad around it.",
        "Keep the person warm and still to prevent shock.",
        "Check for head injuries and keep the neck stable."
      ]
    },
    breathing_difficulty: {
      title: "Breathing Difficulty / Asthma",
      icon: <Wind className="h-6 w-6 text-orange-500" />,
      steps: [
        "Help the person sit upright to make breathing easier.",
        "Assist them with their rescue inhaler if they have one.",
        "Loosen tight clothing and ensure fresh air flow.",
        "Try to keep them calm as anxiety can worsen breathing issues.",
        "Watch for blue tint on lips or fingernails."
      ]
    },
    stroke: {
      title: "Stroke Recognition (FAST)",
      icon: <Zap className="h-6 w-6 text-purple-500" />,
      steps: [
        "Face: Ask them to smile. Does one side droop?",
        "Arms: Ask them to raise both arms. Does one drift down?",
        "Speech: Ask them to repeat a simple phrase. Is it slurred?",
        "Time: Note the exact time symptoms started.",
        "Keep them lying on their side if they vomit; do not give food or drink."
      ]
    },
    choking: {
      title: "Choking Emergency",
      icon: <Info className="h-6 w-6 text-yellow-600" />,
      steps: [
        "Encourage them to cough if they can breathe or speak.",
        "If they cannot breathe, give 5 sharp back blows between shoulder blades.",
        "Perform 5 abdominal thrusts (Heimlich maneuver) just above the navel.",
        "Repeat 5 & 5 until the object is forced out or help arrives.",
        "If they become unconscious, start CPR."
      ]
    },
    burns: {
      title: "Burns / Thermal Injury",
      icon: <Thermometer className="h-6 w-6 text-orange-600" />,
      steps: [
        "Stop the burning process: remove from heat or douse flames.",
        "Run cool (not cold) tap water over the burn for 10-20 minutes.",
        "Do not use ice, butter, or ointments as they can trap heat.",
        "Remove jewelry or tight clothing before swelling occurs.",
        "Cover the burn loosely with a clean, non-stick dressing."
      ]
    },
    other: {
      title: "General Emergency Guidance",
      icon: <Info className="h-6 w-6 text-slate-500" />,
      steps: [
        "Ensure the scene is safe for you and the victim.",
        "Stay calm and speak in a reassuring voice.",
        "Gather any relevant medical history or medication containers.",
        "Clear a path for the ambulance and turn on outside lights.",
        "Stay with the person until the medical team arrives."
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
            <ShieldAlert className="text-red-600" /> Medical Instructions
          </h1>
          <p className="text-sm text-muted-foreground uppercase font-black">Professional teams are dispatched</p>
        </div>
      </header>

      <div className="space-y-6">
        <div className="p-4 bg-red-600 text-white rounded-xl shadow-lg flex items-center gap-4 animate-pulse">
          <Zap className="h-8 w-8" />
          <div className="flex-1">
            <p className="font-bold text-lg leading-tight uppercase">Emergency Active</p>
            <p className="text-xs text-white/80 uppercase font-black">Follow the steps below immediately</p>
          </div>
        </div>

        <Card className="border-l-4 border-l-primary overflow-hidden shadow-xl">
          <CardHeader className="flex flex-row items-center gap-3 bg-muted/30">
            {guide.icon}
            <CardTitle className="text-lg font-headline uppercase tracking-tight">{guide.title}</CardTitle>
          </CardHeader>
          <CardContent className="pt-4">
            <ul className="space-y-4">
              {guide.steps.map((step, sIdx) => (
                <li key={sIdx} className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-black text-sm">
                    {sIdx + 1}
                  </span>
                  <p className="text-sm font-medium pt-1.5">{step}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <h2 className="text-lg font-headline uppercase tracking-wider font-black mt-6">First Aid Guidance</h2>
        
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(allGuides).filter(([key]) => key !== type && key !== 'other').slice(0, 4).map(([key, g]) => (
            <Link key={key} href={`/patient/guidance?type=${key}`}>
              <Button variant="outline" className="w-full h-auto py-3 px-4 flex flex-col items-center gap-2 rounded-xl text-[10px] font-black uppercase">
                {g.icon}
                {g.title.split(' ')[0]}
              </Button>
            </Link>
          ))}
        </div>
      </div>

      <footer className="pt-8 text-center">
        <Link href="/patient">
          <Button className="w-full bg-slate-900 h-14 font-black uppercase tracking-widest rounded-2xl shadow-lg transition-all active:scale-95">
            Return to Dashboard
          </Button>
        </Link>
      </footer>
    </div>
  );
}
