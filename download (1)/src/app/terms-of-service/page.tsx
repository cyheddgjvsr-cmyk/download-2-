
'use client';
import Header from '@/components/Header';
import { useLanguage } from '@/context/language-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';

export default function TermsOfServicePage() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-2xl space-y-6">
          <h1 className="font-headline text-3xl font-bold">{t('termsOfService')}</h1>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <FileText className="h-8 w-8 text-primary" />
              <CardTitle>{t('termsOfService')}</CardTitle>
            </CardHeader>
            <CardContent className="prose dark:prose-invert">
              <p>
                This is a placeholder for your Terms of Service. You should replace this with your own terms.
              </p>
              <h2>1. Terms</h2>
              <p>
                By accessing this application, you are agreeing to be bound by these terms of service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site. The materials contained in this application are protected by applicable copyright and trademark law.
              </p>
              <h2>2. Use License</h2>
              <p>
                Permission is granted to temporarily download one copy of the materials (information or software) on this application for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not: modify or copy the materials; use the materials for any commercial purpose, or for any public display (commercial or non-commercial); attempt to decompile or reverse engineer any software contained on this application; remove any copyright or other proprietary notations from the materials; or transfer the materials to another person or "mirror" the materials on any other server.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

    