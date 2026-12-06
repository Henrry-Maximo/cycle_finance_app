import { useQuery } from '@tanstack/react-query';
import { Helmet } from 'react-helmet-async';

import { Pagination } from '@/components/app-pagination';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { getExpensesUser } from '../../../api/get-expenses-user';
import { ExpenseTableFilters } from './expense-table-filters';
import { ExpenseTableRow } from './expense-table-row';
import { useSearchParams } from 'react-router-dom';
import z from 'zod';
import { useEffect } from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import { ReceiptIcon } from '@phosphor-icons/react';

export function Expenses() {
  const [searchParams, setSearchParams] = useSearchParams();

  const expenseId = searchParams.get('expenseId') || '';
  const expenseName = searchParams.get('expenseName') || '';
  const category = searchParams.get('category') || '';

  const pageIndex = z.coerce
    .number()
    .transform((page) => page - 1)
    .parse(searchParams.get('page') ?? '1');

  const { data: result, isLoading } = useQuery({
    queryKey: ['user-expenses', pageIndex, expenseId, expenseName, category], // incluir paramêtro pra atualização
    queryFn: () =>
      getExpensesUser({
        pageIndex,
        expenseId,
        expenseName,
        category: category === 'all' ? null : category,
      }),
  });

  // console.log(isLoading);

  function handlePaginate(pageIndex: number) {
    setSearchParams((url) => {
      url.set('page', (pageIndex + 1).toString());

      return url;
    });
  }

  useEffect(() => {
    if (!result) return; // garante que os dados foram carregados

    const url = searchParams.get('page');
    const totalPages = result?.meta.totalPages || 0;
    const pageForNumber = Number(url);

    if (url && (pageForNumber === 0 || pageForNumber > totalPages)) {
      setSearchParams((url) => {
        url.set('page', (1).toString());

        return url;
      });
    }
  }, [result]);

  return (
    <>
      <Helmet title="Despesas" />

      <div className="flex flex-1 flex-col gap-4">
        <h1 className="text-lg font-bold tracking-tight md:text-3xl">
          Despesas
        </h1>
        <div className="flex flex-1 flex-col space-y-2.5">
          <ExpenseTableFilters />

          <div className="flex-1 rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16"></TableHead>

                  <TableHead className="w-10.5">ID</TableHead>
                  <TableHead>Título</TableHead>
                  <TableHead className="w-48">Categoria</TableHead>

                  <TableHead className="w-35">Preço</TableHead>
                  {/* <TableHead className="w-4">Cartão</TableHead> */}

                  <TableHead>Fornecedor</TableHead>
                  {/* <TableHead>CNPJ</TableHead> */}

                  {/* <TableHead>Estado/Município</TableHead> */}
                  <TableHead className="w-45">Criado há</TableHead>

                  <TableHead className="w-41"></TableHead>
                  <TableHead className="w-33"></TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {isLoading ? (
                  Array.from({ length: 10 }).map((_, i) => {
                    return (
                      <TableRow key={i}>
                        <TableCell colSpan={9}>
                          <Skeleton className="h-8 w-full" />
                        </TableCell>
                      </TableRow>
                    );
                  })
                ) : result?.expenses && result.expenses.length > 0 ? (
                  result.expenses.map((expense) => {
                    return (
                      <ExpenseTableRow key={expense.id} expense={expense} />
                    );
                  })
                ) : (
                  <TableRow>
                    <TableCell colSpan={9}>
                      <div className="flex h-24 flex-col items-center justify-center gap-2">
                        <ReceiptIcon className="text-muted-foreground h-8 w-8" />
                        <h2 className="text-muted-foreground">
                          Nenhuma despesa cadastrada.
                        </h2>
                      </div>
                    </TableCell>
                  </TableRow>
                )}

                {/* {Array.from({ length: 10 }).map((_, i) => {
                  return <ExpenseTableRow key={i} />;
                })} */}
              </TableBody>
            </Table>
          </div>

          {result && (
            <Pagination
              onPageChange={handlePaginate}
              pageIndex={result.meta.pageIndex}
              totalCount={result.meta.totalCount}
              // perPage={result.meta.perPage}
              totalPages={result.meta.totalPages}
            />
          )}
        </div>
      </div>
    </>
  );
}
