import { useGetUsersStats } from "@/api/requests/auth";
import { useRevenueStats } from "@/api/requests/wallet";
import { ActiveAccountStatCard } from "@/components/PageComponents/admin/dashboard/ActiveAccountStatCard";
import { RevenueChartCard } from "@/components/PageComponents/admin/dashboard/RevenueChartCard";
import { RevenueStatCard } from "@/components/PageComponents/sharedcomponents/RevenueStatCard";
import { StatsCard } from "@/components/PageComponents/sharedcomponents/StatsCard";
import { StatsCardSkeleton } from "@/components/PageComponents/sharedcomponents/StatsCardSkeleton";
import { BanknoteArrowDownIcon, CircleUserRoundIcon, DollarSignIcon, SquareUserRoundIcon, UsersIcon } from "@animateicons/react/lucide";

export const AdminDashboard = () => {
  const { data: UsersStatsData, isLoading: UserStatsLoading } = useGetUsersStats();
  const { data: RevenueStatsData, isLoading: RevenueStatsLoading } = useRevenueStats();

  return (
    <>
      <div className="p-1 pt-2 pb-10 space-y-6">
        <section className="px-2 md:px-4">
          <p className="font-semibold">Account Statistics</p>

          {UserStatsLoading && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
              {Array.from({ length: 3 }).map((_, index) => (
                <StatsCardSkeleton key={index} />
              ))}
            </div>
          )}

          {UsersStatsData && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
              <StatsCard title={"Total Accounts"} figure={UsersStatsData.stats["total_users"]} trendicon={UsersIcon} />

              <StatsCard title={"Total Students"} figure={UsersStatsData.stats["total_students"]} trendicon={CircleUserRoundIcon} />

              <StatsCard title={"Total Teachers"} figure={UsersStatsData.stats["total_teachers"]} trendicon={SquareUserRoundIcon} />
            </div>
          )}
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Revenue Statistics</p>

          {RevenueStatsLoading && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
              {Array.from({ length: 3 }).map((_, index) => (
                <StatsCardSkeleton key={index} />
              ))}
            </div>
          )}

          {RevenueStatsData && (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
              <RevenueStatCard title={"Overall Revenue"} amount={RevenueStatsData.stats["total_revenue"]} trendicon={DollarSignIcon} />

              <RevenueStatCard title={"Recent Revenue"} amount={RevenueStatsData.stats["recent_revenue"]} trendicon={DollarSignIcon} />

              <RevenueStatCard title={"Total Payouts"} amount={RevenueStatsData.stats["total_payouts"]} trendicon={BanknoteArrowDownIcon} />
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
