export function Footer() {
  const isMobile = window.innerWidth < 768;

  return (
    <footer className="border-b-card-foreground shrink-0 border-t px-2 py-4 md:px-24">
      <div className="flex flex-col items-center justify-between gap-2 text-center md:flex-row md:text-left">
        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} Cycle Finance.
          {!isMobile && 'Todos os direitos reservados.'}
        </p>

        <div className="flex items-center gap-3 text-xs text-zinc-500">
          <a
            href="/termos"
            className="underline-offset-4 hover:text-zinc-300 hover:underline"
          >
            Termos de Uso e Política de Privacidade
          </a>
        </div>
      </div>
    </footer>
  );
}
