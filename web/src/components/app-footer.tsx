import { ScanIcon } from '@phosphor-icons/react';
import { NavLink } from './app-nav-link';
import { useIsMobile } from '@/hooks/use-mobile';
import { Dialog, DialogTrigger } from './ui/dialog';
import { TermsLicense } from '@/pages/app/terms-license';

export function Footer() {
  const isMobile = useIsMobile();

  return (
    <footer className="border-b-card-foreground items-center justify-center flex h-32 shrink-0 border-t px-2 py-4 md:h-16 lg:h-12 lg:px-24">
      <div className="flex flex-col w-full md:px-4 items-center justify-between gap-2 text-center md:flex-row md:text-left">
        {!isMobile ? (
          <div className='flex flex-row w-full items-center justify-between'>
            <p className="text-xs text-zinc-500">
              © {new Date().getFullYear()} Cycle Finance. Todos os direitos
              reservados.
            </p>
            <Dialog>
              <div className="flex items-center gap-3 text-xs text-zinc-500">
              <DialogTrigger
                className="underline-offset-4 hover:text-zinc-300 hover:underline hover:cursor-pointer"
              >
                Termos de serviços e política de privacidade.
              </DialogTrigger>
            </div>

            <TermsLicense />
            </Dialog>
          </div>
        ) : (
          <NavLink
            className="flex items-center justify-center gap-2 rounded-xl active:bg-blue-600/10"
            to="/scan"
            title="Navega para a página escanear"
          >
            <ScanIcon className="h-8 w-8" />
            <span className="text-sm font-medium">Escanear</span>
          </NavLink>
        )}
      </div>
    </footer>
  );
}
