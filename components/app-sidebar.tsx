"use client";

import * as React from "react";
import { IconSettings } from "@tabler/icons-react";
import { AudioWaveform, Command, GalleryVerticalEnd, User } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";

import { Icons } from "@/app/components/Icons";
// import AppSidebarHeader from "@/app/components/AppSidebarHeader";
import { NavMain } from "@/components/nav-main";
import { NavMain2 } from "./ui/nav-main2";
import { NavUser } from "@/components/nav-user";
import { AppSidebarHeader } from "./ui/app-sidebar-header";

// Mock Data for Demo
const mockData = {
  user: {
    name: "Luli Admin",
    email: "admin@luli.com",
    avatar: "/avatars/shadcn.jpg",
    role: "Administrator",
  },
  navMain2: [
    {
      title: "Overview",
      url: "#",
      icon: Icons.Overview,
    },
  ],
  navMain: [
    {
      title: "Documents",
      url: "#",
      icon: Icons.DocumentIcon,
      isActive: true,
      items: [
        { title: "Created Documents", url: "#", isActive: true },
        { title: "Library", url: "#" },
        { title: "Trash", url: "#" },
      ],
    },
    {
      title: "Templates",
      url: "#",
      icon: Icons.TemplateIcon,
      items: [{ title: "Created Templates", url: "#" }],
    },
    {
      title: "Contacts",
      url: "#",
      icon: User,
    },
    {
      title: "Integrations & Automation",
      url: "#",
      icon: Icons.AutomationIcon,
    },
  ],
  projects: [
    {
      title: "Notifications",
      url: "#",
      icon: Icons.NotificationIcon,
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "#",
      icon: IconSettings,
      items: [
        { title: "My Profile", url: "#" },
        { title: "Organization", url: "#" },
      ],
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const [user] = React.useState(mockData.user);

  return (
    <Sidebar collapsible="icon" variant="sidebar" {...props} className="p-0">
      <SidebarHeader className="h-[--header-height] flex justify-center px-0 ">
        <AppSidebarHeader />
      </SidebarHeader>

      <SidebarContent className="space-y-1 pt-4 px-2 custom-scrollbar">
        <NavMain2 items={mockData.navMain2} className="p-0" />
        <NavMain items={mockData.navMain} />
        <NavMain2 items={mockData.projects} className="p-0" />
        {/* <NavMain items={mockData.navSecondary} className="mt-auto p-0" /> */}
      </SidebarContent>

      <SidebarFooter className="border-t">
        <NavUser
          user={user}
          // isLoading={false}
        />
      </SidebarFooter>
    </Sidebar>
  );
}
