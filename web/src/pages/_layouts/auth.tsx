import { Link, Outlet } from 'react-router-dom';

import logoDark from '@/assets/logo_dark.png';
import { Button } from '@/components/ui/button';

export function AuthLayout() {
  return (
    <div className="grid h-screen grid-cols-1 overflow-hidden antialiased lg:grid-cols-2">
      <div className="relative hidden flex-col items-center justify-center overflow-hidden bg-zinc-950 lg:flex">
        {/* <div className="absolute h-80 w-80 bg-blue-600/4- blur-[120px] rounded-full -top-10 -left-10" /> */}

        <div className="relative z-10 flex h-full w-full flex-col gap-6 border-r-2 border-blue-600/10 px-4 py-2">
          {/* <header className="flex justify-between">
            <p className="text-sm text-zinc-600">Cycle Finance Web.</p>
            <a
              href="https://henrry-maximo.vercel.app/"
              target="_blank"
              className="text-sm text-zinc-600 transition hover:text-blue-400"
              rel="noreferrer"
            >
              Eu, Henrry-Maximo.
            </a>
          </header> */}
          <main className="z-10 flex flex-1 flex-col items-center justify-center gap-6">
            <img
              src={logoDark}
              className="h-24 w-24"
              alt="logo cycle finance app"
            />
            <div className="text-center">
              <h2 className="text-4xl font-medium tracking-tight text-zinc-200">
                <span className="text-blue-400">C</span>ycle{' '}
                <span className="text-blue-400">F</span>inance
              </h2>
              <p className="mx-auto mt-2 max-w-sm text-base text-zinc-400">
                Sua plataforma de gestão de despesas automatizada com{' '}
                <span className="bg-linear-to-r from-blue-400 to-cyan-300 bg-clip-text font-semibold text-transparent">
                  IA
                </span>
                .
              </p>
              <Button
                asChild
                variant="link"
                className="px-0 text-blue-400 hover:underline"
              >
                <Link to="/home">Saiba mais</Link>
              </Button>
            </div>
            {/* <div className="flex w-md flex-col items-center justify-center gap-2">
              <p className="flex items-center gap-2 font-semibold text-red-700">
                <WarningCircleIcon className="h-6 w-6" /> Plataforma em
                Desenvolvimento (Fase Alpha)
              </p>
              <p className="text-muted-foreground mt-1 text-center text-xs">
                Aplicação em fase alpha. Algumas funcionalidades ainda estão em
                processo de desenvolvimento, porém o essencial para cadastro e
                análise de despesas já está disponível.
              </p>
              <div className="mt-3 w-full">
                <div className="mb-1 flex justify-between text-xs text-zinc-500">
                  <span>Progresso do projeto (v1)</span>
                  <span>99%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
                  <div
                    className="h-full rounded-full bg-blue-500 transition-all duration-700"
                    style={{ width: '99%' }}
                  />
                </div>
              </div>
            </div> */}
          </main>
          <footer className="flex justify-between">
            <p className="text-sm text-zinc-600">
              © {new Date().getFullYear()} Cycle Finance.
            </p>
            <p className="text-sm text-zinc-600">
              Todos os direitos reservados.
            </p>
          </footer>
        </div>
      </div>

      <div className="h-full overflow-y-auto">
        <div className="flex min-h-full flex-col items-center justify-center py-2">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
