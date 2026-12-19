import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';

import { getMetricsUser } from '@/api/get-metrics-user';
import { getProfileUser } from '@/api/get-profile-user';
import { Skeleton } from '@/components/ui/skeleton';

import { DayExpensesAmountCard } from './day-expenses-amount-card';
import { DaySpentCard } from './day-spent-card';
import { MetricCardSkeleton } from './metrics-card-skeleton';
import { MonthExpensesAmountCard } from './month-expenses-amount-card';
import { MonthSpentCard } from './month-spent-card';
import { PopularSpentsChart } from './popular-spents-chart';
import { SpentChart } from './spent-chart';
import { useEffect, useState } from 'react';

import * as datefns from 'date-fns';
import { ptBR } from 'date-fns/locale';

export function Dashboard() {
  const [date, setDate] = useState(new Date());

  const greeting = () => {
    const hour = new Date().getHours();

    if (hour < 5) return 'Boa madrugada';
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  useEffect(() => {
    let timer = setInterval(() => setDate(new Date()), 1000); // 1s em 1s

    return function cleanup() {
      clearInterval(timer);
    };
  }, []);

  const { data: metrics, isLoading } = useQuery({
    queryKey: ['metrics', 'user-expenses'],
    queryFn: getMetricsUser,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });

  const { data: profile, isLoading: isLoadingProfile } = useQuery({
    queryKey: ['profile'],
    queryFn: getProfileUser,
    staleTime: Infinity,
  });

  return (
    <>
      <Helmet title="Dashboard" />

      <div className="flex flex-col gap-4">
        <div>
          {isLoadingProfile ? (
            <div className="space-y-1.5">
              <Skeleton className="h-8 md:w-md" />
              <Skeleton className="h-4 w-64" />
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                {greeting()},{' '}
                <span className="text-primary">
                  {profile?.name
                    .split('-')
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ')}
                  !
                </span>
              </h1>
              <div className="mt-2 flex justify-between md:mt-0">
                <p className="text-muted-foreground text-xs md:text-sm">
                  Dashboard: resumo das suas finanças.
                </p>
                <span className="text-muted-foreground text-right text-xs">
                  {datefns.format(date, 'dd/MM/yyyy HH:MM:ss', {
                    locale: ptBR,
                  })}
                </span>
              </div>
            </>
          )}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            <MetricCardSkeleton />
            <MetricCardSkeleton />
            <MetricCardSkeleton />
            <MetricCardSkeleton />
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            <DayExpensesAmountCard amount={metrics?.count_expenses_day ?? 0} />
            <DaySpentCard amount={metrics?.total_expenses_day ?? 0} />
            <MonthExpensesAmountCard
              amount={metrics?.count_expenses_month ?? 0}
            />
            <MonthSpentCard amount={metrics?.total_expenses_month ?? 0} />
          </div>
        )}

        <div className="flex flex-col gap-4 md:grid md:grid-cols-9">
          <SpentChart />
          <PopularSpentsChart />
        </div>
      </div>
    </>
  );
}
