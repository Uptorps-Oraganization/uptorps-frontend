import { UserProfileImg } from "@/components/PageComponents/sharedcomponents/UserProfileImg";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatAmountToTwoDecimalPlaces } from "@/lib/utils";
import { usePayoutPendingStore } from "@/statemanagers/adminpagestore/PayoutStore";
import type { PayoutPendingTableRowType } from "@/typesnschemas/types/DataTypes";
import { useIconHover } from "@animateicons/react";
import { CancelSquareIcon, CheckmarkSquare01Icon } from "@animateicons/react/huge";
import { EllipsisIcon } from "lucide-react";

export const PayoutPendingDetailTable = () => {
  return (
    <>
      <Table className="border-2">
        <TableHeader>
          <TableRow>
            <TableHead className="table_head_style">USER</TableHead>
            <TableHead className="table_head_style">ROLE</TableHead>
            <TableHead className="table_head_style">AMOUNT (GH₵)</TableHead>
            <TableHead className="table_head_style">METHOD</TableHead>
            <TableHead className="table_head_style">DATE REQUESTED</TableHead>
            <TableHead className="table_head_style">ACTION</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          <PayoutPendingTableRow
            profileImgUrl={
              "https://api.dicebear.com/10.x/micah/svg?backgroundColor=e3d2b4&baseColor=d8b48c,c19a70,a37e58&hairColor=5a3d28,6b4f35,7d6047&shirtColor=8a6a48,9c7c58&eyebrowsColor=3f2d1e&eyesColor=3f2d1e&mouthColor=3f2d1e&facialHairColor=3f2d1e&eyeShadowColor=f0e2cc&glassesColor=3f2d1e&earringColor=8a6a48&mouthVariant=frown,nervous,pucker,sad,smile,smirk&seed=4t9tlzqh"
            }
            username={"Kweku Boateng"}
            email={"kwekuaboagye@gmail.com"}
            role="STUDENT"
            amount={300}
            method={"mobile_money"}
            date_created={"2026-11-23"}
          />

          <PayoutPendingTableRow
            profileImgUrl={
              "https://api.dicebear.com/10.x/lorelei/svg?backgroundColor=e8f3f0&skinColor=cfe4de&hairColor=0f3d38&outlineColor=0f3d38&eyebrowsColor=0f3d38&eyesColor=0f3d38&noseColor=0f3d38&mouthColor=0f3d38&frecklesColor=0f3d38&glassesColor=0f3d38&earringsColor=0f3d38&hairAccessoriesColor=0f3d38&flip=horizontal&seed=9fshn2vk"
            }
            username={"Eric Ashun"}
            email={"ericashun@gmail.com"}
            role="TEACHER"
            amount={100}
            method={"bank_transfer"}
            date_created={"2026-11-23"}
          />
        </TableBody>
      </Table>
    </>
  );
};

export const PayoutPendingTableRow = (props: PayoutPendingTableRowType) => {
  return (
    <>
      <TableRow>
        <TableCell className="table_cell_centered">
          <section className="flex flex-row items-center pl-2 space-x-2">
            <UserProfileImg size="size-10" borderStyle="border-4" headerImgUrl={props.profileImgUrl} altText={"UserImg"} />
            <article className="w-fit flex flex-col text-start">
              <span className="font-semibold text-sm">{props.username}</span>
              <span>{props.email}</span>
            </article>
          </section>
        </TableCell>
        <TableCell className="table_cell_centered">
          {props.role == "STUDENT" && <Badge className="role_badge_in_table text-purple-600 bg-purple-600/10">Student</Badge>}
          {props.role == "TEACHER" && <Badge className="role_badge_in_table text-teal-600 bg-teal-600/10">Teacher</Badge>}
        </TableCell>
        <TableCell className="table_cell_centered">{formatAmountToTwoDecimalPlaces(props.amount)}</TableCell>
        <TableCell className="table_cell_centered">
          {props.method == "mobile_money" && <span className="badge_in_table text-teal-500 bg-slate-500/10">MOBILE MONEY</span>}
          {props.method == "bank_transfer" && <span className="badge_in_table text-lime-500 bg-slate-500/10">BANK TRANSFER</span>}
        </TableCell>
        <TableCell className="table_cell_centered">{props.date_created}</TableCell>
        <TableCell className="table_cell_centered">
          <PayoutPendingActionMenu />
        </TableCell>
      </TableRow>
    </>
  );
};

export const PayoutPendingActionMenu = () => {
  const { setShowApprovePayoutDialog, setShowRejectPayoutDialog } = usePayoutPendingStore();

  const triggerConfig = [
    { icon: "approve", trigger: "hover" },
    { icon: "reject", trigger: "hover" },
  ] as const;

  const {
    icon: { approve, reject },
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
            <DropdownMenuLabel>Payout Approval Action</DropdownMenuLabel>

            <DropdownMenuItem className="text-green-600" onClick={setShowApprovePayoutDialog} {...trigger}>
              <CheckmarkSquare01Icon className="size-4!" {...approve} /> Approve Payout
            </DropdownMenuItem>

            <DropdownMenuItem variant="destructive" onClick={setShowRejectPayoutDialog} {...trigger}>
              <CancelSquareIcon {...reject} /> Reject Payout
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
