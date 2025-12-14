'use client';
import Header from '@/components/Header';
import PremiumFeatureCard from '@/components/dashboard/PremiumFeatureCard';
import { useLanguage } from '@/context/language-provider';
import { Bot, BarChart3, Dumbbell } from 'lucide-react';

export default function PremiumPage() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col items-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-4xl space-y-6">
          <h1 className="text-center font-headline text-3xl font-bold">{t('premiumPageTitle')}</h1>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <PremiumFeatureCard
                icon={<Bot className="h-8 w-8" />}
                title={t('premiumCoachTitle')}
                description={t('premiumCoachDescription')}
                price={1}
              />
              <PremiumFeatureCard
                icon={<BarChart3 className="h-8 w-8" />}
                title={t('premiumAnalyticsTitle')}
                description={t('premiumAnalyticsDescription')}
                price={5}
              />
              <PremiumFeatureCard
                icon={<Dumbbell className="h-8 w-8" />}
                title={t('premiumWorkoutsTitle')}
                description={t('premiumWorkoutsDescription')}
                price={2}
              />
          </div>
        </div>
      </main>
    </div>
  );
}
