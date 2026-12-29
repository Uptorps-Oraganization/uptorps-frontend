import { Badge } from "@/components/ui/badge";
import { Card, CardAction, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatFigureAsRaw } from "@/lib/utils";
import type { StatType } from "@/typesnschemas/types/DataTypes";

export const UserStatCard = (props: StatType) => {
  const FieldIcon = props.trendicon;

  return (
    <>
      <Card>
        <CardHeader>
          <CardDescription>{props.title}</CardDescription>
          <CardTitle className="text-2xl font-semibold tabular-nums">{formatFigureAsRaw(props.figure as number)}</CardTitle>
          <CardAction>
            <Badge variant="secondary" className="font-semibold py-3">
              <FieldIcon className="size-4" />
            </Badge>
          </CardAction>
        </CardHeader>
      </Card>
    </>
  );
};
