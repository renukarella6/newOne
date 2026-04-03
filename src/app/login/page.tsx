"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/store';
import { Lock, User as UserIcon } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const login = useAuthStore(state => state.login);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Mock Authentication Logic
    // Manager Check
    if (email === 'manager@slooze.com' && password === 'password') {
      login({ id: '1', name: 'Alice Manager', email, role: 'Manager' });
      router.push('/dashboard');
      return;
    }
    
    // Store Keeper Check
    if (email === 'keeper@slooze.com' && password === 'password') {
      login({ id: '2', name: 'Bob Keeper', email, role: 'Store Keeper' });
      router.push('/products');
      return;
    }

    setError('Invalid email or password. Use manager@slooze.com or keeper@slooze.com with "password".');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-muted p-4 relative overflow-hidden">
      {/* Decorative blurred background shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/30 rounded-full blur-[120px]" />

      <div className="glass-panel w-full max-w-md p-8 relative z-10 transition-all">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-primary/20">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Slooze Commodities</h1>
          <p className="text-muted-foreground text-sm">Sign in to manage your inventory</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Email Address</label>
            <div className="relative">
              <UserIcon className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <input 
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="email"
                className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all dark:bg-slate-800"
                placeholder="manager@slooze.com"
                required
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
              <input 
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                autoComplete="current-password"
                className="w-full bg-background border border-border rounded-lg pl-10 pr-4 py-2.5 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all dark:bg-slate-800"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button 
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2.5 rounded-lg transition-colors shadow-lg shadow-primary/25"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 text-xs text-muted-foreground bg-muted p-4 rounded-lg flex flex-col gap-2">
          <p className="font-semibold text-foreground">Demo Credentials:</p>
          <div className="flex justify-between">
            <span>Manager:</span> <code className="bg-background px-1 rounded">manager@slooze.com / password</code>
          </div>
          <div className="flex justify-between">
            <span>Store Keeper:</span> <code className="bg-background px-1 rounded">keeper@slooze.com / password</code>
          </div>
        </div>
      </div>
    </div>
  );
}
