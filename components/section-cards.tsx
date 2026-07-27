"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { IconTrendingDown, IconTrendingUp } from "@tabler/icons-react";
import { Inter } from "next/font/google";
import { JSX } from "react";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

type CardItem = {
  id: string;
  cardClass?: string;
  descriptionLabel: string;
  descriptionColorClass?: string;
  value: string | number | undefined;
  badge?: {
    direction: "up" | "down";
    text: string | undefined;
  } | null;
  footerMain?: string | null;
  footerMainIcon?: "up" | "down" | null;
  footerSub?: string | null;
};

export default function SectionCards(): JSX.Element {
  const isLoading = false;

  const cards: CardItem[] = [
    {
      id: "documents",
      cardClass: "@container/card w-full bg-white ",
      descriptionLabel: "Documents Created",
      descriptionColorClass: "bg-[#274bff]",
      value: 10,
      footerMain: "Trending up this month",
      footerMainIcon: "up",
      footerSub: "in the last 6 months",
    },
    {
      id: "pending",
      cardClass: "@container/card",
      descriptionLabel: "Pending Signatures",
      descriptionColorClass: "bg-[#FFB700]",
      value: 5,
      badge: {
        direction: "down",
        text: "80%",
      },
      footerMain: "More documents are being signed",
      footerMainIcon: "down",
      footerSub: "in the last 6 months",
    },
    {
      id: "completed",
      cardClass: "@container/card",
      descriptionLabel: "Completed",
      descriptionColorClass: "bg-[#16A34A]",
      value: 10,
      badge: {
        direction: "up",
        text: "10%",
      },
      footerMain: "Steady performance increase",
      footerMainIcon: "up",
      footerSub: "Engagement exceed targets",
    },
  ];

  return (
    <div
      aria-busy={isLoading}
      className="*:data-[slot=card]:white   *:data-[slot=card]:border-none *:data-[slot=card]:shadow-none *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card grid grid-cols-1 gap-4 px-4 *:data-[slot=card]:bg-linear-to-t lg:px-6 @xl/main:grid-cols-3 @5xl/main:grid-cols-3"
    >
      {cards.map((c) => {
        const FooterIcon =
          c.footerMainIcon === "up" ? IconTrendingUp : IconTrendingDown;
        const BadgeIcon =
          c.badge?.direction === "up" ? IconTrendingUp : IconTrendingDown;

        return (
          <Card className={c.cardClass} key={c.id}>
            <CardHeader>
              {/* Description */}
              <CardDescription className="flex space-x-2 items-center-safe">
                <span className="sr-only">{c.descriptionLabel}</span>

                <span
                  aria-hidden="true"
                  className={`size-4 rounded ${
                    c.descriptionColorClass ?? "bg-(--brand-b900)"
                  } ${isLoading ? "animate-shimmer bg-gray-300!" : ""}`}
                />

                <span
                  className={`${inter.className} text-sm text-(--brand-grey200) ${
                    isLoading
                      ? "animate-shimmer bg-gray-300! text-transparent w-32 rounded"
                      : ""
                  }`}
                >
                  {isLoading ? "Loading label" : c.descriptionLabel}
                </span>
              </CardDescription>

              {/* Value */}
              <CardTitle
                className={`text-2xl text-start font-semibold font-inter text-[#171717] tabular-nums @[250px]/card:text-3xl ${
                  isLoading
                    ? "animate-shimmer bg-gray-300!  text-transparent h-8 w-14 rounded"
                    : ""
                }`}
              >
                {isLoading ? " " : c.value}
              </CardTitle>

              {/* Badge */}
              {c.badge ? (
                <CardAction>
                  <Badge
                    variant="outline"
                    className={`font-semibold text-black ${
                      isLoading
                        ? "animate-shimmer bg-gray-300! text-transparent w-16 h-6 rounded"
                        : ""
                    }`}
                  >
                    {!isLoading && BadgeIcon && <BadgeIcon className="mr-1" />}
                    {isLoading ? " " : c.badge.text}
                  </Badge>
                </CardAction>
              ) : null}
            </CardHeader>

            {/* Footer */}
            <CardFooter className="flex-col items-start gap-1.5 text-sm">
              {c.footerMain ? (
                <div
                  className={`flex gap-2 font-medium font-inter w-full ${
                    isLoading
                      ? "animate-shimmer bg-gray-300! text-transparent h-4 w-full rounded"
                      : "text-(--brand-Nblack)"
                  }`}
                >
                  {isLoading ? " " : c.footerMain}
                  {!isLoading && c.footerMainIcon ? (
                    <FooterIcon className="size-4 ml-auto" />
                  ) : null}
                </div>
              ) : null}

              {c.footerSub ? (
                <div
                  className={`${
                    isLoading
                      ? "animate-shimmer bg-gray-300! text-transparent h-3 w-40 rounded"
                      : "text-muted-foreground"
                  }`}
                >
                  {isLoading ? " " : c.footerSub}
                </div>
              ) : null}
            </CardFooter>
          </Card>
        );
      })}
    </div>
  );
}
