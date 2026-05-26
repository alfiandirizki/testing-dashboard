"use client";

import { useEffect, useState } from "react";
import { Wallet, TrendingUp, Users, ArrowUpRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { User } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

const stats = [
  {
    label: "Total Balance",
    value: "Rp 12.450.000",
    change: "+12.5%",
    icon: Wallet,
  },
  {
    label: "Transactions",
    value: "1,284",
    change: "+8.2%",
    icon: ArrowUpRight,
  },
  {
    label: "Active Customers",
    value: "342",
    change: "+3.1%",
    icon: Users,
  },
  {
    label: "Revenue",
    value: "Rp 4.820.000",
    change: "+18.7%",
    icon: TrendingUp,
  },
];

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const getUser = async () => {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
    };
    getUser();
  }, []);

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto w-full">
      <header className="mb-6 md:mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Welcome back{user?.email ? `, ${user.email.split("@")[0]}` : ""} —
          here&apos;s an overview of your top-up activity.
        </p>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-card border border-border rounded-lg p-5"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted-foreground">
                  {stat.label}
                </span>
                <div className="h-8 w-8 rounded-md bg-zinc-100 flex items-center justify-center">
                  <Icon className="h-4 w-4 text-zinc-700" />
                </div>
              </div>
              <div className="text-2xl font-semibold tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs text-emerald-600 mt-1 font-medium">
                {stat.change} from last month
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
          <h2 className="font-semibold mb-1">Recent Transactions</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Your latest top-up activity
          </p>
          <div className="space-y-3">
            {[
              { name: "Pulsa Telkomsel", amount: "Rp 50.000", time: "2m ago" },
              { name: "Token PLN", amount: "Rp 100.000", time: "1h ago" },
              { name: "Data XL", amount: "Rp 25.000", time: "3h ago" },
              { name: "E-Wallet OVO", amount: "Rp 200.000", time: "5h ago" },
            ].map((tx, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-3 border-b border-border last:border-0"
              >
                <div>
                  <p className="text-sm font-medium">{tx.name}</p>
                  <p className="text-xs text-muted-foreground">{tx.time}</p>
                </div>
                <p className="text-sm font-semibold">{tx.amount}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6">
          <h2 className="font-semibold mb-1">Account</h2>
          <p className="text-sm text-muted-foreground mb-4">
            Your session info
          </p>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-muted-foreground text-xs mb-1">Email</p>
              <p className="font-medium truncate">{user?.email}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs mb-1">User ID</p>
              <p className="font-mono text-xs truncate">{user?.id}</p>
            </div>
            <div>
              <p className="text-muted-foreground text-xs mb-1">Auth Method</p>
              <p className="font-medium">Supabase JWT</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
