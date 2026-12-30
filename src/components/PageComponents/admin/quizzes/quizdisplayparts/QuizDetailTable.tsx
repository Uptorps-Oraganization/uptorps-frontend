import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAdminQuizStore } from "@/statemanagers/admin/AdminQuizStore";
import type { QuizDetailTableRowType } from "@/typesnschemas/types/DataTypes";
import { useIconHover } from "@animateicons/react";
import { Edit02Icon, Settings02Icon } from "@animateicons/react/huge";
import { EllipsisIcon, ListOrderedIcon, Trash2Icon } from "@animateicons/react/lucide";
import { useNavigate } from "react-router";

export const QuizDetailTable = () => {
  return (
    <>
      <Table className="border-2">
        <TableHeader>
          <TableRow>
            <TableHead className="table_head_style">TITLE</TableHead>
            <TableHead className="table_head_style">DESCRIPTION</TableHead>
            <TableHead className="table_head_style">COST TYPE</TableHead>
            <TableHead className="table_head_style">DATE CREATED</TableHead>
            <TableHead className="table_head_style">ACTION</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          <QuizDetailTableRow title={"Lucky Quiz 1"} description={"A quiz for lucky people 1"} is_paid={false} date_created={"2026-10-11"} />

          <QuizDetailTableRow title={"Lucky Quiz 2"} description={"A quiz for lucky people 2"} is_paid={true} date_created={"2026-10-11"} />
        </TableBody>
      </Table>
    </>
  );
};

const QuizDetailTableRow = (props: QuizDetailTableRowType) => {
  return (
    <>
      <TableRow>
        <TableCell className="table_cell_centered">{props.title}</TableCell>
        <TableCell className="table_cell_centered">{props.description}</TableCell>
        <TableCell className="table_cell_centered">
          {!props.is_paid && <span className="badge_in_table text-teal-500 bg-teal-500/10">FREE</span>}
          {props.is_paid && <span className="badge_in_table text-green-600 bg-green-600/10">PAID</span>}
        </TableCell>
        <TableCell className="table_cell_centered">{props.date_created}</TableCell>
        <TableCell className="table_cell_centered">
          <QuizTableActionMenu />
        </TableCell>
      </TableRow>
    </>
  );
};

const triggerConfig = [
  { icon: "viewDetail", trigger: "hover" },
  { icon: "editQuiz", trigger: "hover" },
  { icon: "viewQuestion", trigger: "hover" },
  { icon: "deleteQuiz", trigger: "hover" },
] as const;

const QuizTableActionMenu = () => {
  const navigate = useNavigate();
  const { setQuizDetailDialogOpen, setQuizEditDialogOpen, setQuizDeletionDialogOpen } = useAdminQuizStore();

  const {
    icon: { viewDetail, editQuiz, viewQuestion, deleteQuiz },
    trigger,
  } = useIconHover({ trigger: triggerConfig });

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button size="icon" variant="outline">
              <EllipsisIcon />
            </Button>
          }
        />
        <DropdownMenuContent className="w-fit">
          <DropdownMenuGroup>
            <DropdownMenuLabel>Quiz Action</DropdownMenuLabel>

            <DropdownMenuItem className="text-amber-400" onClick={() => navigate("/adminpage/extras/quizzes/2d8d44d7-7c5d-4bd7-bf96-1f1d51547ce1")} {...trigger}>
              <ListOrderedIcon className="size-4!" {...viewQuestion} /> Quiz Questions
            </DropdownMenuItem>

            <DropdownMenuItem onClick={setQuizEditDialogOpen} {...trigger}>
              <Edit02Icon className="size-4!" {...editQuiz} /> Edit Quiz
            </DropdownMenuItem>

            <DropdownMenuItem onClick={setQuizDetailDialogOpen} {...trigger}>
              <Settings02Icon className="size-4!" {...viewDetail} /> Properties
            </DropdownMenuItem>
          </DropdownMenuGroup>

          <DropdownMenuSeparator />

          <DropdownMenuItem variant="destructive" onClick={setQuizDeletionDialogOpen} {...trigger}>
            <Trash2Icon {...deleteQuiz} /> Delete Quiz
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
