import { CartesianGrid, Dot, LabelList, Line, LineChart } from "recharts";

import { useRevenueMetrics } from "@/api/requests/wallet";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { SpinnerWheel } from "@/components/ui/spinner";
import { BadgeLink } from "../../sharedcomponents/BadgeLink";

const chartConfig = {
  revenue: {
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const revenueColors = ["var(--color-green-900)", "var(--color-green-800)", "var(--color-green-700)", "var(--color-green-600)", "var(--color-green-500)", "var(--color-green-400)"];

export function RevenueChartCard() {
  const { data, isLoading } = useRevenueMetrics();

  const chartData =
    data?.["metrics"] &&
    (data["metrics"] as Array<{ month: string; revenue: number | string }>).map((metric, index) => {
      return {
        month: metric.month,
        revenue: Number(metric.revenue),
        fill: revenueColors[index],
      };
    });

  return (
    <Card>
      <CardHeader className="border-b">
        <CardTitle>Revenue</CardTitle>
        <CardDescription>Revenue generated over the last 6 months</CardDescription>
      </CardHeader>

      <CardContent>
        {isLoading && (
          <div className="flex flex-col items-center gap-2">
            <SpinnerWheel className="size-6" />
            <span className="text-sm">loading revenue chart.........</span>
          </div>
        )}

        {chartData && (
          <ChartContainer config={chartConfig} className="aspect-auto h-45 w-full">
            <LineChart
              accessibilityLayer
              data={chartData}
              margin={{
                top: 24,
                left: 24,
                right: 24,
              }}
            >
              <CartesianGrid horizontal vertical />

              <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />

              <Line
                dataKey="revenue"
                type="linear"
                stroke="var(--color-revenue)"
                strokeWidth={3}
                dot={({ payload, ...props }) => {
                  return <Dot key={payload.month} r={5} cx={props.cx} cy={props.cy} fill={payload.fill} stroke={payload.fill} />;
                }}
              >
                <LabelList position="top" offset={12} className="fill-foreground font-semibold" fontSize={13} dataKey="month" />
              </Line>
            </LineChart>
          </ChartContainer>
        )}
      </CardContent>

      <CardFooter className="flex-col gap-2 text-sm">
        <BadgeLink title={"Go to Revenue"} iconSize={18} link={"/adminpage/finance/revenue"} style={"p-0"} />

        {/*  <div className="flex gap-2 leading-none font-medium">
          Trending up by 5.2% this month <TrendingUp className="size-4" />
        </div>
        <div className="leading-none text-muted-foreground">Showing revenue for the last 6 months</div>
      */}
      </CardFooter>
    </Card>
  );
}
