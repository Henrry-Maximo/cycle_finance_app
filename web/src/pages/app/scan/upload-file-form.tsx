import { UploadSimpleIcon } from '@phosphor-icons/react';
import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import z from 'zod';

import {
  ExpenseAnalyze,
  type ExpenseAnalyzeResponse,
} from '@/api/expense-analyze';
import { Button } from '@/components/ui/button';

import './upload-file-form.style.css';
import { zodResolver } from '@hookform/resolvers/zod';
import { Separator } from '@/components/ui/separator';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const expenseAnalyzeProps = z.object({
  file: z
    .custom<FileList>((val) => val instanceof FileList, 'Selecione um arquivo')
    .refine((files) => files.length > 0, 'O arquivo é obrigatório')
    .transform((files) => files[0]),
});

// type ExpenseAnalyzeProps = z.infer<typeof expenseAnalyzeProps>;
type ExpenseAnalyzeInput = z.input<typeof expenseAnalyzeProps>;
type ExpenseAnalyzeOutput = z.output<typeof expenseAnalyzeProps>;

type Props = {
  onSuccess: (data: ExpenseAnalyzeResponse) => void;
  onManual: () => void;
};

export function UploadFileForm({ onSuccess, onManual }: Props) {
  const [previewUrl, setPreviewUrl] = useState<string>('');

  const {
    handleSubmit,
    register,
    formState: { isSubmitting, errors },
  } = useForm<ExpenseAnalyzeInput, any, ExpenseAnalyzeOutput>({
    resolver: zodResolver(expenseAnalyzeProps),
  });

  const { mutateAsync: ExpenseAnalyzeFn } = useMutation({
    mutationFn: ExpenseAnalyze,
  });

  async function handleFileUpload(data: ExpenseAnalyzeOutput) {
    const extracted = await ExpenseAnalyzeFn({
      file: data.file,
    });

    onSuccess(extracted);
  }

  const fileRegistration = register('file');

  // const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
  //   const file = event.target.files![0];
  //   if (file) {
  //     setPreviewUrl(URL.createObjectURL(file));
  //   }
  // };

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4">
      <header className="mt-4 flex flex-col gap-2 text-center md:mt-0">
        <h1 className="text-accent-foreground text-3xl font-semibold tracking-tight">
          Faça o upload!
        </h1>
        <p className="text-muted-foreground text-xs/relaxed md:text-sm">
          Anexe seu comprovante de compra para análise.
        </p>
      </header>

      <form
        className="flex w-full flex-col items-center justify-center gap-6"
        onSubmit={handleSubmit(handleFileUpload)}
      >
        <label className="bg-accent flex w-42 flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 px-8 py-8 text-white shadow-sm transition-all hover:cursor-pointer hover:border-blue-600 hover:bg-blue-50/50 hover:text-blue-600 active:scale-[0.98] dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-blue-500 dark:hover:bg-zinc-800">
          <input
            {...fileRegistration}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              fileRegistration.onChange(e);

              const file = e.target.files?.[0];
              if (file) {
                setPreviewUrl(URL.createObjectURL(file));
              }
            }}
          />
          <UploadSimpleIcon className="h-12 w-12 text-slate-500 group-hover:text-blue-600" />
          <span className="font-semibold tracking-wider text-slate-500 uppercase">
            Upload
          </span>
        </label>

        {previewUrl && (
          <img
            src={previewUrl}
            alt="Preview"
            // className="border-animation"
            className="h-24 w-24 rounded-sm border-2"
            style={{
              // width: '100%',
              // maxHeight: '200px',
              objectFit: 'cover',
              // borderRadius: '8px',
              // border: '3px solid',
            }}
          />
        )}

        {errors.file && <div>Erro: {errors.file.message}</div>}

        {previewUrl && (
          <div className="flex w-full flex-col items-center justify-center gap-2 md:w-auto md:flex-row md:gap-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="text-foreground h-11 w-full max-w-sm bg-white shadow-sm transition-all hover:cursor-pointer hover:border-2 hover:border-blue-600 hover:bg-zinc-200 hover:text-blue-700 active:scale-[0.98] dark:bg-zinc-900 dark:hover:border-blue-800"
            >
              Enviar para Análise
            </Button>
            <Button
              type="button"
              disabled={isSubmitting}
              variant="destructive"
              className="text-foreground h-11 w-full max-w-sm bg-white shadow-sm transition-all hover:cursor-pointer hover:border-2 hover:border-red-600 hover:bg-zinc-200 hover:text-red-700 active:scale-[0.98] dark:bg-zinc-900 dark:hover:border-red-800"
              onClick={() => setPreviewUrl('')}
            >
              Descartar
            </Button>
          </div>
        )}
      </form>
      <div className="flex w-full justify-center">
        <div className="flex w-28 items-center justify-center gap-2 md:w-44">
          <Separator orientation="horizontal" className="w-0.5 md:w-2" />
          <span>OU</span>
          <Separator orientation="horizontal" className="w-0.5 md:w-2" />
        </div>
      </div>

      <div className="flex w-full items-center justify-center gap-2">
        <Button
          type="button"
          variant="ghost"
          className="h-8 w-full cursor-pointer hover:border-2 hover:border-zinc-100 md:w-auto"
          onClick={onManual}
        >
          Cadastro Manual
        </Button>
      </div>
    </div>
  );
}
