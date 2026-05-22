import React from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container flex h-16 items-center justify-between">
          <div className="font-bold text-xl text-primary">ExamPortal</div>
          <div className="flex gap-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Log in</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Register</Link>
            </Button>
          </div>
        </div>
      </header>
      
      <main className="container py-20 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight mb-6">
          The ultimate platform for serious exam aspirants
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          Prepare for SSC, Banking, RRB, and UPSC exams with our professional, high-fidelity mock testing environment.
        </p>
        <Button size="lg" className="text-lg px-8" asChild>
          <Link href="/register">Start Preparing Now</Link>
        </Button>
      </main>
    </div>
  );
}
