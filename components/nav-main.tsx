"use client";

import { ChevronRight, type LucideIcon } from "lucide-react";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
// import { isActiveFor } from "@/lib/hephaestus-utils/is-active-for";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavMain({
  items,
  ...props
}: {
  items: {
    title: string;
    url: string;
    icon?: LucideIcon | React.ComponentType<{ className?: string }>;
    isActive?: boolean;
    items?: {
      title: string;
      url: string;
    }[];
  }[];
} & React.ComponentPropsWithoutRef<typeof SidebarGroup>) {
  const pathname = usePathname() || "/";

  return (
    <SidebarGroup {...props}>
      <SidebarMenu>
        {items.map((item) => (
          <Collapsible
            key={item.title}
            asChild
            defaultOpen={
              pathname.includes(item?.title.toString()?.toLowerCase()) || false
            }
            className="group/collapsible"
          >
            <SidebarMenuItem>
              <CollapsibleTrigger asChild>
                {item?.url.length > 2 ? (
                  <Link href={item.url} prefetch>
                    <SidebarMenuButton
                      tooltip={item.title}
                      isActive={false}
                      className="data-[active=true]:bg-[#F6F8FF] data-[active=true]:text-brand-primary "
                    >
                      {item.icon && <item.icon />}

                      <span>{item.title}</span>

                      {item?.items && (
                        <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                      )}
                    </SidebarMenuButton>
                  </Link>
                ) : (
                  <SidebarMenuButton
                    tooltip={item.title}
                    isActive={false}
                    className="data-[active=true]:bg-[#F6F8FF] data-[active=true]:text-brand-primary "
                  >
                    {item.icon && <item.icon />}

                    <span>{item.title}</span>

                    {item?.items && (
                      <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
                    )}
                  </SidebarMenuButton>
                )}
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.items?.map((subItem) => (
                    <SidebarMenuSubItem key={subItem.title}>
                      <SidebarMenuSubButton asChild isActive={false}>
                        <Link href={subItem.url} prefetch>
                          <span>{subItem.title}</span>
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </SidebarMenuItem>
          </Collapsible>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
