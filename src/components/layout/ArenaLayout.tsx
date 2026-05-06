import React from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { 
  LayoutDashboard, 
  Target, 
  Trophy, 
  Menu,
  Terminal,
  LogOut,
  User as UserIcon
} from "lucide-react";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarFooter, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
const NAV_ITEMS = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Missions", path: "/missions", icon: Target },
  { name: "Leaderboard", path: "/leaderboard", icon: Trophy },
];
export function ArenaLayout() {
  const location = useLocation();
  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar className="border-r border-white/5 bg-black/80">
        <SidebarHeader className="p-6 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="size-8 bg-primary rounded-lg flex items-center justify-center shadow-cyan-glow">
              <Terminal className="size-5 text-black" />
            </div>
            <span className="font-bold tracking-tight text-xl text-glow-cyan">ARENA</span>
          </div>
        </SidebarHeader>
        <SidebarContent className="p-4">
          <SidebarMenu>
            {NAV_ITEMS.map((item) => (
              <SidebarMenuItem key={item.path}>
                <SidebarMenuButton 
                  asChild 
                  isActive={location.pathname === item.path}
                  className={cn(
                    "w-full px-4 py-3 rounded-xl transition-all duration-200 mb-1",
                    location.pathname === item.path 
                      ? "bg-primary/10 text-primary border border-primary/20" 
                      : "hover:bg-white/5 text-muted-foreground hover:text-white"
                  )}
                >
                  <Link to={item.path} className="flex items-center gap-3">
                    <item.icon className="size-5" />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-4 border-t border-white/5">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton className="w-full text-muted-foreground hover:text-red-400">
                <Link to="/" className="flex items-center gap-3">
                  <LogOut className="size-5" />
                  <span>Déconnexion</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="bg-background">
        <header className="h-16 border-b border-white/5 flex items-center px-4 md:px-8 justify-between lg:hidden">
          <SidebarTrigger />
          <div className="size-8 rounded-full bg-muted flex items-center justify-center">
            <UserIcon className="size-4" />
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}