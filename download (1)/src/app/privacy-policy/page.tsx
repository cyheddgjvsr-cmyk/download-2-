
'use client';
import Header from '@/components/Header';
import { useLanguage } from '@/context/language-provider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield } from 'lucide-react';

export default function PrivacyPolicyPage() {
  const { t } = useLanguage();

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-2xl space-y-6">
          <h1 className="font-headline text-3xl font-bold">{t('privacyPolicy')}</h1>
          <Card>
            <CardHeader className="flex flex-row items-center gap-4">
              <Shield className="h-8 w-8 text-primary" />
              <CardTitle>{t('privacyPolicy')}</CardTitle>
            </CardHeader>
            <CardContent className="prose dark:prose-invert">
              <p>
                This is a placeholder for your Privacy Policy. You should replace this with your own policy.
              </p>
              <h2>Information We Collect</h2>
              <p>
                We collect information you provide directly to us, such as when you create or modify your account, request on-demand services, contact customer support, or otherwise communicate with us. This information may include: name, email, phone number, postal address, profile picture, payment method, items requested (for delivery services), delivery notes, and other information you choose to provide.
              </p>
              <h2>Use of Information</h2>
              <p>
                We may use the information we collect about you to:
              </p>
              <ul>
                <li>Provide, maintain, and improve our Services, including, for example, to facilitate payments, send receipts, provide products and services you request (and send related information), develop new features, provide customer support to Users and Drivers, develop safety features, authenticate users, and send product updates and administrative messages;</li>
                <li>Perform internal operations, including, for example, to prevent fraud and abuse of our Services; to troubleshoot software bugs and operational problems; to conduct data analysis, testing, and research; and to monitor and analyze usage and activity trends;</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

    