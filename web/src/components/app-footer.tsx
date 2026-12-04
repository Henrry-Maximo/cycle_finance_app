export function Footer() {
  return (
    <footer className="mt-8 border-t border-zinc-800 px-4 py-6 md:px-24">
      <div className="flex flex-col items-center justify-between gap-2 text-center md:flex-row md:text-left">
        <p className="text-xs text-zinc-500 md:text-sm">
          © {new Date().getFullYear()} Cycle Finance. Todos os direitos
          reservados.
        </p>

        <div className="flex items-center gap-3 text-xs text-zinc-500 md:text-sm">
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
