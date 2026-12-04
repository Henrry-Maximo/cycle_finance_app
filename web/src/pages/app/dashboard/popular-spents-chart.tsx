import {
  ChartPieIcon,
  FolderSimpleDashedIcon,
  TrendUpIcon,
} from '@phosphor-icons/react';
import { Pie, PieChart, ResponsiveContainer, Sector } from 'recharts';
import colors from 'tailwindcss/colors';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useQuery } from '@tanstack/react-query';
import { getPopularCategories } from '@/api/popular-categories-chart';
import { Skeleton } from '@/components/ui/skeleton';

const COLORS = [
  colors.emerald['500'],
  colors.rose['500'],
  colors.yellow['500'],
  colors.blue['500'],
  colors.purple['500'],
  colors.orange['500'],
  colors.pink['500'],
  colors.teal['500'],
  colors.cyan['500'],
  colors.indigo['500'],
  colors.red['500'],
  colors.green['500'],
  colors.amber['500'],
  colors.violet['500'],
  colors.sky['500'],
];

export function PopularSpentsChart() {
  const { data: popularCategories, isLoading } = useQuery({
    queryKey: ['user-expenses', 'popular-categories', 'user-categories'],
    queryFn: getPopularCategories,
  });

  const chartData = popularCategories
    ?.filter((item) => item.count > 0)
    .map((item, index) => ({
      ...item,
      fill: COLORS[index % COLORS.length],
    }));

  const hasExpenses = popularCategories?.some((item) => item.count > 0);

  return (
    <Card className="md:col-span-3">
      <CardHeader className="pb-8">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium md:text-base">
            Categorias populares
          </CardTitle>
          <TrendUpIcon className="text-muted-foreground h-4 w-4" />
        </div>
      </CardHeader>

      <CardContent>
        {isLoading ? (
          <div className="flex h-60 w-full items-center justify-center text-center">
            <Skeleton className="h-52 w-52 rounded-full" />
          </div>
        ) : popularCategories && popularCategories.length > 0 ? (
          hasExpenses ? (
            <ResponsiveContainer
              width="100%"
              height={260}
              className="[&_.recharts-surface]:overflow-visible"
            >
              <PieChart
                style={{ fontSize: 12 }}
                margin={{ top: 16, right: 48, bottom: 16, left: 48 }}
              >
                <Pie
                  data={chartData}
                  dataKey="count"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  stroke="var(--color-background)"
                  shape={(props) => (
                    <Sector
                      {...props}
                      className="cursor-pointer transition-opacity outline-none hover:opacity-80"
                    />
                  )}
                  labelLine={false}
                  label={({
                    cx,
                    cy,
                    midAngle,
                    innerRadius,
                    outerRadius,
                    value,
                    index,
                  }) => {
                    const RADIAN = Math.PI / 180;

                    // encosta um pouco mais o rótulo no anel (8px)
                    const radius =
                      12 + innerRadius + (outerRadius - innerRadius);
                    const x = cx + radius * Math.cos(-midAngle! * RADIAN);
                    const y = cy + radius * Math.sin(-midAngle! * RADIAN);

                    return (
                      <text
                        x={x}
                        y={y}
                        className="fill-muted-foreground text-[12px] md:text-[10px] lg:text-[14px]"
                        textAnchor={x > cx ? 'start' : 'end'}
                        dominantBaseline="central"
                      >
                        {popularCategories[index].name.length > 12
                          ? popularCategories[index].name
                              .trim()
                              .substring(0, 12)
                              .concat('...')
                          : popularCategories[index].name}{' '}
                        ({value}){/* {labelText} ({value}) */}
                      </text>
                    );
                  }}
                  cursor="pointer"
                  outerRadius={74} // termina
                  innerRadius={52} // começa
                  strokeWidth={5}
                  // fill={colors.emerald['500']}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-60 w-full flex-col items-center justify-center gap-2">
              <ChartPieIcon className="text-muted-foreground h-14 w-14" />
              <span className="text-muted-foreground text-sm">
                Nenhuma despesa cadastrada!
              </span>
            </div>
          )
        ) : (
          <div className="flex h-60 w-full flex-col items-center justify-center gap-2">
            <FolderSimpleDashedIcon className="text-muted-foreground h-14 w-14" />
            <span className="text-muted-foreground text-sm">
              Nenhuma categoria cadastrada!
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
