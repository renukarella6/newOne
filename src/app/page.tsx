import { redirect } from 'next/navigation';

export default function Home() {
  // Directly redirect to dashboard, the AuthGuard will bounce to /login if not authenticated
  redirect('/dashboard');
}
