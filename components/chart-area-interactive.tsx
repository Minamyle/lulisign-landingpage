"use client";

import * as React from "react";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useIsMobile } from "@/hooks/use-mobile";
// import { InteractiveChartData } from "@/types";

export const description = "An interactive area chart";

const fallbackChartData = [
  { date: "2024-04-01", templates: 222, documents: 150 },
  { date: "2024-04-02", templates: 97, documents: 180 },
  { date: "2024-04-03", templates: 167, documents: 120 },
  { date: "2024-04-04", templates: 242, documents: 260 },
  { date: "2024-04-05", templates: 373, documents: 290 },
  { date: "2024-04-06", templates: 301, documents: 340 },
  { date: "2024-04-07", templates: 245, documents: 180 },
  { date: "2024-04-08", templates: 409, documents: 320 },
  { date: "2024-04-09", templates: 59, documents: 110 },
  { date: "2024-04-10", templates: 261, documents: 190 },
  { date: "2024-04-11", templates: 327, documents: 350 },
  { date: "2024-04-12", templates: 292, documents: 210 },
  { date: "2024-04-13", templates: 342, documents: 380 },
  { date: "2024-04-14", templates: 137, documents: 220 },
  { date: "2024-04-15", templates: 120, documents: 170 },
  { date: "2024-04-16", templates: 138, documents: 190 },
  { date: "2024-04-17", templates: 446, documents: 360 },
  { date: "2024-04-18", templates: 364, documents: 410 },
  { date: "2024-04-19", templates: 243, documents: 180 },
  { date: "2024-04-20", templates: 89, documents: 150 },
  { date: "2024-04-21", templates: 137, documents: 200 },
  { date: "2024-04-22", templates: 224, documents: 170 },
  { date: "2024-04-23", templates: 138, documents: 230 },
  { date: "2024-04-24", templates: 387, documents: 290 },
  { date: "2024-04-25", templates: 215, documents: 250 },
  { date: "2024-04-26", templates: 75, documents: 130 },
  { date: "2024-04-27", templates: 383, documents: 420 },
  { date: "2024-04-28", templates: 122, documents: 180 },
  { date: "2024-04-29", templates: 315, documents: 240 },
  { date: "2024-04-30", templates: 454, documents: 380 },
  { date: "2024-05-01", templates: 165, documents: 220 },
  { date: "2024-05-02", templates: 293, documents: 310 },
  { date: "2024-05-03", templates: 247, documents: 190 },
  { date: "2024-05-04", templates: 385, documents: 420 },
  { date: "2024-05-05", templates: 481, documents: 390 },
  { date: "2024-05-06", templates: 498, documents: 520 },
  { date: "2024-05-07", templates: 388, documents: 300 },
  { date: "2024-05-08", templates: 149, documents: 210 },
  { date: "2024-05-09", templates: 227, documents: 180 },
  { date: "2024-05-10", templates: 293, documents: 330 },
  { date: "2024-05-11", templates: 335, documents: 270 },
  { date: "2024-05-12", templates: 197, documents: 240 },
  { date: "2024-05-13", templates: 197, documents: 160 },
  { date: "2024-05-14", templates: 448, documents: 490 },
  { date: "2024-05-15", templates: 473, documents: 380 },
  { date: "2024-05-16", templates: 338, documents: 400 },
  { date: "2024-05-17", templates: 499, documents: 420 },
  { date: "2024-05-18", templates: 315, documents: 350 },
  { date: "2024-05-19", templates: 235, documents: 180 },
  { date: "2024-05-20", templates: 177, documents: 230 },
  { date: "2024-05-21", templates: 82, documents: 140 },
  { date: "2024-05-22", templates: 81, documents: 120 },
  { date: "2024-05-23", templates: 252, documents: 290 },
  { date: "2024-05-24", templates: 294, documents: 220 },
  { date: "2024-05-25", templates: 201, documents: 250 },
  { date: "2024-05-26", templates: 213, documents: 170 },
  { date: "2024-05-27", templates: 420, documents: 460 },
  { date: "2024-05-28", templates: 233, documents: 190 },
  { date: "2024-05-29", templates: 78, documents: 130 },
  { date: "2024-05-30", templates: 340, documents: 280 },
  { date: "2024-05-31", templates: 178, documents: 230 },
  { date: "2024-06-01", templates: 178, documents: 200 },
  { date: "2024-06-02", templates: 470, documents: 410 },
  { date: "2024-06-03", templates: 103, documents: 160 },
  { date: "2024-06-04", templates: 439, documents: 380 },
  { date: "2024-06-05", templates: 88, documents: 140 },
  { date: "2024-06-06", templates: 294, documents: 250 },
  { date: "2024-06-07", templates: 323, documents: 370 },
  { date: "2024-06-08", templates: 385, documents: 320 },
  { date: "2024-06-09", templates: 438, documents: 480 },
  { date: "2024-06-10", templates: 155, documents: 200 },
  { date: "2024-06-11", templates: 92, documents: 150 },
  { date: "2024-06-12", templates: 492, documents: 420 },
  { date: "2024-06-13", templates: 81, documents: 130 },
  { date: "2024-06-14", templates: 426, documents: 380 },
  { date: "2024-06-15", templates: 307, documents: 350 },
  { date: "2024-06-16", templates: 371, documents: 310 },
  { date: "2024-06-17", templates: 475, documents: 520 },
  { date: "2024-06-18", templates: 107, documents: 170 },
  { date: "2024-06-19", templates: 341, documents: 290 },
  { date: "2024-06-20", templates: 408, documents: 450 },
  { date: "2024-06-21", templates: 169, documents: 210 },
  { date: "2024-06-22", templates: 317, documents: 270 },
  { date: "2024-06-23", templates: 480, documents: 530 },
  { date: "2024-06-24", templates: 132, documents: 180 },
  { date: "2024-06-25", templates: 141, documents: 190 },
  { date: "2024-06-26", templates: 434, documents: 380 },
  { date: "2024-06-27", templates: 448, documents: 490 },
  { date: "2024-06-28", templates: 149, documents: 200 },
  { date: "2024-06-29", templates: 103, documents: 160 },
  { date: "2024-06-30", templates: 446, documents: 400 },
];

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  desktop: {
    label: "Documents",
    color: "var(--color-desktop)",
  },
  mobile: {
    label: "Templates",
    color: "var(--color-mobile)",
  },
} satisfies ChartConfig;

const TIME_RANGE_LABELS: Record<string, string> = {
  "90d": "Last 3 months",
  "30d": "Last 30 days",
  "7d": "Last 7 days",
};

export function ChartAreaInteractive() {
  const isMobile = useIsMobile();
  const [timeRange, setTimeRange] = React.useState<any>("90d");

  React.useEffect(() => {
    if (isMobile) {
      setTimeRange("7d");
    }
  }, [isMobile]);

  const filteredData = fallbackChartData.filter((item) => {
    const date = new Date(item.date);
    const referenceDate = new Date("2024-06-30");
    let daysToSubtract = 90;
    if (timeRange === "30d") {
      daysToSubtract = 30;
    } else if (timeRange === "7d") {
      daysToSubtract = 7;
    }
    const startDate = new Date(referenceDate);
    startDate.setDate(startDate.getDate() - daysToSubtract);
    return date >= startDate;
  });
  const rangeLabel = TIME_RANGE_LABELS[timeRange] ?? "Last 3 months";

  return (
    <Card className="@container/card border-none">
      <CardHeader>
        <CardTitle className="text-start">Signing Activity</CardTitle>
        <CardDescription>
          <span className="hidden @[540px]/card:block text-start">
            {rangeLabel}
          </span>
          <span className="@[540px]/card:hidden">{rangeLabel}</span>
        </CardDescription>
        <CardAction>
          <ToggleGroup
            type="single"
            value={timeRange}
            onValueChange={setTimeRange}
            variant="outline"
            className="hidden rounded-sm  *:data-[slot=toggle-group-item]:px-4! @[767px]/card:flex"
          >
            <ToggleGroupItem value="90d">Last 3 months</ToggleGroupItem>
            <ToggleGroupItem value="30d">Last 30 days</ToggleGroupItem>
            <ToggleGroupItem value="7d">Last 7 days</ToggleGroupItem>
          </ToggleGroup>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger
              className="flex w-40 **:data-[slot=select-value]:block **:data-[slot=select-value]:truncate @[767px]/card:hidden"
              size="sm"
              aria-label="Select a value"
            >
              <SelectValue placeholder="Last 3 months" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="90d" className="rounded-lg">
                Last 3 months
              </SelectItem>
              <SelectItem value="30d" className="rounded-lg">
                Last 30 days
              </SelectItem>
              <SelectItem value="7d" className="rounded-lg">
                Last 7 days
              </SelectItem>
            </SelectContent>
          </Select>
        </CardAction>
      </CardHeader>
      <CardContent className="px-2 pt-4 sm:px-6 sm:pt-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full chart-container"
        >
          <AreaChart data={filteredData}>
            <defs>
              <linearGradient id="fillDesktop" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#274BFF" stopOpacity={0.9} />
                <stop offset="95%" stopColor="#274BFF1A" stopOpacity={0.1} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    });
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="documents"
              type="natural"
              fill="url(#fillDesktop)"
              stroke="#274BFF"
              stackId="a"
            />
            <Area
              dataKey="templates"
              type="natural"
              fill="url(#fillDesktop)"
              stroke="#3b82f6"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
