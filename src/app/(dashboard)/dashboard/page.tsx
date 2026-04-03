"use client";

import { useQuery, gql } from "@apollo/client";
import { useAuthStore } from "@/lib/store";
import { Package, AlertCircle, DollarSign } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const GET_DASHBOARD_STATS = gql`
  query GetDashboardStats {
    getDashboardStats {
      totalProducts
      lowStock
      totalValue
    }
  }
`;

export default function DashboardPage() {
  const { data, loading, error } = useQuery(GET_DASHBOARD_STATS, {
    // Keep polling or rely on cache, for demo we just fetch
    fetchPolicy: "cache-and-network"
  });
  
  const { user } = useAuthStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Additional fallback protection if the layout guard fails
  if (user?.role !== 'Manager') {
    return (
      <div className="p-8">
        <div className="bg-red-500/10 text-red-500 p-4 rounded-xl border border-red-500/20">
          <h2 className="text-xl font-bold">Access Denied</h2>
          <p>You need Manager privileges to view this page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 pb-20">
      <h1 className="text-3xl font-bold mb-2">Manager Dashboard</h1>
      <p className="text-muted-foreground mb-8">Overview of your commodities and inventory health.</p>

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="glass-panel p-6 animate-pulse h-32 flex flex-col justify-end">
              <div className="w-1/2 h-4 bg-muted-foreground/20 rounded mb-2"></div>
              <div className="w-1/3 h-8 bg-muted-foreground/20 rounded"></div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 text-red-500 p-4 rounded-xl mb-8 border border-red-500/20">
          Error loading dashboard stats: {error.message}
        </div>
      )}

      {data && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Card 1 */}
          <div className="glass-panel p-6 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/10 rounded-full group-hover:scale-150 transition-transform duration-500" />
            <div className="flex items-center gap-4 relative z-10">
              <div className="p-3 bg-blue-500/20 text-blue-500 rounded-lg">
                <Package className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Total Commodities</p>
                <h3 className="text-2xl font-bold">{data.getDashboardStats.totalProducts}</h3>
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-panel p-6 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-500/10 rounded-full group-hover:scale-150 transition-transform duration-500" />
            <div className="flex items-center gap-4 relative z-10">
              <div className="p-3 bg-red-500/20 text-red-500 rounded-lg">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Low Stock Alerts</p>
                <h3 className="text-2xl font-bold">{data.getDashboardStats.lowStock}</h3>
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass-panel p-6 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-500/10 rounded-full group-hover:scale-150 transition-transform duration-500" />
            <div className="flex items-center gap-4 relative z-10">
              <div className="p-3 bg-emerald-500/20 text-emerald-500 rounded-lg">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-medium">Total Inventory Value</p>
                <h3 className="text-2xl font-bold">
                  ${data.getDashboardStats.totalValue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </h3>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Decorative Chart Area */}
      <div className="glass-panel p-6">
        <h3 className="font-semibold mb-4 text-lg">Inventory Trends</h3>
        <div className="h-64 w-full bg-muted/30 rounded-lg border border-border/50 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
          <p className="text-muted-foreground text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4" /> 
            Chart visualization would render here
          </p>
        </div>
      </div>
    </div>
  );
}
