// import { AppSidebar } from "@/components/app-sidebar";
// import { ChartAreaInteractive } from "@/components/chart-area-interactive";
// import { DataTable } from "@/components/data-table";
// import SectionCards from "@/components/section-cards";
// import { SiteHeader } from "@/components/site-header";
// import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

// export default function MainDashboard() {
//   return (
//     <SidebarProvider
//       style={
//         {
//           "--sidebar-width": "calc(var(--spacing) * 72)",
//           "--header-height": "calc(var(--spacing) * 12)",
//         } as React.CSSProperties
//       }
//     >
//       <AppSidebar variant="inset" />
//       <SidebarInset>
//         <SiteHeader />
//         <div className="flex flex-1 flex-col">
//           <div className="@container/main flex flex-1 flex-col gap-2">
//             <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
//               <SectionCards />
//               <div className="px-4 lg:px-6">
//                 <ChartAreaInteractive />
//               </div>
//               <DataTable data={data} />
//             </div>
//           </div>
//         </div>
//       </SidebarInset>
//     </SidebarProvider>
//   );
// }

"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { DataTable } from "@/components/data-table";
import SectionCards from "@/components/section-cards";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function Layout() {
  // const pathname = usePathname();

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset className="">
        <SiteHeader />
        <div className="flex flex-1 flex-col bg-[#F6F6FA] overflow-x-hidden min-h-[calc(100vh-var(--header-height))]">
          <div className="@container/main flex flex-1 flex-col gap-2 overflow-auto max-h-screen custom-scrollbar  ">
            <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
              <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                <SectionCards />
                <div className="px-4 lg:px-6 ">
                  <ChartAreaInteractive />
                </div>
                <div className="px-4 lg:px-6">
                  <DataTable data={mockDocuments} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
export const mockDocuments: any = [
  {
    id: 1,
    dateTime: "2026-05-07T09:15:00Z",
    title: "LuliFiber Service Agreement",
    status: "Done",
    creator: "Victor Chiazam",
  },
  {
    id: 2,
    dateTime: "2026-05-06T14:30:00Z",
    title: "Node Deployment Plan",
    status: "Pending",
    creator: "Amaka Johnson",
  },
  {
    id: 3,
    dateTime: "2026-05-05T11:45:00Z",
    title: "WOW KYC Compliance Report",
    status: "Done",
    creator: "David Peters",
  },
  {
    id: 4,
    dateTime: "2026-05-04T08:20:00Z",
    title: "Engage Analytics Dashboard Specs",
    status: "Pending",
    creator: "Sarah Williams",
  },
  {
    id: 5,
    dateTime: "2026-05-03T17:10:00Z",
    title: "Mesh Network Infrastructure Proposal",
    status: "Done",
    creator: "Michael Brown",
  },
  {
    id: 6,
    dateTime: "2026-05-02T13:05:00Z",
    title: "Decentralized ISP Tokenomics Draft",
    status: "Pending",
    creator: "Sophia Lee",
  },
  {
    id: 7,
    dateTime: "2026-05-01T10:00:00Z",
    title: "AI Self-Healing Network Architecture",
    status: "Done",
    creator: "Daniel Wilson",
  },
  {
    id: 8,
    dateTime: "2026-04-30T15:40:00Z",
    title: "WiFi Captive Portal UI Concepts",
    status: "Pending",
    creator: "Grace Taylor",
  },
  {
    id: 9,
    dateTime: "2026-04-29T19:25:00Z",
    title: "LuliAuth Authentication Flow",
    status: "Done",
    creator: "Emma Davis",
  },
  {
    id: 10,
    dateTime: "2026-04-28T07:50:00Z",
    title: " Reward Distribution Model",
    status: "Pending",
    creator: "Noah Martinez",
  },
  {
    id: 11,
    dateTime: "2026-04-27T12:15:00Z",
    title: "Fiber Expansion Financial Forecast",
    status: "Done",
    creator: "Olivia Harris",
  },
  {
    id: 12,
    dateTime: "2026-04-26T16:45:00Z",
    title: "Offline Worship Presentation System",
    status: "Pending",
    creator: "James Anderson",
  },
];
