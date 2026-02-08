
"use client"

import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building2 } from "lucide-react";

export default function HospitalLogin() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/hospital/dashboard');
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-6">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mx-auto p-4 bg-blue-50 text-primary rounded-full w-fit mb-4">
            <Building2 className="h-10 w-10" />
          </div>
          <CardTitle className="text-2xl font-headline">Hospital Portal</CardTitle>
          <CardDescription>Secure login for medical facilities</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="hospital-name">Hospital Name</Label>
              <Input id="hospital-name" placeholder="e.g. City General Hospital" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="branch">Branch</Label>
              <Select required>
                <SelectTrigger>
                  <SelectValue placeholder="Select branch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="central">Central Wing</SelectItem>
                  <SelectItem value="north">North Campus</SelectItem>
                  <SelectItem value="east">East Emergency Hub</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Access Code</Label>
              <Input id="password" type="password" required />
            </div>
            <Button type="submit" className="w-full bg-primary">Login to ER Dashboard</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
