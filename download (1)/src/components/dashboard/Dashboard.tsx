'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Footprints, Milestone, Flame, Map } from 'lucide-react';
import StatCard from './StatCard';
import { useLanguage } from '@/context/language-provider';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { DailyActivity } from '@/lib/types';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Skeleton } from '../ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export default function Dashboard() {
  const [steps, setSteps] = useState(0);
  const { t } = useLanguage();
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  
  const dailyActivitiesQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
        collection(firestore, `users/${user.uid}/dailyActivities`), 
        orderBy('date', 'desc'),
        limit(30) // Fetch last 30 days for monthly view
    );
  }, [user, firestore]);

  const { data: activities, isLoading: isActivitiesLoading } = useCollection<DailyActivity>(dailyActivitiesQuery);

  const todayActivity = useMemo(() => {
    if (!activities) return null;
    const todayStr = new Date().toISOString().split('T')[0];
    return activities.find(a => a.date.startsWith(todayStr));
  }, [activities]);


  useEffect(() => {
    // This will set the steps from the latest activity entry
    const initialSteps = todayActivity?.steps || 0;
    setSteps(initialSteps);

    // Simulate real-time step counting, adding to the fetched initial steps
    const interval = setInterval(() => {
      setSteps((prevSteps) => {
        // Stop counting at a high number to prevent infinite counting
        if (prevSteps < 15000) {
          return prevSteps + Math.floor(Math.random() * 5) + 1;
        }
        return prevSteps;
      });
    }, 5000); // Slower updates

    return () => clearInterval(interval);
  }, [todayActivity]);

  const distance = (steps * 0.762) / 1000; // in km
  const calories = steps * 0.04;

  if (isActivitiesLoading) {
      return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Skeleton className="h-[158px] w-full" />
              <Skeleton className="h-[158px] w-full" />
              <Skeleton className="h-[158px] w-full" />
            </div>
          </div>
      )
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          icon={<Footprints />}
          title={t('steps')}
          value={steps.toLocaleString()}
          unit=""
          description={t('todaysTotalSteps')}
        />
        <StatCard
          icon={<Milestone />}
          title={t('distance')}
          value={distance.toFixed(2)}
          unit="km"
          description={t('distanceWalkedToday')}
        />
        <StatCard
          icon={<Flame />}
          title={t('caloriesBurned')}
          value={calories.toFixed(0)}
          unit="kcal"
          description={t('estimatedCaloriesBurned')}
        />
      </div>
      <Card>
        <CardHeader className="flex flex-row items-center gap-4">
            <Map className="h-6 w-6 text-primary" />
            <CardTitle>Activity Map</CardTitle>
        </CardHeader>
        <CardContent>
            <div className="flex h-64 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <p>Map will be displayed here.</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
