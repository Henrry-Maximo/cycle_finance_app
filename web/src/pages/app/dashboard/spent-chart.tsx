import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import colors from 'tailwindcss/colors';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useQuery } from '@tanstack/react-query';
import { getDailyRevenueInPeriod } from '@/api/get-daily-revenue-in-period';
import { Label } from '@/components/ui/label';
import { DateRangePicker } from '@/components/ui/date-range-picker';
import { useMemo, useState } from 'react';
import type { DateRange } from 'react-day-picker';
import { subDays } from 'date-fns';
import { ChartLineIcon } from '@phosphor-icons/react';
import { Skeleton } from '@/components/ui/skeleton';

export function SpentChart() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>({
    from: subDays(new Date(), 7), // subtraindo 7 dias
    to: new Date(),
  });

  const { data: dailyRevenueInPeriod, isLoading } = useQuery({
    queryKey: ['metrics', 'daily-revenue-in-period', dateRange],
    queryFn: () =>
      getDailyRevenueInPeriod({
        from: dateRange?.from,
        to: dateRange?.to,
      }),
  });

  const chartDate = useMemo(() => {
    return dailyRevenueInPeriod?.map((chartItem) => {
      return {
        date: chartItem.date,
        value: chartItem.value,
      };
    });
  }, [dailyRevenueInPeriod]);

  const isMobile = window.innerWidth < 768;

  return (
    <Card className="md:col-span-6">
      <CardHeader className="flex flex-col justify-between gap-4 pb-8 md:flex-row md:items-center md:gap-0">
        <div className="flex-1 space-y-1 md:w-full">
          <CardTitle className="text-sm font-medium md:text-base">
            Gasto no período
          </CardTitle>
          <CardDescription>Gasto diário no período</CardDescription>
        </div>

        <div className="flex w-full flex-col items-center gap-3 md:w-auto md:flex-row">
          {!isMobile && <Label>Período:</Label>}
          <DateRangePicker
            disabled={isLoading}
            date={dateRange}
            onDateChange={setDateRange}
          />
        </div>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="h-60 w-full">
            <Skeleton className="w-ful h-full" />
          </div>
        ) : chartDate && chartDate.length > 0 ? (
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={chartDate} style={{ fontSize: 12 }}>
              <XAxis dataKey="date" tickLine={false} axisLine={false} dy={16} />

              <YAxis
                stroke="#888888"
                axisLine={false}
                tickLine={false}
                width={80}
                tickFormatter={(value: number) =>
                  value.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                  })
                }
              />

              <CartesianGrid vertical={false} className="stroke-muted" />
              <Tooltip
                // labelStyle={{
                //   color: '#000000',
                //   fontWeight: 'bold',
                // }}
                labelClassName="text-zinc-950 font-semibold"
              />

              <Line
                type="linear"
                strokeWidth={2}
                dataKey="value"
                name="R$"
                stroke={colors.blue['500']}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex h-60 w-full flex-col items-center justify-center gap-2 pb-12">
            <ChartLineIcon className="text-muted-foreground h-14 w-14" />
            <span className="text-muted-foreground text-sm">
              Nenhuma despesa cadastrada!
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
