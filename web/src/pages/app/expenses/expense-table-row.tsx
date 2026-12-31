import {
  MagnifyingGlassIcon,
  PencilIcon,
  TrashIcon,
} from '@phosphor-icons/react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { format, formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { toast } from 'sonner';

import { deleteExpenseUser } from '@/api/delete-expense-user';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger } from '@/components/ui/dialog';
import { TableCell, TableRow } from '@/components/ui/table';

import { ExpenseDetails } from './expense-details';
import { DeleteExpensesDialog } from '@/components/app-delete-expense-dialog';
import { DeleteExpenseContext } from '@/contexts/delete-expense-context';
import { UpdateExpenseDialog } from '@/components/app-update-expense-dialog';
import { UpdateExpenseContext } from '@/contexts/update-expense-context';
import { useState } from 'react';
import { AxiosError, isAxiosError } from 'axios';

export interface ExpenseTableRowProps {
  expense: {
    id: string;
    title: string;
    enterprise: string;
    description: string | null;
    cnpj: string | null;
    source: string | null;
    price: number;
    card_last_digits: string;
    created_at: Date;
    user_id: string;
    category_id: string;
  };
}

export function ExpenseTableRow({ expense }: ExpenseTableRowProps) {
  const queryClient = useQueryClient();
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenDialogDelete, setIsOpenDialogDelete] = useState(false);

  const { mutateAsync: deleteExpenseUserFn, isPending } = useMutation({
    mutationFn: deleteExpenseUser,
  });

  async function handleDeleteExpense() {
    try {
      await deleteExpenseUserFn(expense.id);
      setIsOpenDialogDelete(false);

      queryClient.invalidateQueries({
        queryKey: ['metrics', 'user-expenses'],
      });
      toast.success('A despesa foi apagada com sucesso!');
    } catch (err) {
      if (isAxiosError(err)) {
        const status = err.response?.status;

        if (status === 404) {
          toast.warning('Não foi possível localizar a despesa.');
          return;
        }

        if (status === 401) {
          toast.warning('Você não tem permissão para apagar a despesa.');
          return;
        }
      }

      toast.error('Erro ao apagar a despesa.');
    }
  }

  // const formattedDate = new Date(expense.created_at).toLocaleDateString(
  //   'pt-BR',
  //   {
  //     year: 'numeric',
  //     month: '2-digit',
  //     day: '2-digit',
  //   },
  // );

  return (
    <TableRow>
      <TableCell>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="default">
              <MagnifyingGlassIcon className="h-3 w-3" />
              <span className="sr-only">Detalhes da despesa</span>
            </Button>
          </DialogTrigger>

          <ExpenseDetails key={expense.id} expense={expense} />
        </Dialog>
      </TableCell>
      <TableCell className="w-2 truncate font-mono text-xs font-medium">
        {expense.id.substring(0, 12) + '...'}
      </TableCell>
      <TableCell className="font-medium">{expense.title}</TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-slate-400" />
          <span className="text-muted-foreground font-medium">
            {expense.category_id.substring(0, 12) + '...'}
          </span>
        </div>
      </TableCell>

      <TableCell className="font-medium">
        {expense.price.toLocaleString('pt-BR', {
          style: 'currency',
          currency: 'BRL',
        })}
      </TableCell>
      {/* <TableCell>456</TableCell> */}

      <TableCell>{expense.enterprise}</TableCell>
      {/* <TableCell>00.000.000/0001-00</TableCell> */}

      {/* <TableCell>São Paulo/Embu das Artes</TableCell> */}
      <TableCell className="text-muted-foreground flex flex-col">
        <span className="font-light">
          {/* {expense.created_at.toString()} */}
          {/* {new Date(expense.created_at).toLocaleDateString('pt-BR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
          })} */}
          {format(expense.created_at, 'dd/MM/yyyy HH:mm', {
            locale: ptBR,
          })}
        </span>
        <span className="font-semibold">
          {formatDistanceToNow(expense.created_at, {
            locale: ptBR,
            addSuffix: true,
          })}
        </span>
      </TableCell>

      {/* <TableCell>
        <Button variant="ghost" size="default" className="cursor-pointer">
          <PencilIcon className="h-3 w-3" />
          <span className="sr-only">Editar</span>
        </Button>
      </TableCell> */}

      <UpdateExpenseContext.Provider value={{ expense, setIsOpen }}>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <TableCell>
              <Button variant="ghost" size="default" className="cursor-pointer">
                <PencilIcon className="h-3 w-3" />
                <span className="sr-only">Editar</span>
              </Button>
            </TableCell>
          </DialogTrigger>

          <UpdateExpenseDialog />
        </Dialog>
      </UpdateExpenseContext.Provider>

      <DeleteExpenseContext.Provider value={{ handleDeleteExpense, isPending }}>
        <Dialog open={isOpenDialogDelete} onOpenChange={setIsOpenDialogDelete}>
          <DialogTrigger asChild>
            <TableCell>
              <Button variant="ghost" size="default" className="cursor-pointer">
                <TrashIcon className="dark: h-3 w-3 text-rose-500 dark:text-rose-400" />
                <span className="sr-only">Excluir</span>
              </Button>
            </TableCell>
          </DialogTrigger>

          <DeleteExpensesDialog />
        </Dialog>
      </DeleteExpenseContext.Provider>
    </TableRow>
  );
}
