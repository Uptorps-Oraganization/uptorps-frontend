import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useIconHover } from "@animateicons/react";
import { ArrowUpRight } from "@animateicons/react/lucide";
import { useNavigate } from "react-router";

import { Badge } from "@/components/ui/badge";
import type { AccountDetailTableRowType } from "@/typesnschemas/types/DataTypes";
import { UserProfileImg } from "../../sharedcomponents/UserProfileImg";

export const AccountDetailTable = () => {
  return (
    <>
      <Table className="border-2">
        <TableHeader>
          <TableRow>
            <TableHead className="table_head_style">USER</TableHead>
            <TableHead className="table_head_style">ROLE</TableHead>
            <TableHead className="table_head_style">STATUS</TableHead>
            <TableHead className="table_head_style">DATE JOINED</TableHead>
            <TableHead className="table_head_style">LAST ACTIVE DATE</TableHead>
            <TableHead className="table_head_style">ACTION</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          <AccountUserDetailRow
            username="Kweku Boateng"
            email="kwekuaboagye@gmail.com"
            profileImgUrl="https://api.dicebear.com/10.x/micah/svg?backgroundColor=e3d2b4&baseColor=d8b48c,c19a70,a37e58&hairColor=5a3d28,6b4f35,7d6047&shirtColor=8a6a48,9c7c58&eyebrowsColor=3f2d1e&eyesColor=3f2d1e&mouthColor=3f2d1e&facialHairColor=3f2d1e&eyeShadowColor=f0e2cc&glassesColor=3f2d1e&earringColor=8a6a48&mouthVariant=frown,nervous,pucker,sad,smile,smirk&seed=4t9tlzqh"
            role="ADMIN"
            activeStatus="active"
            dateJoined="2018-11-29"
            lastDateActive="2018-11-29"
          />

          <AccountUserDetailRow
            username="Jessica Annum Doe"
            email="jessicannum@gmail.com"
            profileImgUrl="https://api.dicebear.com/10.x/lorelei/svg?backgroundColor=d6bd97&skinColor=e9d3b0&hairColor=4a3526&outlineColor=4a3526&eyebrowsColor=4a3526&eyesColor=4a3526&noseColor=4a3526&mouthColor=4a3526&frecklesColor=4a3526&glassesColor=4a3526&earringsColor=4a3526&hairAccessoriesColor=4a3526&seed=62tesywc"
            role="STUDENT"
            activeStatus="active"
            dateJoined="2018-11-29"
            lastDateActive="2018-11-29"
          />

          <AccountUserDetailRow
            username="Eric Ashun"
            email="ericashun@gmail.com"
            profileImgUrl="https://api.dicebear.com/10.x/lorelei/svg?backgroundColor=e8f3f0&skinColor=cfe4de&hairColor=0f3d38&outlineColor=0f3d38&eyebrowsColor=0f3d38&eyesColor=0f3d38&noseColor=0f3d38&mouthColor=0f3d38&frecklesColor=0f3d38&glassesColor=0f3d38&earringsColor=0f3d38&hairAccessoriesColor=0f3d38&flip=horizontal&seed=9fshn2vk"
            role="TEACHER"
            activeStatus="inactive"
            dateJoined="2018-11-29"
            lastDateActive="2018-11-29"
          />
        </TableBody>
      </Table>
    </>
  );
};

export const AccountUserDetailRow = (props: AccountDetailTableRowType) => {
  const navigate = useNavigate();
  const { ref, triggerProps } = useIconHover({ trigger: "hover" });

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
          {props.role == "ADMIN" && <Badge className="role_badge_in_table text-amber-600 bg-amber-600/10">Admin</Badge>}
        </TableCell>
        <TableCell className="table_cell_centered">
          {props.activeStatus == "active" ? (
            <Badge className="badge_in_table text-green-600 bg-green-600/10">ACTIVE</Badge>
          ) : (
            <Badge className="badge_in_table text-destructive bg-destructive/10">INACTIVE</Badge>
          )}
        </TableCell>
        <TableCell className="table_cell_centered">{props.dateJoined}</TableCell>
        <TableCell className="table_cell_centered">{props.lastDateActive}</TableCell>
        <TableCell className="table_cell_centered">
          <Button onClick={() => navigate("/adminpage/extras/activity/ebd55528-7467-4cc7-815b-7de54c9cf1ff")} size="icon" variant="outline" {...triggerProps}>
            <ArrowUpRight className="size-4!" ref={ref} />
          </Button>
        </TableCell>
      </TableRow>
    </>
  );
};
