"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, LayoutDashboard, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardNotFound() {
  const router = useRouter();

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto w-full">
      <div className="bg-card border border-border rounded-lg p-8 sm:p-12 flex flex-col items-center justify-center text-center min-h-[60vh]">
        <div className="h-14 w-14 rounded-full bg-zinc-100 flex items-center justify-center mb-5">
          <SearchX className="h-7 w-7 text-zinc-500" />
        </div>
        <p className="text-sm font-medium text-muted-foreground mb-1">
          Error 404
        </p>
        <h1 className="text-2xl font-semibold tracking-tight mb-2">
          We can&apos;t find that page
        </h1>
        <p className="text-sm text-muted-foreground max-w-md mb-6">
          The page you&apos;re trying to reach is unavailable. It may have been
          moved or removed.
        </p>
        <div className="flex flex-col sm:flex-row gap-2">
          <Link href="/dashboard">
            <Button className="w-full sm:w-auto">
              <LayoutDashboard className="h-4 w-4" />
              Back to dashboard
            </Button>
          </Link>
          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => router.back()}
          >
            <ArrowLeft className="h-4 w-4" />
            Go back
          </Button>
        </div>
      </div>
    </div>
  );
}
