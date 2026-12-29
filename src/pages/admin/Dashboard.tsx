import { useGetUsersStats } from "@/api/requests/authqueries";
import { ActiveAccountStatCard } from "@/components/PageComponents/admin/dashboard/ActiveAccountStatCard";
import { RevenueChartCard } from "@/components/PageComponents/admin/dashboard/RevenueChartCard";
import { RevenueStatCard } from "@/components/PageComponents/sharedcomponents/RevenueStatCard";
import { StatsCardSkeleton } from "@/components/PageComponents/sharedcomponents/StatsCardSkeleton";
import { UserStatCard } from "@/components/PageComponents/sharedcomponents/UserStatCard";
import { BanknoteArrowDownIcon, CircleUserRoundIcon, DollarSignIcon, SquareUserRoundIcon, UsersIcon } from "@animateicons/react/lucide";

export const AdminDashboard = () => {
  const { data, isLoading } = useGetUsersStats();

  return (
    <>
      <div className="p-1 pt-2 pb-10 space-y-6">
        <section className="px-2 md:px-4">
          <p className="font-semibold">Account Statistics</p>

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
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Revenue Statistics</p>

          {isLoading && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
              {Array.from({ length: 3 }).map((_, index) => (
                <StatsCardSkeleton key={index} />
              ))}
            </div>
          )}

          {data && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
              <RevenueStatCard title={"Overall Revenue"} amount={data.stats["premium_accounts"]} trendicon={DollarSignIcon} />

              <RevenueStatCard title={"Recent Revenue"} amount={data.stats["free_accounts"]} trendicon={DollarSignIcon} />

              <RevenueStatCard title={"Total Payouts"} amount={data.stats["suspended_accounts"]} trendicon={BanknoteArrowDownIcon} />
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 px-2 md:px-4">
          <div>
            <p className="font-semibold">Revenue Metrics</p>

            <div className="pt-2">
              <RevenueChartCard />
            </div>
          </div>

          <div>
            <p className="font-semibold">Accounts Metrics</p>

            <div className="pt-2">
              <ActiveAccountStatCard />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};
