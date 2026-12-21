import { ActiveAccountStatCard } from "@/components/PageComponents/admin/dashboard/ActiveAccountStatCard";
import { RevenueChartCard } from "@/components/PageComponents/admin/dashboard/RevenueChartCard";
import { RevenueStatCard } from "@/components/PageComponents/sharedcomponents/RevenueStatCard";
import { UserStatCard } from "@/components/PageComponents/sharedcomponents/UserStatCard";
import { BanknoteArrowDownIcon, CircleUserRoundIcon, DollarSignIcon, SquareUserRoundIcon, UsersIcon } from "@animateicons/react/lucide";

export const AdminDashboard = () => {
  return (
    <>
      <div className="p-1 pt-2 pb-10 space-y-6">
        <section className="px-2 md:px-4">
          <p className="font-semibold">Account Statistics</p>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
            <UserStatCard title={"Total Users"} figure={10345} trendicon={UsersIcon} overallcomment={"Total for the last 6 months: 3,345 (3k)"} />

            <UserStatCard title={"Total Learners"} figure={10000} trendicon={CircleUserRoundIcon} overallcomment={"Learners for the last 6 months: 1,453"} />

            <UserStatCard title={"Total Tutors"} figure={345} trendicon={SquareUserRoundIcon} overallcomment={"Tutors for the last 6 months: 45"} />
          </div>
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Revenue Statistics</p>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
            <RevenueStatCard title={"Overall Revenue"} amount={100200} trendicon={DollarSignIcon} overallcomment={"All time revenue generated"} />

            <RevenueStatCard title={"Recent Revenue"} amount={20265} trendicon={DollarSignIcon} overallcomment={"Revenue for the last 6 months"} />

            <RevenueStatCard title={"Total Payouts"} amount={40200} trendicon={BanknoteArrowDownIcon} overallcomment={"All time successful payouts"} />
          </div>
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
