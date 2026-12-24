import {
  LaptopIcon,
  ScanIcon,
  TableIcon,
  TagIcon,
  UserCircleIcon,
} from '@phosphor-icons/react';
import { useQuery } from '@tanstack/react-query';

import { getProfileUser } from '@/api/get-profile-user';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';

import { Button } from './ui/button';
import { Dialog } from './ui/dialog';
import { Separator } from './ui/separator';
import { Skeleton } from './ui/skeleton';
import { StoreCategoriesDialog } from './app-store-categories-dialog';

import logoDark from '@/assets/logo_dark.png';
import logoWhite from '@/assets/logo_white.png';
import { useTheme } from './theme/theme-provider';
import { useNavigate } from 'react-router-dom';
import { env } from '@/env';
import { useState } from 'react';

export function AppSidebar() {
  const sidebar = useSidebar();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const currentLogo = theme === 'dark' ? logoDark : logoWhite;
  const platformVersion = env.VITE_API_VERSION;
  const [openCategories, setOpenCategories] = useState(false);

  const { data: profile, isLoading: isLoadingProfile } = useQuery({
    queryKey: ['profile'], // chave identificadora da requisição (assim utiliza o cache)
    queryFn: getProfileUser, // dados
    staleTime: Infinity,
  });

  return (
    <Dialog open={openCategories} onOpenChange={setOpenCategories}>
      <Sidebar className="border-gay-400 rounded-sm border-r-2">
        <SidebarHeader className="flex flex-row pt-4 pb-2 pl-4">
          <img
            src={currentLogo}
            className="h-24 w-24"
            alt="logo cycle finance app"
          />
          <SidebarTrigger className="ml-auto cursor-pointer" />
        </SidebarHeader>

        <Separator />

        <SidebarContent>
          {/* <SidebarGroup>
            <DialogTrigger asChild>
              <DropdownMenuItem className="cursor-pointer" asChild>
                <Button
                  variant="ghost"
                  className="w-full cursor-pointer justify-start"
                >
                  <ListIcon className="mr-2 h-4 w-4" />
                  <span>Categoria</span>
                </Button>
              </DropdownMenuItem>
            </DialogTrigger>
          </SidebarGroup> */}
          <SidebarGroup>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Button
                    variant="ghost"
                    className="h-12 w-full cursor-pointer justify-start"
                    onClick={() => {
                      navigate('/');
                      sidebar.setOpen(false);
                      sidebar.setOpenMobile(false);
                    }}
                  >
                    <LaptopIcon className="mr-2 h-4 w-4" />
                    <span>Dashboard</span>
                  </Button>
                </SidebarMenuButton>

                <SidebarMenuButton asChild>
                  <Button
                    variant="ghost"
                    className="h-12 w-full cursor-pointer justify-start"
                    onClick={() => {
                      navigate('/expenses');
                      sidebar.setOpen(false);
                      sidebar.setOpenMobile(false);
                    }}
                  >
                    <TableIcon className="mr-2 h-4 w-4" />
                    <span>Despesas</span>
                  </Button>
                </SidebarMenuButton>

                <SidebarMenuButton asChild>
                  <Button
                    variant="ghost"
                    className="h-12 w-full cursor-pointer justify-start"
                    onClick={() => {
                      navigate('/scan');
                      sidebar.setOpen(false);
                      sidebar.setOpenMobile(false);
                    }}
                  >
                    <ScanIcon className="mr-2 h-12 w-12" />
                    <span>Escanear</span>
                  </Button>
                </SidebarMenuButton>

                <SidebarMenuButton
                  onClick={() => {
                    sidebar.setOpen(false);
                    setTimeout(() => setOpenCategories(true), 300);
                  }}
                  asChild
                >
                  <Button
                    variant="ghost"
                    className="h-12 w-full cursor-pointer justify-start"
                  >
                    <TagIcon className="mr-2 h-12 w-12" />
                    <span>Categorias</span>
                  </Button>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>

            {/* <SidebarGroupLabel>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  className="w-full cursor-pointer justify-start"
                >
                  <File className="mr-2 h-4 w-12" />
                  <span>Meus uploads</span>
                </Button>
              </DialogTrigger>
            </SidebarGroupLabel> */}

            {/* <SidebarGroupAction>
              <Plus /> <span className="sr-only">Add Project</span>
            </SidebarGroupAction> */}
            {/* <SidebarGroupContent></SidebarGroupContent> */}
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter>
          <div className="flex h-full w-full flex-col justify-center gap-4 rounded-sm border-2 px-4 py-2">
            <div className="text-accent-foreground flex flex-col gap-2">
              <h1 className="ml-2 text-sm">Assinatura?</h1>
              <p className="text-secondary-foreground text-xs">
                Faça sua assinatura agora mesmo para aproveitar todas as
                funcionalidades da plataforma.
              </p>
            </div>
            <Button size="sm" variant="outline" disabled>
              Assinar
            </Button>
            <p className="px-2 text-[10px] text-gray-300">Oferta Especial</p>
          </div>

          <Separator />

          <SidebarMenu className="flex gap-2">
            <SidebarMenuItem className="flex items-center justify-center">
              <SidebarMenuButton asChild>
                <Button
                  variant="ghost"
                  className="w-full cursor-pointer justify-start"
                  onClick={() => {
                    navigate('/settings');
                    sidebar.setOpen(false);
                    sidebar.setOpenMobile(false);
                  }}
                >
                  <UserCircleIcon />
                  {isLoadingProfile ? (
                    <Skeleton className="h-4 w-32" />
                  ) : (
                    <>
                      <span className="transition-colors duration-300 md:block md:text-xs md:font-medium">
                        {profile?.name
                          .split('-')
                          .map(
                            (word) =>
                              word.charAt(0).toUpperCase() + word.slice(1),
                          )
                          .join(' ')}
                      </span>
                    </>
                  )}
                </Button>
              </SidebarMenuButton>
            </SidebarMenuItem>

            <Separator orientation="horizontal" className="h-auto" />
          </SidebarMenu>

          <footer className="flex justify-between">
            <p className="text-xs text-zinc-600">Cycle Finance.</p>
            <p className="text-xs text-zinc-600">
              © {new Date().getFullYear()}, {platformVersion}
            </p>
          </footer>
        </SidebarFooter>
      </Sidebar>

      <StoreCategoriesDialog />
    </Dialog>
  );
}
