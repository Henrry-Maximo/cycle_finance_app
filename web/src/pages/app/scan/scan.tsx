import { useState } from 'react';
import { Helmet } from 'react-helmet-async';

import { ExpenseForm } from './expense-form';
import { UploadFileForm } from './upload-file-form';
import type { ExpenseAnalyzeResponse } from '@/api/expense-analyze';

export function Scan() {
  const [isSubmitFileUpload, setIsSubmitFileUpload] = useState(false);
  const [extracted, setExtracted] = useState<ExpenseAnalyzeResponse | null>(
    null,
  );

  return (
    <>
      <Helmet title="Scan" />

      <div className="flex flex-1 flex-col md:gap-4">
        <h1 className="text-lg font-bold tracking-tight md:text-3xl">
          Escanear
        </h1>
        {true && (
          <p className="text-muted-foreground text-xs/relaxed md:text-sm">
            Alguns campos não podem ser editados, é necessário gerar uma nova
            análise.
          </p>
        )}
        {isSubmitFileUpload && extracted ? (
          <>
            <ExpenseForm
              data={extracted}
              setIsSubmitFileUpload={setIsSubmitFileUpload}
              setExtracted={setExtracted}
            />

            {/* <Button
              className="w-64"
              variant="outline"
              size="sm"
              onClick={() => setIsSubmitFileUpload(false)}
            >
              Nova Análise
            </Button> */}
          </>
        ) : (
          <UploadFileForm
            onSuccess={(data) => {
              setExtracted(data);
              setIsSubmitFileUpload(true);
            }}
            onManual={() => {
              setExtracted({
                store: '',
                cpfOrCNPJ: '',
                stateOrCity: '',
                amount: 0,
                code: '',
                date: new Date().toISOString(),
              });
              setIsSubmitFileUpload(true);
            }}
          />
        )}
      </div>
    </>
  );
}
