'use client';
import Header from '@/components/Header';
import SettingsForm from '@/components/settings/settings-form';
import { useLanguage } from '@/context/language-provider';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';

export default function SettingsPage() {
  const { t } = useLanguage();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen w-full flex-col">
        <Header />
        <main className="flex flex-1 justify-center p-4 sm:p-6 lg:p-8">
          <div className="w-full max-w-2xl space-y-6">
            <Skeleton className="h-10 w-48" />
            <Skeleton className="h-72 w-full" />
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-2xl space-y-6">
          <h1 className="font-headline text-3xl font-bold">{t('settings')}</h1>
          <SettingsForm />
        </div>
      </main>
    </div>
  );
}
