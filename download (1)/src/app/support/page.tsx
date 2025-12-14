'use client';
import Header from '@/components/Header';
import { useLanguage } from '@/context/language-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LifeBuoy } from 'lucide-react';

export default function SupportPage() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-2xl space-y-6">
          <h1 className="font-headline text-3xl font-bold">{t('support')}</h1>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <LifeBuoy className="h-8 w-8 text-primary" />
              <CardTitle>{t('support')}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                {/* This is a placeholder. You can replace this with a contact form, FAQ, or other support information. */}
                For any questions or issues, please reach out to our support team. We are here to help! (This page is a placeholder).
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
