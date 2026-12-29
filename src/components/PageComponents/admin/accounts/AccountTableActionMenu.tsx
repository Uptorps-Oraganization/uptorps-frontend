import { Button } from "@/components/ui/button";
import { useIconHover } from "@animateicons/react";
import { ArrowUpRight } from "@animateicons/react/lucide";
import { useState } from "react";
import { useNavigate } from "react-router";
import { DeleteAccountDialog } from "./accountdialogs/DeleteAccountDialog";
import { SuspendAccountDialog } from "./accountdialogs/SuspendAccountDialog";

export const AccountTableActionMenu = () => {
  const navigate = useNavigate();
  const { ref, triggerProps } = useIconHover({ trigger: "hover" });

  const [suspendAccountOpen, setSuspendAccountOpen] = useState(false);
  const [deleteAccoutOpen, setDeleteAccoutOpen] = useState(false);

  return (
    <>
      <Button onClick={() => navigate("/adminpage/extras/activity/ebd55528-7467-4cc7-815b-7de54c9cf1ff")} size="icon" variant="outline" {...triggerProps}>
        <ArrowUpRight className="size-4!" ref={ref} />
      </Button>

      {suspendAccountOpen && <SuspendAccountDialog setState={setSuspendAccountOpen} />}
      {deleteAccoutOpen && <DeleteAccountDialog setState={setDeleteAccoutOpen} />}
    </>
  );
};
