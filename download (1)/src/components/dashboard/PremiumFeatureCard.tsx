'use client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock, ShoppingCart } from 'lucide-react';
import { useLanguage } from '@/context/language-provider';

type PremiumFeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
  price: number;
};

export default function PremiumFeatureCard({ icon, title, description, price }: PremiumFeatureCardProps) {
    const { t } = useLanguage();
  return (
    <Card className="group relative flex flex-col overflow-hidden border-primary/20 bg-card transition-all hover:border-primary/50">
        <div className="absolute right-4 top-4 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {t('premium')}
        </div>
      <CardHeader className="flex flex-row items-start gap-4 space-y-0 pt-8">
        <div className="rounded-lg bg-primary/10 p-3 text-primary">
            {icon}
        </div>
        <CardTitle className="font-headline text-lg font-bold leading-tight">{title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-grow flex-col">
        <p className="flex-grow text-sm text-muted-foreground">{description}</p>
        <Button disabled variant="outline" className="mt-4 w-full gap-2 border-dashed border-primary/50 text-primary hover:text-primary">
            <ShoppingCart className="h-4 w-4" />
            <span>{t('buyFor', { price })}</span>
        </Button>
      </CardContent>
    </Card>
  );
}
