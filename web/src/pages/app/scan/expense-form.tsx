import { useMutation, useQuery } from '@tanstack/react-query';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

import { getCategoriesUser } from '@/api/get-categories-user';
import { registerExpense } from '@/api/register-expense';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { zodResolver } from '@hookform/resolvers/zod';
import { DateFormPicker } from '@/components/ui/date-form-picker';
import type { ExpenseAnalyzeResponse } from '@/api/expense-analyze';
import { queryClient } from '@/lib/react-query';
import { useNavigate } from 'react-router-dom';
import type { Dispatch, SetStateAction } from 'react';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const registerExpenseForm = z.object({
  title: z
    .string()
    .min(1, 'O título deve ter mais que 1 caracter.')
    .max(80, 'O título deve ter no máximo 80 caracteres.'),
  description: z
    .string()
    .min(1, 'A descrição deve ter mais que 1 caracter.')
    .max(240, 'A descrição deve ter no máximo 240 caracteres.'),
  enterprise: z
    .string()
    .min(1, 'O nome da empresa deve ter mais que 1 caracter.')
    .max(48, 'O nome da empresa deve ter no máximo 48 caracteres.'),
  cnpj: z
    .string()
    .min(1, 'O CNPJ deve ter mais que 1 caracter.')
    .max(22, 'O CNPJ deve ter no máximo 16 caracteres.'),
  source: z
    .string()
    .min(1, 'O Estado/Município deve ter mais que 1 caracter.')
    .max(48, 'O Estado/Município deve ter no máximo 48 caracteres.'),
  price: z
    .string()
    .min(1, 'O preço é obrigatório.')
    .max(16, 'O valor deve ter no máximo 16 caracteres.')
    .transform((val) => {
      const cleanValue = val
        .replace(/R\$\s?/, '')
        // .replace(/\./g, '')
        .replace(',', '.')
        .trim();

      return Number(cleanValue);
    })
    .refine((val) => !isNaN(val), 'Insira um número válido.')
    .refine((val) => val > 0, 'O preço deve ser maior que zero.'),
  card_last_digits: z
    .string()
    .min(1, 'O digíto do cartão deve ter mais que 1 caracter.')
    .max(4, 'O digíto do cartão deve ter no máximo 4 caracteres.'),
  created_at: z.string().optional(),
  category_id: z.string().min(1, 'Uma categoria deve ser selecionada.'),
});

// type RegisterExpenseForm = z.infer<typeof registerExpenseForm>;
type RegisterExpenseFormInput = z.input<typeof registerExpenseForm>;
type RegisterExpenseFormOutput = z.output<typeof registerExpenseForm>;

interface Category {
  id: string;
  title: string;
  description: string;
  created_at: string;
  user_id: string;
}

export interface GetCategoriesUserForm {
  categories: Category[];
}

type Props = {
  data: ExpenseAnalyzeResponse;
  setIsSubmitFileUpload: Dispatch<SetStateAction<boolean>>;
  setExtracted: Dispatch<SetStateAction<ExpenseAnalyzeResponse | null>>;
};

export function ExpenseForm({
  data,
  setIsSubmitFileUpload,
  setExtracted,
}: Props) {
  const navigate = useNavigate();
  const {
    reset,
    control,
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<RegisterExpenseFormInput, unknown, RegisterExpenseFormOutput>({
    resolver: zodResolver(registerExpenseForm),
    defaultValues: {
      enterprise: data.store,
      cnpj: data.cpfOrCNPJ,
      source: data.stateOrCity,
      price: data.amount.toFixed(2),
      card_last_digits: data.code.toString(),
      created_at: data.date,
      category_id: '',
    },
  });

  const { mutateAsync: registerExpenseFn } = useMutation({
    mutationFn: registerExpense,
  });

  const { data: categoriesData, isLoading: isLoadingCategories } = useQuery({
    queryKey: ['user-categories'],
    queryFn: getCategoriesUser,
  });

  async function handleRegisterExpense(data: RegisterExpenseFormOutput) {
    try {
      const { message } = await registerExpenseFn({
        title: data.title,
        enterprise: data.enterprise,
        description: data.description,
        cnpj: data.cnpj,
        source: data.source,
        price: data.price,
        card_last_digits: data.card_last_digits,
        created_at: data.created_at ?? null,
        category_id: data.category_id,
      });

      queryClient.invalidateQueries({
        queryKey: ['metrics', 'user-expenses'],
      });

      reset();
      navigate(`/expenses`);
      toast.success(message);
    } catch {
      toast.error('Erro ao cadastrar despesa.');
    }
  }

  return (
    <div className="flex items-center justify-center">
      <form
        className="flex w-md flex-col items-center justify-center pt-4 md:w-full"
        onSubmit={handleSubmit(handleRegisterExpense)}
      >
        <Card className="md:grid-cols-0 grid w-full grid-rows-3 gap-8 px-4 md:grid-rows-2">
          <Field>
            <FieldLabel
              htmlFor="title"
              className="text-foreground px-2 align-middle text-lg font-medium whitespace-break-spaces"
            >
              Título
            </FieldLabel>
            <Input
              {...register('title')}
              id="title"
              type="text"
              placeholder="Digite o nome do produto(s)"
              disabled={isSubmitting}
            />
            {errors.title && (
              <span className="text-xs text-red-500">
                {errors.title.message}
              </span>
            )}
          </Field>

          <Field>
            <FieldLabel
              htmlFor="description"
              className="text-foreground px-2 align-middle text-lg font-medium whitespace-break-spaces"
            >
              Descrição
            </FieldLabel>
            <Input
              {...register('description')}
              id="description"
              type="text"
              placeholder="Digite uma descrição para a despesa"
              disabled={isSubmitting}
            />
            {errors.description && (
              <span className="text-xs text-red-500">
                {errors.description.message}
              </span>
            )}
          </Field>

          <Field>
            <FieldLabel
              htmlFor="description"
              className="text-foreground px-2 align-middle text-lg font-medium whitespace-break-spaces"
            >
              Data
            </FieldLabel>
            <Controller
              name="created_at"
              control={control}
              render={({ field: { value, onChange } }) => (
                <DateFormPicker value={value} onDateChange={onChange} />
              )}
            />
            {errors.created_at && (
              <span className="text-xs text-red-500">
                {errors.created_at.message}
              </span>
            )}
          </Field>
        </Card>

        {/* <Separator /> */}

        <Card className="md:grid-cols-0 grid w-full grid-rows-2 gap-8 px-4 md:grid-rows-2">
          <Field>
            <FieldLabel
              htmlFor="enterprise"
              className="text-foreground px-2 align-middle text-lg font-medium whitespace-break-spaces"
            >
              Empresa
            </FieldLabel>
            <Input
              id="enterprise"
              type="text"
              // value={data.store}
              placeholder="Digite o nome da empresa"
              {...register('enterprise')}
              disabled={isSubmitting}
            />
            <FieldDescription>
              Empresa obtida através do comprovante
            </FieldDescription>
            {errors.enterprise && (
              <span className="text-xs text-red-500">
                {errors.enterprise.message}
              </span>
            )}
          </Field>

          <Field>
            <FieldLabel
              htmlFor="cnpj"
              className="text-foreground px-2 align-middle text-lg font-medium whitespace-break-spaces"
            >
              CNPJ
            </FieldLabel>
            <Input
              {...register('cnpj')}
              id="cnpj"
              // value={data.cpfOrCNPJ}
              placeholder="Digite o CNPJ da empresa"
              type="text"
              disabled={isSubmitting}
            />
            <FieldDescription>
              CNPJ obtido através do comprovante
            </FieldDescription>
            {errors.cnpj && (
              <span className="text-xs text-red-500">
                {errors.cnpj.message}
              </span>
            )}
          </Field>
        </Card>

        <Card className="flex w-full flex-col gap-8 px-4 md:grid md:grid-cols-5">
          <Field className="md:col-span-2">
            <FieldLabel
              htmlFor="source"
              className="text-foreground px-2 align-middle text-lg font-medium whitespace-break-spaces"
            >
              Estado/Município
            </FieldLabel>
            <Input
              {...register('source')}
              id="source"
              type="text"
              // value={data.stateOrCity}
              placeholder="Digite o estado e a cidade"
              disabled={isSubmitting}
            />
            <FieldDescription>
              Localização obtida através do comprovante
            </FieldDescription>

            {errors.source && (
              <span className="text-xs text-red-500">
                {errors.source.message}
              </span>
            )}
          </Field>

          <Field className="md:col-span-2">
            <FieldLabel
              htmlFor="price"
              className="text-foreground px-2 align-middle text-lg font-medium whitespace-break-spaces"
            >
              Preço
            </FieldLabel>
            <div className="relative">
              <span className="absolute top-1/2 left-3 -translate-y-1/2 transition-colors">
                R$
              </span>
              <Input
                {...register('price')}
                id="price"
                type="text"
                // value={data.amount.toFixed(2)}
                className="pl-8"
                placeholder="0,00"
                disabled={isSubmitting}
              />
            </div>
            <FieldDescription>
              Preço obtido através do comprovante
            </FieldDescription>
            {errors.price && (
              <span className="text-xs text-red-500">
                {errors.price.message}
              </span>
            )}
          </Field>

          <Field className="md:col-span-1">
            <FieldLabel
              htmlFor="cart"
              className="text-foreground px-2 align-middle text-lg font-medium whitespace-break-spaces"
            >
              Cartão
            </FieldLabel>
            <Input
              {...register('card_last_digits')}
              id="cart"
              type="number"
              // value={data.code}
              placeholder="Digite os últimos 3 dígitos"
              disabled={isSubmitting}
            />
            <FieldDescription>
              Digítos do cartão obtido através do comprovante
            </FieldDescription>
            {errors.card_last_digits && (
              <span className="text-xs text-red-500">
                {errors.card_last_digits.message}
              </span>
            )}
          </Field>
        </Card>

        <Card className="flex w-full flex-col gap-8 px-4 md:grid md:grid-cols-1">
          <Field className="flex w-full">
            <FieldLabel
              htmlFor="category"
              className="text-foreground px-2 align-middle text-lg font-medium whitespace-break-spaces"
            >
              Categoria
            </FieldLabel>

            <Controller
              name="category_id"
              control={control}
              render={({ field: { name, onChange, value } }) => {
                return (
                  <Select
                    defaultValue="all"
                    name={name}
                    onValueChange={onChange}
                    value={value}
                    disabled={isLoadingCategories || isSubmitting}
                  >
                    <SelectTrigger id="category" className="h-8 w-45">
                      <SelectValue
                        placeholder={
                          isLoadingCategories
                            ? 'Carregando categorias...'
                            : 'Selecione uma categoria'
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {categoriesData?.categories?.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.title}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                );
              }}
            />

            <FieldDescription>
              Escolha uma categoria{' '}
              <span className="text-rose-500">
                (é necessário realizar o cadastro com antecedência).
              </span>
            </FieldDescription>

            {errors.category_id && (
              <span className="text-xs text-red-500">
                {errors.category_id.message}
              </span>
            )}
          </Field>
        </Card>

        <div className="mt-8 flex flex-col items-center justify-center gap-4">
          <div className="flex w-full flex-col items-center justify-center gap-2 md:flex-row">
            <Button
              type="submit"
              // disabled={isSubmitting}
              className="h-11 w-60 bg-zinc-900 text-white shadow-sm transition-all hover:cursor-pointer hover:border-2 hover:border-blue-600 hover:bg-zinc-800 hover:text-blue-400 active:scale-[0.98] sm:grid-cols-1 md:grid-cols-2"
            >
              Cadastrar Despesa
            </Button>
            <Button
              className="h-11 w-60 bg-zinc-900 text-white shadow-sm transition-all hover:cursor-pointer hover:border-2 hover:border-blue-600 hover:bg-zinc-800 hover:text-blue-400 active:scale-[0.98] sm:grid-cols-1 md:grid-cols-2"
              onClick={() => {
                setIsSubmitFileUpload(false);
                setExtracted(null);
              }}
            >
              Analisar Novamente
            </Button>
          </div>

          <FieldDescription className="w-72 text-center md:w-full">
            Cheque as informações acima e só proceda com o cadastro se tudo
            estiver correto. Caso o contrário, peça uma nova análise.
          </FieldDescription>
        </div>
      </form>
    </div>
  );
}
