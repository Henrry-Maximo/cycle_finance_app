import { updateExpense } from '@/api/update-expense';
import { Button } from '@/components/ui/button';
import {
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Field, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { useUpdateExpense } from '@/contexts/update-expense-context';
import { queryClient } from '@/lib/react-query';
import { SpinnerBallIcon } from '@phosphor-icons/react';
import { useMutation } from '@tanstack/react-query';
import { isAxiosError } from 'axios';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';
import { Separator } from './ui/separator';

const updateExpenseSchema = z.object({
  title: z.string(),
  enterprise: z.string(),
  description: z.string(),
  cnpj: z.string(),
  source: z.string(),
  price: z.number(),
  card_last_digits: z.string(),
});

type UpdateExpenseSchema = z.infer<typeof updateExpenseSchema>;

export function UpdateExpenseDialog() {
  const { expense, setIsOpen } = useUpdateExpense();

  const { register, handleSubmit } = useForm<UpdateExpenseSchema>({
    defaultValues: {
      title: expense.title,
      enterprise: expense.enterprise,
      description: expense.description ?? '',
      cnpj: expense.cnpj ?? '',
      source: expense.source ?? '',
      price: expense.price,
      card_last_digits: expense.card_last_digits,
    },
  });

  const { mutateAsync: updateExpenseFn, isPending } = useMutation({
    mutationFn: updateExpense,
  });

  async function handleUpdateExpense(data: UpdateExpenseSchema) {
    try {
      await updateExpenseFn({
        id: expense.id,
        ...data,
        // price: Number(data.price),
      });
      setIsOpen(false);

      queryClient.invalidateQueries({ queryKey: ['user-expenses'] });
      toast.success('Despesa atualizada com sucesso!');
    } catch (err) {
      if (isAxiosError(err)) {
        const status = err.response?.status;

        if (status === 404) {
          toast.warning('Não foi possível localizar a categoria.');
          return;
        }

        if (status === 409) {
          toast.warning(
            'Não foi possível apagar a categoria devido ao vínculo com despesas.',
          );
          return;
        }
      }

      toast.error('Erro ao atualizar despesa.');
    }
  }

  return (
    <DialogContent className="h-124 overflow-auto sm:max-w-md md:h-172">
      <DialogHeader>
        <DialogTitle>Editar despesa</DialogTitle>
      </DialogHeader>

      <form
        onSubmit={handleSubmit(handleUpdateExpense)}
        className="flex flex-col gap-4"
      >
        <Separator />

        <Field>
          <FieldLabel>Título</FieldLabel>
          <Input {...register('title')} />
        </Field>
        <Field>
          <FieldLabel>Empresa</FieldLabel>
          <Input {...register('enterprise')} />
        </Field>
        <Field>
          <FieldLabel>Descrição</FieldLabel>
          <Input {...register('description')} />
        </Field>
        <Field>
          <FieldLabel>CNPJ</FieldLabel>
          <Input {...register('cnpj')} />
        </Field>
        <Field>
          <FieldLabel>Fonte</FieldLabel>
          <Input {...register('source')} />
        </Field>
        <Field>
          <FieldLabel>Valor</FieldLabel>
          <Input
            {...register('price', { valueAsNumber: true })}
            type="number"
            step="0.01"
          />
        </Field>
        <Field>
          <FieldLabel>Últimos dígitos do cartão</FieldLabel>
          <Input {...register('card_last_digits')} maxLength={4} />
        </Field>

        <Separator />

        <DialogFooter className="flex flex-row justify-center md:h-18 md:flex-col">
          <DialogClose asChild>
            <Button
              variant="outline"
              disabled={isPending}
              className="flex flex-1 cursor-pointer"
              type="button"
            >
              Cancelar
            </Button>
          </DialogClose>
          <Button
            type="submit"
            disabled={isPending}
            className="flex flex-1 cursor-pointer"
          >
            {isPending && <SpinnerBallIcon className="h-3 w-3 animate-spin" />}
            Salvar
          </Button>
        </DialogFooter>
      </form>
    </DialogContent>
  );
}
