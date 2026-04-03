"use client";

import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store";
import { 
  LayoutDashboard, 
  Package, 
  LogOut, 
  Sun, 
  Moon,
  ChevronRight
} from "lucide-react";
import { useEffect, useState } from "react";

export function Sidebar({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Protect routes globally (could also be done in middleware, but client-side is fine for mock challenge)
  useEffect(() => {
    if (mounted && !isAuthenticated && pathname !== '/login') {
      router.push('/login');
    }
    
    // RBAC check
    if (mounted && isAuthenticated && pathname === '/dashboard' && user?.role !== 'Manager') {
      router.push('/products');
    }
  }, [isAuthenticated, pathname, mounted, router, user]);

  if (!mounted) return null;
  if (pathname === '/login') return <>{children}</>;
  if (!isAuthenticated) return null;

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['Manager'] },
    { name: 'Products', href: '/products', icon: Package, roles: ['Manager', 'Store Keeper'] },
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-muted/30">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card flex flex-col transition-all">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <div className="font-bold text-xl text-primary flex items-center gap-2">
            <Package className="w-6 h-6" />
            Slooze
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => {
            // ROLE BASED MENU RESTRICTION
            if (!item.roles.includes(user?.role || '')) return null;

            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20' 
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-5 h-5" />
                  {item.name}
                </div>
                {isActive && <ChevronRight className="w-4 h-4 opacity-50" />}
              </Link>
            )
          })}
        </div>

        <div className="p-4 border-t border-border">
          <div className="bg-muted p-3 rounded-lg mb-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
              {user?.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.role}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="flex-1 flex justify-center items-center p-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button 
              onClick={handleLogout}
              className="flex-1 flex justify-center items-center p-2 rounded-md hover:bg-red-500/10 text-red-500 transition-colors"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        {children}
      </main>
    </div>
  );
}
