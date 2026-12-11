import { Footer } from '@/components/app-footer';
import { Header } from '@/components/app-header';
import { AppSidebar } from '@/components/app-sidebar';
import { useSidebar } from '@/components/ui/sidebar';
import { Outlet } from 'react-router-dom';

export function AppLayout() {
  const { open, setOpen } = useSidebar();

  return (
    <div className="flex h-full flex-col overflow-hidden antialiased">
      {open && (
        <div
          className="fixed inset-0 z-9 bg-black/10 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      <div className="flex shrink-0 flex-row">
        <AppSidebar />
        <Header />
      </div>

      <main className="flex flex-1 flex-col overflow-x-hidden overflow-y-auto p-8 pt-6">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
