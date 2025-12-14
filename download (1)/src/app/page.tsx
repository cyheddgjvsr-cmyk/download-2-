'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Dashboard from '@/components/dashboard/Dashboard';
import { useLanguage } from '@/context/language-provider';
import { useUser, useAuth } from '@/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { signInAnonymously } from 'firebase/auth';

export default function Home() {
  const { t } = useLanguage();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();

  useEffect(() => {
    // If auth is ready and there's no user, sign in anonymously.
    if (auth && !isUserLoading && !user) {
      initiateAnonymousSignIn(auth);
    }
  }, [user, isUserLoading, auth]);

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen w-full flex-col">
        <Header />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <Skeleton className="h-[158px] w-full" />
              <Skeleton className="h-[158px] w-full" />
              <Skeleton className="h-[158px] w-full" />
              <Skeleton className="h-[188px] w-full" />
            </div>
            <Skeleton className="h-[400px] w-full" />
             <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <Skeleton className="h-[220px] w-full" />
                <Skeleton className="h-[220px] w-full" />
                <Skeleton className="h-[220px] w-full" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <Dashboard />
      </main>
    </div>
  );
}
