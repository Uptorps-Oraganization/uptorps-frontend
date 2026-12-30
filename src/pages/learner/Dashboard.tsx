import { PendingCourseCard } from "@/components/PageComponents/learner/courses/PendingCourseCard";
import { RecentActivityCard } from "@/components/PageComponents/learner/dashboard/RecentActivityCard";
import { ReferralNetworkCard } from "@/components/PageComponents/learner/dashboard/ReferralNetworkCard";
import { PendingQuizCard } from "@/components/PageComponents/learner/quizzes/PendingQuizCard";
import { BadgeLink } from "@/components/PageComponents/sharedcomponents/BadgeLink";
import { RevenueStatCard } from "@/components/PageComponents/sharedcomponents/RevenueStatCard";
import { StatsCard } from "@/components/PageComponents/sharedcomponents/StatsCard";
import { Separator } from "@/components/ui/separator";
import { pendingQuizzes } from "@/lib/data";
import { ArrowRight02Icon } from "@animateicons/react/huge";
import { BrainIcon, CoinsIcon, GraduationCapIcon, UserGroupIcon, WalletIcon } from "@animateicons/react/lucide";

export const LearnerDashboard = () => {
  return (
    <>
      <div className="p-1 pt-2 pb-10 space-y-6">
        <section className="flex flex-col space-y-2 px-2 md:px-4">
          <p className="font-semibold">User Activity Overview</p>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
            <RevenueStatCard title={"Total Earnings"} amount={1200} trendicon={CoinsIcon} />

            <RevenueStatCard title={"Wallet Balance"} amount={1000} trendicon={WalletIcon} />

            <RevenueStatCard title={"Referral Earnings"} amount={120} trendicon={CoinsIcon} />
          </div>

          <Separator className="h-10" orientation="horizontal" />

          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
            <StatsCard title={"Completed Quizzes"} figure={15} trendicon={BrainIcon} />

            <StatsCard title={"Enrolled Courses"} figure={10} trendicon={GraduationCapIcon} />

            <StatsCard title={"Referrals Count"} figure={35} trendicon={UserGroupIcon} />
          </div>
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Pending Quiz Attempt</p>
          <span className="text-xs">Showing recent 3</span>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-2 pt-2">
            {[...pendingQuizzes]
              .reverse()
              .map(
                ({ title, description, timing, remainingTime, numbOfAnsweredQuestions, numbOfQuestions }, index) =>
                  index < 3 && (
                    <PendingQuizCard
                      key={index}
                      title={title}
                      description={description}
                      timing={timing}
                      numbOfQuestions={numbOfQuestions}
                      remainingTime={remainingTime}
                      numbOfAnsweredQuestions={numbOfAnsweredQuestions}
                    />
                  ),
              )}
          </div>

          <div className="flex flex-row justify-center pt-2">
            <BadgeLink title={"Go to Quizzes"} icon={ArrowRight02Icon} iconSize={18} link={"/userpage/learneractionpage/quizzes"} style={"p-0"} />
          </div>
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Pending Enrolled Courses</p>
          <span className="text-xs">Showing recent 3</span>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-2 pt-2">
            <PendingCourseCard title="Course 1" />
            <PendingCourseCard title="Course 2" />
            <PendingCourseCard title="Course 3" />
          </div>

          <div className="flex flex-row justify-center pt-2">
            <BadgeLink title={"Go to Courses"} icon={ArrowRight02Icon} iconSize={18} link={"/userpage/learneractionpage/courses"} style={"p-0"} />
          </div>
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Account Activity</p>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
            <RecentActivityCard />

            <ReferralNetworkCard />
          </div>
        </section>
      </div>
    </>
  );
};
