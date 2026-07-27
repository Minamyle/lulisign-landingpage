"use client";

import { IconTemperatureMinus, type Icon } from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
// import { isActiveFor } from "@/lib/hephaestus-utils/is-active-for";

export function NavMain2({
  items,
  ...props
}: {
  items: {
    title: string;
    url: string;
    icon?: Icon | React.ComponentType<{ className?: string }>;
  }[];
} & React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
  //   const pathname = usePathname() || "/";

  return (
    <SidebarGroup {...props}>
      <SidebarGroupContent className="flex flex-col bg-white">
        <SidebarMenu>
          {items.map((item, index) => {
            const isActive = index === 0;
            const baseClasses =
              "flex items-center gap-2 px-2 py-2 rounded-md text-sm font-normal transition-colors";
            const activeClasses = "bg-[#F6F8FF] text-brand-primary font-medium";
            const inactiveClasses = "text-[#171717] hover:bg-slate-50";
            const isExternal = /^https?:\/\//i.test(item.url);

            const content = (
              <>
                {item.icon && (
                  <item.icon className="w-4 h-4" aria-hidden="true" />
                )}
                <span className="text-sm font-normal">{item.title}</span>
              </>
            );

            return (
              <SidebarMenuItem key={item.title}>
                {isExternal ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={item.title}
                    className={`${baseClasses} ${
                      isActive ? activeClasses : inactiveClasses
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    prefetch
                    href={item.url}
                    title={item.title}
                    className={`${baseClasses} ${
                      isActive ? activeClasses : inactiveClasses
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {content}
                  </Link>
                )}
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
