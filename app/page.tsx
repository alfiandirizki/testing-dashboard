"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardSkeleton } from "@/components/dashboard-skeleton";
import { createClient } from "@/lib/supabase/client";

export const dynamic = "force-dynamic";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    const check = async () => {
      try {
        const supabase = createClient();
        const {
          data: { user },
        } = await supabase.auth.getUser();
        router.replace(user ? "/dashboard" : "/login");
      } catch {
        router.replace("/login");
      }
    };
    check();
  }, [router]);

  return <DashboardSkeleton />;
}
