import { DeleteAccountDialog } from "@/components/PageComponents/admin/accounts/accountdialogs/DeleteAccountDialog";
import { SuspendAccountDialog } from "@/components/PageComponents/admin/accounts/accountdialogs/SuspendAccountDialog";
import { AccountDisplayCard } from "@/components/PageComponents/admin/accounts/AccountDisplayCard";
import { UserStatCard } from "@/components/PageComponents/sharedcomponents/UserStatCard";
import { Separator } from "@/components/ui/separator";
import { useAccountStore } from "@/statemanagers/adminpagestore/AccountStore";

import { CircleUserRoundIcon, SquareUserRoundIcon, UserCheckIcon, UserLock, UserMinusIcon, UsersIcon } from "@animateicons/react/lucide";
import { useEffect } from "react";

export const AdminUserAccounts = () => {
  const { suspendAccountOpen, deleteAccoutOpen, resetAccountStoreState } = useAccountStore();

  useEffect(() => {
    return () => resetAccountStoreState();
  }, [resetAccountStoreState]);

  return (
    <>
      <div className="p-1 pt-2 pb-10 space-y-6">
        <section className="flex flex-col space-y-2 px-2 md:px-4">
          <p className="font-semibold">User Account Statistics</p>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
            <UserStatCard title={"Total Users"} figure={10345} trendicon={UsersIcon} />

            <UserStatCard title={"Total Learners"} figure={10000} trendicon={CircleUserRoundIcon} />

            <UserStatCard title={"Total Tutors"} figure={345} trendicon={SquareUserRoundIcon} />
          </div>

          <Separator className="h-10" orientation="horizontal" />

          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
            <UserStatCard title={"Premium Accounts"} figure={9234} trendicon={UserCheckIcon} />

            <UserStatCard title={"Free Accounts"} figure={1000} trendicon={UserLock} />

            <UserStatCard title={"Suspended Accounts"} figure={345} trendicon={UserMinusIcon} />
          </div>
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Account Details & Status</p>

          <div className="w-full md:px-2 pt-2">
            <AccountDisplayCard />
          </div>
        </section>
      </div>

      {suspendAccountOpen && <SuspendAccountDialog />}
      {deleteAccoutOpen && <DeleteAccountDialog />}
    </>
  );
};
