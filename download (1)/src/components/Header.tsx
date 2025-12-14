'use client';
import { Footprints, Bell, Languages, LogOut, User as UserIcon, Settings, Star, LifeBuoy } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup,
} from '@/components/ui/dropdown-menu';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useLanguage } from '@/context/language-provider';
import { useUser, useAuth } from '@/firebase';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';

export default function Header() {
  const { setLanguage, t } = useLanguage();
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [notificationPermission, setNotificationPermission] = useState('default');

  useEffect(() => {
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
    }
  }, []);

  const handleLogout = () => {
    if (auth) {
      auth.signOut();
      router.push('/login');
    }
  };

  const handleNotificationClick = async () => {
    if (!('Notification' in window)) {
      toast({
        variant: 'destructive',
        title: t('notificationsNotSupported'),
      });
      return;
    }

    if (notificationPermission === 'granted') {
      toast({
        title: t('notificationsEnabled'),
      });
      return;
    }

    if (notificationPermission === 'denied') {
      toast({
        variant: 'destructive',
        title: t('notificationsBlocked'),
      });
      return;
    }

    const permission = await Notification.requestPermission();
    setNotificationPermission(permission);

    if (permission === 'granted') {
      toast({
        title: t('notificationsEnabled'),
      });
    } else {
      toast({
        variant: 'destructive',
        title: t('notificationsBlocked'),
      });
    }
  };
  
  const getNotificationTooltip = () => {
    switch (notificationPermission) {
      case 'granted':
        return t('notificationsEnabled');
      case 'denied':
        return t('notificationsBlocked');
      default:
        return t('toggleNotifications');
    }
  }

  return (
    <TooltipProvider>
      <header className="sticky top-0 z-40 flex h-16 shrink-0 items-center gap-4 border-b bg-card px-4 backdrop-blur-sm sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <Footprints className="h-6 w-6 text-primary" />
          <h1 className="font-headline text-xl font-bold tracking-tight text-foreground">
            {t('title')}
          </h1>
        </Link>
        <div className="ml-auto flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger asChild>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Languages className="h-5 w-5" />
                    <span className="sr-only">{t('changeLanguage')}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>{t('language')}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={() => setLanguage('en')}>English</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLanguage('ru')}>Русский</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLanguage('kk')}>Қазақша</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLanguage('uk')}>Українська</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLanguage('fr')}>Français</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLanguage('de')}>Deutsch</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLanguage('hi')}>हिन्दी</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLanguage('es')}>Español</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLanguage('zh')}>简体中文</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLanguage('it')}>Italiano</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLanguage('uz')}>O'zbekcha</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLanguage('hu')}>Magyar</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLanguage('sv')}>Svenska</DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => setLanguage('pl')}>Polski</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </TooltipTrigger>
            <TooltipContent>
              <p>{t('changeLanguage')}</p>
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full" onClick={handleNotificationClick}>
                <Bell className={`h-5 w-5 ${notificationPermission === 'denied' ? 'text-destructive' : ''}`} />
                <span className="sr-only">{getNotificationTooltip()}</span>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{getNotificationTooltip()}</p>
            </TooltipContent>
          </Tooltip>

          {isUserLoading ? (
             <div className="h-9 w-9 rounded-full bg-muted animate-pulse" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9 border">
                    <AvatarImage src={user.photoURL || "https://picsum.photos/seed/1/100/100"} data-ai-hint="avatar person" alt="User avatar" />
                    <AvatarFallback>{user.isAnonymous ? 'A' : (user.email?.[0]?.toUpperCase() || 'U')}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.isAnonymous ? t('anonymousUser') : (user.displayName || user.email)}</p>
                    {!user.isAnonymous && <p className="text-xs leading-none text-muted-foreground">{user.email}</p>}
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <Link href="/profile">
                    <DropdownMenuItem>
                      <UserIcon className="mr-2 h-4 w-4" />
                      <span>{t('profile')}</span>
                    </DropdownMenuItem>
                  </Link>
                  <Link href="/settings">
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      <span>{t('settings')}</span>
                    </DropdownMenuItem>
                  </Link>
                  <Link href="/premium">
                    <DropdownMenuItem>
                      <Star className="mr-2 h-4 w-4" />
                      <span>{t('premium')}</span>
                    </DropdownMenuItem>
                  </Link>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                 <Link href="/support">
                    <DropdownMenuItem>
                      <LifeBuoy className="mr-2 h-4 w-4" />
                      <span>{t('support')}</span>
                    </DropdownMenuItem>
                  </Link>
                <DropdownMenuSeparator />
                 <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>{t('logout')}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild size="sm" className="ml-2">
              <Link href="/login">{t('login')}</Link>
            </Button>
          )}
        </div>
      </header>
    </TooltipProvider>
  );
}
