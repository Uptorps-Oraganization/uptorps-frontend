import { Label, PolarRadiusAxis, RadialBar, RadialBarChart } from "recharts";

import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";

const chartData = [{ wrong: 1, correct: 9, total: 10 }];

const chartConfig = {
  correct: {
    label: "correct",
    color: "var(--color-green-400)",
  },
  wrong: {
    label: "wrong",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function QuizResultChartDisplay() {
  const resultPercetage = (chartData[0].correct / chartData[0].total) * 100;

  return (
    <ChartContainer config={chartConfig} className="aspect-square w-full max-w-62.5 max-h-45">
      <RadialBarChart data={chartData} startAngle={0} endAngle={360} outerRadius={80} innerRadius={60} cy="50%">
        <RadialBar dataKey="wrong" stackId="a" fill="var(--color-wrong)" className="stroke-transparent stroke-2" />
        <RadialBar dataKey="correct" stackId="a" fill="var(--color-correct)" className="stroke-transparent stroke-2" />

        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" hideLabel />} />

        <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
          <Label
            content={({ viewBox }) => {
              if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                return (
                  <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle">
                    <tspan x={viewBox.cx} y={(viewBox.cy || 0) - 6} className="tabular-nums fill-foreground text-xl font-bold">
                      {resultPercetage.toLocaleString() + "%"}
                    </tspan>
                    <tspan x={viewBox.cx} y={(viewBox.cy || 0) + 14} className="fill-muted-foreground text-[10px]">
                      Perccentage Score
                    </tspan>
                  </text>
                );
              }
            }}
          />
        </PolarRadiusAxis>
      </RadialBarChart>
    </ChartContainer>
  );
}
