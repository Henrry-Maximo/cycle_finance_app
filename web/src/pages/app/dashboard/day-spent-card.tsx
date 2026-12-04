import { CurrencyDollarIcon } from '@phosphor-icons/react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DaySpentCardProps {
  amount: number;
}

export function DaySpentCard({ amount }: DaySpentCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-semibold md:text-base">
          Gasto total (dia)
        </CardTitle>
        <CurrencyDollarIcon className="text-muted-foreground h-4 w-4" />
      </CardHeader>

      <CardContent className="space-y-1">
        <span className="text-lg font-bold tracking-tight md:text-2xl">
          {amount.toLocaleString('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          })}
        </span>
        <p className="text-muted-foreground text-xs">
          <span className="text-emerald-500 dark:text-emerald-400">-0%</span> em
          relação a ontem
        </p>
      </CardContent>
    </Card>
  );
}
