
"use client"

import { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bell, MapPin, User, HeartPulse, Clock, ChevronRight } from "lucide-react";

const mockEmergencies = [
  {
    id: "E123",
    patient: "John Doe",
    location: "2.4 km away (North Avenue)",
    report: "O+ Blood, Age 28, Peanut Allergy",
    timestamp: "2 mins ago",
    status: "urgent"
  },
  {
    id: "E124",
    patient: "Sarah Smith",
    location: "0.8 km away (Central Park)",
    report: "B- Blood, Age 45, Diabetic",
    timestamp: "Just now",
    status: "critical"
  }
];

export default function VolunteerDashboard() {
  const [activeTab, setActiveTab] = useState('inbox');

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartPulse className="text-primary h-6 w-6" />
            <span className="font-bold text-xl font-headline">MediSOS Volunteer</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Bell className="h-6 w-6 text-muted-foreground" />
              <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center border-2 border-white">2</span>
            </div>
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-5 w-5 text-primary" />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto p-6">
        <header className="mb-8">
          <h1 className="text-3xl font-bold font-headline mb-2">Nearby Emergencies</h1>
          <p className="text-muted-foreground">Real-time alerts based on your current location</p>
        </header>

        <div className="grid grid-cols-1 gap-6">
          {mockEmergencies.map((emergency) => (
            <Card key={emergency.id} className="overflow-hidden hover:shadow-lg transition-shadow border-l-4 border-l-red-500">
              <CardContent className="p-0">
                <div className="p-6 flex flex-col md:flex-row gap-6 md:items-center">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Badge variant={emergency.status === 'critical' ? 'destructive' : 'secondary'} className="uppercase">
                          {emergency.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {emergency.timestamp}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-muted-foreground">#{emergency.id}</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-primary shrink-0 mt-1" />
                        <div>
                          <p className="text-sm font-semibold">Location</p>
                          <p className="text-sm text-muted-foreground">{emergency.location}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <HeartPulse className="h-5 w-5 text-primary shrink-0 mt-1" />
                        <div>
                          <p className="text-sm font-semibold">Medical Report Summary</p>
                          <p className="text-sm text-muted-foreground">{emergency.report}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col gap-2 md:w-48">
                    <Button className="w-full bg-primary hover:bg-primary/90">Accept & Navigate</Button>
                    <Button variant="outline" className="w-full">View Full Report</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard title="Total Assists" value="12" icon={<HeartPulse className="h-5 w-5" />} />
          <StatCard title="Lives Impacted" value="8" icon={<User className="h-5 w-5" />} />
          <StatCard title="Status" value="Online" icon={<div className="h-3 w-3 rounded-full bg-green-500" />} />
        </section>
      </main>
    </div>
  );
}

function StatCard({ title, value, icon }: { title: string, value: string, icon: React.ReactNode }) {
  return (
    <Card className="bg-white">
      <CardContent className="p-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-1">{title}</p>
          <p className="text-2xl font-bold">{value}</p>
        </div>
        <div className="p-3 bg-blue-50 rounded-xl text-primary">
          {icon}
        </div>
      </CardContent>
    </Card>
  );
}
