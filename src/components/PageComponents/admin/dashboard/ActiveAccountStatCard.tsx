import { Label, PolarRadiusAxis, RadialBar, RadialBarChart } from "recharts";

import { useGetUsersStats } from "@/api/requests/auth";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { SpinnerWheel } from "@/components/ui/spinner";
import { BadgeLink } from "../../sharedcomponents/BadgeLink";

const chartConfig = {
  students: {
    label: "students",
    color: "var(--color-green-600)",
  },
  teachers: {
    label: "teachers",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function ActiveAccountStatCard() {
  const { data, isLoading } = useGetUsersStats();

  const chartData = data?.["stats"] && [{ students: data?.["stats"]["total_students"], teachers: data?.["stats"]["total_teachers"] }];

  const totalAccounts = data?.["stats"] && chartData[0].students + chartData[0].teachers;

  return (
    <Card className="flex flex-col">
      <CardHeader className="border-b">
        <CardTitle>Accounts</CardTitle>
        <CardDescription>Total Accounts: {totalAccounts?.toLocaleString()}</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center items-center">
        {isLoading && (
          <div className="flex flex-col items-center gap-2">
            <SpinnerWheel className="size-6" />
            <span className="text-sm">loading accounts chart.........</span>
          </div>
        )}

        {data && (
          <ChartContainer config={chartConfig} className="mx-auto aspect-square w-full max-w-62.5 max-h-45">
            <RadialBarChart data={chartData} endAngle={180} innerRadius={80} outerRadius={120} cy="80%">
              <RadialBar dataKey="teachers" stackId="a" fill="var(--color-teachers)" className="stroke-transparent stroke-2" />
              <RadialBar dataKey="students" stackId="a" fill="var(--color-students)" className="stroke-transparent stroke-2" />

              <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" hideLabel />} />

              <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
                <Label
                  content={({ viewBox }) => {
                    if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                      return (
                        <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle">
                          <tspan x={viewBox.cx} y={(viewBox.cy || 0) - 16} className="tabular-nums fill-foreground text-2xl font-bold">
                            {totalAccounts?.toLocaleString()}
                          </tspan>
                          <tspan x={viewBox.cx} y={(viewBox.cy || 0) + 4} className="fill-muted-foreground">
                            Total Accounts
                          </tspan>
                        </text>
                      );
                    }
                  }}
                />
              </PolarRadiusAxis>
            </RadialBarChart>
          </ChartContainer>
        )}
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <BadgeLink title={"Go to Account Management"} iconSize={18} link={"/adminpage/accountmanagement"} style={"p-0"} />

        {/*  <div className="flex gap-2 leading-none font-medium">
          Trending up by 2.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">Showing overall active accounts</div>
    */}
      </CardFooter>
    </Card>
  );
}
