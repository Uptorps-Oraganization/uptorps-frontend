import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { AccountTransactionTableRowType } from "@/typesnschemas/types/DataTypes";
import { format } from "date-fns";

export const AccountTransactionTable = () => {
  return (
    <>
      <Table className="border-2">
        <TableHeader>
          <TableRow>
            <TableHead className="table_head_style">TYPE</TableHead>
            <TableHead className="table_head_style">DIRECTION</TableHead>
            <TableHead className="table_head_style">AMOUNT</TableHead>
            <TableHead className="table_head_style">STATUS</TableHead>
            <TableHead className="table_head_style">REFERENCE CODE</TableHead>
            <TableHead className="table_head_style">DATE CREATED</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          <AccountTransactionTableRow
            type={"REFERRAL_BONUS"}
            direction={"CREDIT"}
            amount={"20.00"}
            status={"COMPLETED"}
            reference={"REF-1001"}
            date_created={"2025-01-15T08:40:00Z"}
          />

          <AccountTransactionTableRow
            type={"REFERRAL_BONUS"}
            direction={"CREDIT"}
            amount={"20.00"}
            status={"PENDING"}
            reference={"REF-1001"}
            date_created={"2025-01-15T08:40:00Z"}
          />

          <AccountTransactionTableRow
            type={"REFERRAL_BONUS"}
            direction={"CREDIT"}
            amount={"20.00"}
            status={"FAILED"}
            reference={"REF-1001"}
            date_created={"2025-01-15T08:40:00Z"}
          />
        </TableBody>
      </Table>
    </>
  );
};

export const AccountTransactionTableRow = (props: AccountTransactionTableRowType) => {
  const formattedDate = format(props.date_created, "do MMMM, yyyy 'at' h:mm a");

  return (
    <>
      <TableRow>
        <TableCell className="table_cell_centered">{props.type}</TableCell>
        <TableCell className="table_cell_centered">{props.direction}</TableCell>
        <TableCell className="table_cell_centered">{props.amount}</TableCell>
        <TableCell className="table_cell_centered">
          {props.status == "COMPLETED" && <Badge className="badge_in_table text-green-600 bg-green-600/10">COMPLETED</Badge>}
          {props.status == "PENDING" && <Badge className="badge_in_table text-amber-500 bg-amber-500/10">PENDING</Badge>}
          {props.status == "FAILED" && <span className="badge_in_table text-destructive bg-destructive/10">FAILED</span>}
        </TableCell>
        <TableCell className="table_cell_centered">{props.reference}</TableCell>
        <TableCell className="table_cell_centered">{formattedDate}</TableCell>
      </TableRow>
    </>
  );
};
