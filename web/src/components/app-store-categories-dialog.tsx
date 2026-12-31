import { PencilIcon, TrashIcon } from '@phosphor-icons/react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { format, formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import z from 'zod';

import { deleteCategoryUser } from '@/api/delete-category-user';
import { getCategoriesUser } from '@/api/get-categories-user';
import { registerCategory } from '@/api/register-category';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';
import { DeleteCategoriesDialog } from './app-delete-category-dialog';
import { DeleteCategoryContext } from '@/contexts/delete-category-context';
import { zodResolver } from '@hookform/resolvers/zod';
import { isAxiosError } from 'axios';

const storeCategoriesSchema = z.object({
  title: z
    .string()
    .min(1, 'O título deve ter mais que 1 caracter.')
    .max(28, 'O título deve ter menos que 28 caracteres.'),
  description: z.string().max(240).optional(),
});

type StoreCategoriesSchema = z.infer<typeof storeCategoriesSchema>;

export function StoreCategoriesDialog() {
  const {
    reset,
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<StoreCategoriesSchema>({
    resolver: zodResolver(storeCategoriesSchema),
  });
  const queryClient = useQueryClient();

  const { mutateAsync: registerCategoryFn } = useMutation({
    mutationFn: registerCategory,
  });

  const { mutateAsync: deleteCategoryUserFn, isPending } = useMutation({
    mutationFn: deleteCategoryUser,
  });

  const { data: categoriesData } = useQuery({
    queryKey: ['user-categories'],
    queryFn: getCategoriesUser,
  });

  async function handleDeleteCategory(id: string) {
    try {
      await deleteCategoryUserFn(id);
      await queryClient.invalidateQueries({ queryKey: ['user-categories'] });

      toast.success('A categoria foi apagada com sucesso!');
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

        if (status === 401) {
          toast.warning('Você não tem permissão para apagar a categoria.');
          return;
        }
      }

      toast.error('Error ao apagar a categoria.');
    }
  }

  async function handleRegisterCategory(data: StoreCategoriesSchema) {
    try {
      await registerCategoryFn({
        title: data.title,
        description: data.description,
      });

      await queryClient.invalidateQueries({ queryKey: ['user-categories'] });
      toast.success('Categoria cadastrada com sucesso.');
    } catch (err) {
      if (isAxiosError(err)) {
        const status = err.response?.status;

        if (status === 403) {
          toast.warning('O limite de cadastro de categorias foi alcançado.');
          return;
        }

        if (status === 409) {
          toast.warning('A categoria já existe.');
          return;
        }
      }

      toast.error('Não foi possível cadastrar a categoria.');
      throw err;
    }
  }

  return (
    <DialogContent className="max-h-[90dvh] w-[95vw] overflow-y-auto p-4 sm:max-w-2xl sm:p-6">
      <DialogHeader className="text-left">
        <DialogTitle>Gerenciamento de Categorias</DialogTitle>
        <DialogDescription>Informações acerca das categorias</DialogDescription>
      </DialogHeader>

      <div className="space-y-6">
        <form
          className="flex flex-col gap-4"
          onSubmit={handleSubmit(handleRegisterCategory)}
        >
          <div className="space-y-4 py-2">
            <div className="flex flex-col gap-2 md:grid md:grid-cols-4 md:items-start md:gap-4">
              <Label htmlFor="title" className="text-left md:pt-2.5">
                Nome
              </Label>
              <div className="w-full space-y-1.5 md:col-span-3">
                <Input
                  id="title"
                  type="text"
                  placeholder="Digite o nome da categoria"
                  className="w-full"
                  {...register('title')}
                  disabled={isSubmitting}
                />
                {errors.title ? (
                  <span className="block text-xs text-red-500">
                    {errors.title.message}
                  </span>
                ) : (
                  <p className="text-muted-foreground text-xs leading-relaxed">
                    Preencha com o nome da categoria que deseja utilizar no
                    cadastro das despesas.
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 md:grid md:grid-cols-4 md:items-start md:gap-4">
              <Label htmlFor="description" className="text-left md:pt-2.5">
                Descrição
              </Label>
              <div className="w-full space-y-1.5 md:col-span-3">
                <Textarea
                  id="description"
                  placeholder="Digite uma descrição para a sua categoria. Ex.: serve para..."
                  className="w-full resize-none"
                  rows={3}
                  {...register('description')}
                  disabled={isSubmitting}
                />
                <p className="text-muted-foreground text-xs">
                  Cadastre a descrição de sua categoria.
                </p>
              </div>
            </div>
          </div>

          <DialogFooter className="flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
            <DialogClose asChild>
              <Button
                variant="secondary"
                size="default"
                className="h-8 w-full cursor-pointer border-2 border-red-800/50 hover:border-red-600 sm:w-auto"
                disabled={isSubmitting}
                type="button"
              >
                <TrashIcon className="h-3.5 w-3.5 text-rose-500 dark:text-rose-400" />
                <span className="text-rose-500 dark:text-rose-400">
                  Cancelar
                </span>
              </Button>
            </DialogClose>

            <Button
              variant="focus"
              size="default"
              className="h-8 w-full cursor-pointer sm:w-auto"
              disabled={isSubmitting}
              type="submit"
            >
              <PencilIcon className="h-3.5 w-3.5" />
              <span>Cadastrar</span>
            </Button>
          </DialogFooter>
        </form>

        <Separator />

        <div className="space-y-4">
          <DialogHeader className="text-left">
            <DialogTitle>Lista de Categorias</DialogTitle>
            <DialogDescription>Detalhes da categoria</DialogDescription>
          </DialogHeader>

          <div className="max-h-60 overflow-x-auto overflow-y-auto rounded-md border">
            <Table>
              <TableHeader className="bg-popover sticky top-0 z-10">
                <TableRow>
                  <TableHead>Título</TableHead>
                  <TableHead className="hidden sm:table-cell">
                    Descrição
                  </TableHead>
                  <TableHead className="whitespace-nowrap">Criado há</TableHead>
                  <TableHead className="w-10 text-right"></TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {categoriesData?.categories.map((category) => {
                  return (
                    <TableRow key={category.id}>
                      <TableCell className="max-w-[120px] truncate font-medium sm:max-w-none sm:whitespace-normal">
                        {category.title}
                      </TableCell>
                      <TableCell className="hidden max-w-xs break-words whitespace-normal sm:table-cell">
                        {category.description ? (
                          category.description
                        ) : (
                          <span className="text-muted-foreground">
                            Sem descrição.
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-muted-foreground text-xs whitespace-nowrap">
                        <div className="flex flex-col">
                          <span className="font-light">
                            {format(category.created_at, 'dd/MM/yyyy')}
                          </span>
                          <span className="font-semibold">
                            {formatDistanceToNow(category.created_at, {
                              locale: ptBR,
                              addSuffix: true,
                            })}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <DeleteCategoryContext.Provider
                          value={{ handleDeleteCategory, isPending }}
                        >
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 cursor-pointer"
                              >
                                <TrashIcon className="h-4 w-4 text-rose-500 dark:text-rose-400" />
                                <span className="sr-only">Excluir</span>
                              </Button>
                            </DialogTrigger>

                            <DeleteCategoriesDialog id={category.id} />
                          </Dialog>
                        </DeleteCategoryContext.Provider>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>

              <TableFooter className="bg-popover sticky bottom-0">
                <TableRow>
                  <TableCell colSpan={2} className="sm:hidden">
                    Total de Categorias:
                  </TableCell>
                  <TableCell colSpan={3} className="hidden sm:table-cell">
                    Total de Categorias:
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {categoriesData?.categories.length ?? 0}
                  </TableCell>
                </TableRow>
              </TableFooter>
            </Table>
          </div>
        </div>
      </div>
    </DialogContent>
  );
}
