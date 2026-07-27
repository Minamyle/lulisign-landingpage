"use client";

import { Icons } from "@/app/components/Icons";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { Nunito } from "next/font/google";
const nunito = Nunito({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-nunito",
});
export function AppSidebarHeader() {
  return (
    <SidebarMenu className="border-b border-[#F6F6F6]  px-2 ">
      <SidebarMenuItem className="data-[state=open]:bg-white -mt-1">
        <SidebarMenuButton
          size="lg"
          className="data-[state=open]:bg-white p-2 hover:bg-white  data-[state=open]:text-sidebar-accent-foreground"
        >
          <div className="bg-brand-b900  text-sidebar-primary-foreground flex aspect-square size-6 items-center justify-center rounded-[5px]">
            <Icons.Logo2 className="size-[15px]" />
          </div>
          <div
            className={`grid flex-1 text-left text-lg font-[505] ${nunito.className}`}
          >
            Lulisign
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
