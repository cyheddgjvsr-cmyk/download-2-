'use client';

import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { doc } from 'firebase/firestore';
import { User, Weight, Footprints, Palette, Clock, Image as ImageIcon } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/language-provider';
import { useUser, useFirestore, useDoc, setDocumentNonBlocking } from '@/firebase';
import { Skeleton } from '../ui/skeleton';
import { Separator } from '../ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

const settingsSchema = z.object({
  userName: z.string().min(2, 'Username must be at least 2 characters.'),
  weightKg: z.coerce.number().positive('Weight must be a positive number.'),
  strideLengthCm: z.coerce.number().positive('Stride length must be a positive number.'),
});

type UserProfile = z.infer<typeof settingsSchema>;

export default function SettingsForm() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const { theme, setTheme } = useTheme()

  const userProfileRef = useMemo(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userProfileRef);

  const form = useForm<UserProfile>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      userName: '',
      weightKg: 70,
      strideLengthCm: 75,
    },
  });

  useEffect(() => {
    if (userProfile) {
      form.reset({
        userName: userProfile.userName || user?.displayName || '',
        weightKg: userProfile.weightKg || 70,
        strideLengthCm: userProfile.strideLengthCm || 75,
      });
    } else if (user) {
        form.reset({
            userName: user?.displayName || user?.email?.split('@')[0] || 'User',
            weightKg: 70,
            strideLengthCm: 75,
        });
    }
  }, [userProfile, user, form]);

  const onSubmit = async (values: UserProfile) => {
    if (!user || !firestore) return;

    const profileData = {
        id: user.uid,
        email: user.email,
        ...values,
    };
    
    setDocumentNonBlocking(doc(firestore, 'users', user.uid), profileData, { merge: true });

    toast({
      title: t('profileUpdated'),
      description: t('profileUpdateSuccess'),
    });
  };
  
  if (isProfileLoading || isUserLoading) {
      return (
          <Card>
              <CardHeader>
                  <Skeleton className="h-7 w-40" />
                  <Skeleton className="h-4 w-64" />
              </CardHeader>
              <CardContent className="space-y-8">
                  <div className="space-y-4">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                  <Separator />
                  <div className="space-y-4">
                     <Skeleton className="h-6 w-48" />
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-20" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-24" />
                            <Skeleton className="h-10 w-full" />
                        </div>
                    </div>
                  </div>
                  <Skeleton className="h-10 w-32" />
              </CardContent>
          </Card>
      )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>{t('userProfile')}</CardTitle>
            <CardDescription>{t('updateProfile')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <FormField
              control={form.control}
              name="userName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t('userName')}</FormLabel>
                    <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <FormControl>
                            <Input placeholder="Your Name" {...field} className="pl-10" />
                        </FormControl>
                    </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div>
                <h3 className="mb-4 text-lg font-medium">Physical Metrics</h3>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <FormField
                    control={form.control}
                    name="weightKg"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t('weight')}</FormLabel>
                        <div className="relative">
                            <Weight className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <FormControl>
                                <Input type="number" placeholder="70" {...field} className="pl-10" />
                            </FormControl>
                        </div>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="strideLengthCm"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>{t('stride')}</FormLabel>
                        <div className="relative">
                            <Footprints className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                             <FormControl>
                                <Input type="number" placeholder="75" {...field} className="pl-10" />
                            </FormControl>
                        </div>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                </div>
            </div>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>{t('appearance')}</CardTitle>
                <CardDescription>{t('themeDescription')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <FormField
                  name="theme"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>{t('theme')}</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={setTheme}
                          defaultValue={theme}
                          className="flex flex-col space-y-1"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="light" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {t('themeLight')}
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="dark" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {t('themeDark')}
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="gray" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {t('themeGray')}
                            </FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="system" />
                            </FormControl>
                            <FormLabel className="font-normal">
                              {t('themeSystem')}
                            </FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <div>
                    <h3 className="mb-4 text-lg font-medium">{t('wallpaper')}</h3>
                    <div className="relative">
                        <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Button variant="outline" className="w-full pl-10" disabled>Select Wallpaper (coming soon)</Button>
                    </div>
                </div>
            </CardContent>
        </Card>
        
        <Card>
             <CardHeader>
                <CardTitle>{t('time')}</CardTitle>
            </CardHeader>
            <CardContent>
                <FormField
                    name="timezone"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>{t('timezone')}</FormLabel>
                         <div className="relative">
                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Select disabled>
                                <FormControl>
                                    <SelectTrigger className="pl-10">
                                        <SelectValue placeholder="Select a timezone (coming soon)" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="est">EST</SelectItem>
                                    <SelectItem value="pst">PST</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
            </CardContent>
        </Card>


        <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? t('submitting') : t('saveChanges')}
        </Button>
      </form>
    </Form>
  );
}
