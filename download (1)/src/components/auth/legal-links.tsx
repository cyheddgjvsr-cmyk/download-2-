'use client';

import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/context/language-provider';

export default function LegalLinks() {
  const { t } = useLanguage();

  return (
    <>
      <Separator className="my-4" />
      <div className="text-center text-xs text-muted-foreground">
        <div className="flex justify-center gap-4">
          <Link href="/terms-of-service" className="underline hover:text-foreground">
            {t('termsOfService')}
          </Link>
          <Link href="/privacy-policy" className="underline hover:text-foreground">
            {t('privacyPolicy')}
          </Link>
        </div>
      </div>
    </>
  );
}
