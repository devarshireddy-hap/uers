
"use client"

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Heart, FileUp, ShieldCheck } from "lucide-react";

export default function VolunteerLogin() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleVerify = () => {
    router.push('/volunteer/dashboard');
  };

  const triggerFileUpload = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.jpg,.png';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        console.log("File selected:", file.name);
      }
    };
    input.click();
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-6">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          <div className="mx-auto p-4 bg-blue-50 text-primary rounded-full w-fit mb-4">
            <Heart className="h-10 w-10 fill-primary" />
          </div>
          <CardTitle className="text-2xl font-headline">Certified Medical Help</CardTitle>
          <CardDescription>
            {step === 1 ? "Sign in to your responder account" : "Certificate Verification Required"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {step === 1 ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="responder@uers.org" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
              </div>
              <Button type="submit" className="w-full bg-primary">Sign In</Button>
            </form>
          ) : (
            <div className="space-y-6">
              <div 
                onClick={triggerFileUpload}
                className="p-4 border-2 border-dashed rounded-xl bg-muted/50 flex flex-col items-center justify-center text-center space-y-2 py-8 cursor-pointer hover:bg-muted/80 transition-colors"
              >
                <FileUp className="h-10 w-10 text-muted-foreground" />
                <p className="text-sm font-medium">Upload Medical Certificate</p>
                <p className="text-xs text-muted-foreground">PDF, JPG or PNG (Max 5MB)</p>
                <Button variant="outline" size="sm" className="mt-2">Choose File</Button>
              </div>
              <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg text-sm">
                <ShieldCheck className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <p className="text-muted-foreground">
                  Credentials will be verified instantly using automated document analysis.
                </p>
              </div>
              <Button onClick={handleVerify} className="w-full bg-primary">Verify & Register</Button>
            </div>
          )}
        </CardContent>
        <CardFooter className="justify-center">
          <p className="text-sm text-muted-foreground">
            {step === 2 ? (
              <span className="text-primary font-bold cursor-pointer" onClick={() => setStep(1)}>Have an account already? LOGIN</span>
            ) : (
              <span>Don't have an account? <span className="text-primary font-bold cursor-pointer" onClick={() => setStep(2)}>REGISTER</span></span>
            )}
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
