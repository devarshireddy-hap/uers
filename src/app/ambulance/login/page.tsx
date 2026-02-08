
"use client"

import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Truck } from "lucide-react";

export default function AmbulanceLogin() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/ambulance/dashboard');
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-6">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mx-auto p-4 bg-blue-50 text-primary rounded-full w-fit mb-4">
            <Truck className="h-10 w-10" />
          </div>
          <CardTitle className="text-2xl font-headline">Ambulance Dispatch</CardTitle>
          <CardDescription>Enter Vehicle ID and Crew Credentials</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="vehicle-id">Vehicle ID</Label>
              <Input id="vehicle-id" placeholder="AMB-NYC-405" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="pin">Crew PIN</Label>
              <Input id="pin" type="password" placeholder="****" required />
            </div>
            <Button type="submit" className="w-full bg-primary">Log In to Dispatch</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
