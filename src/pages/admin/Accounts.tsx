import { useGetUsersStats } from "@/api/requests/authqueries";
import { AccountDisplayCard } from "@/components/PageComponents/admin/accounts/AccountDisplayCard";
import { StatsCardSkeleton } from "@/components/PageComponents/sharedcomponents/StatsCardSkeleton";
import { UserStatCard } from "@/components/PageComponents/sharedcomponents/UserStatCard";
import { Separator } from "@/components/ui/separator";

import { CircleUserRoundIcon, SquareUserRoundIcon, UserCheckIcon, UserLock, UserMinusIcon, UsersIcon } from "@animateicons/react/lucide";

export const AdminUserAccounts = () => {
  const { data, isLoading } = useGetUsersStats();

  return (
    <>
      <div className="p-1 pt-2 pb-10 space-y-6">
        <section className="flex flex-col space-y-2 px-2 md:px-4">
          <p className="font-semibold">User Account Statistics</p>

          {isLoading && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
              {Array.from({ length: 3 }).map((_, index) => (
                <StatsCardSkeleton key={index} />
              ))}
            </div>
          )}

          {data && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
              <UserStatCard title={"Total Accounts"} figure={data.stats["total_users"]} trendicon={UsersIcon} />

              <UserStatCard title={"Total Students"} figure={data.stats["total_students"]} trendicon={CircleUserRoundIcon} />

              <UserStatCard title={"Total Teachers"} figure={data.stats["total_teachers"]} trendicon={SquareUserRoundIcon} />
            </div>
          )}

          <Separator className="h-10" orientation="horizontal" />

          {isLoading && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
              {Array.from({ length: 3 }).map((_, index) => (
                <StatsCardSkeleton key={index} />
              ))}
            </div>
          )}

          {data && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
              <UserStatCard title={"Premium Accounts"} figure={data.stats["premium_accounts"]} trendicon={UserCheckIcon} />

              <UserStatCard title={"Free Accounts"} figure={data.stats["free_accounts"]} trendicon={UserLock} />

              <UserStatCard title={"Suspended Accounts"} figure={data.stats["suspended_accounts"]} trendicon={UserMinusIcon} />
            </div>
          )}
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Account Details & Status</p>

          <div className="w-full md:px-2 pt-2">
            <AccountDisplayCard />
          </div>
        </section>
      </div>
    </>
  );
};
