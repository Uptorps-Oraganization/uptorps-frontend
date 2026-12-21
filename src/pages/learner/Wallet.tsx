import { AccountTransactionDisplayCard } from "@/components/PageComponents/extras/admin/usertransactiontable/AccountTransactionDisplayCard";
import { PayoutRequestDialog } from "@/components/PageComponents/learner/wallet/PayoutRequestDialog";
import { PayoutDisplayCard } from "@/components/PageComponents/learner/wallet/pendingpayoutrequesttable/PayoutRequestDisplayCard";
import { RevenueStatCard } from "@/components/PageComponents/sharedcomponents/RevenueStatCard";
import { Button } from "@/components/ui/button";
import { useLearnerWalletStore } from "@/statemanagers/learnerpagestore/LearnerWalletStore";
import { useIconHover } from "@animateicons/react";
import { BanknoteArrowDownIcon, CoinsIcon, WalletIcon } from "@animateicons/react/lucide";

export const LearnerWallet = () => {
  const { ref: WithdrawalIconRef, triggerProps } = useIconHover({ trigger: "hover" });

  const { payoutRequestDialogShow, setPayoutRequestDialogShow } = useLearnerWalletStore();

  return (
    <>
      <div className="p-1 pt-2 pb-10 space-y-6">
        <section className="flex flex-col space-y-2 px-2 md:px-4">
          <p className="font-semibold">Wallet Statistcs</p>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4 pt-2">
            <RevenueStatCard title={"Wallet Balance"} amount={120} trendicon={WalletIcon} />
            <RevenueStatCard title={"Total Earnings"} amount={200} trendicon={CoinsIcon} />
            <RevenueStatCard title={"Total Withdrawal"} amount={80} trendicon={BanknoteArrowDownIcon} />
          </div>
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Wallet Action</p>

          <div className="flex flex-row items-center pt-2">
            <Button onClick={() => setPayoutRequestDialogShow()} className="w-full h-12 md:max-w-6/12 lg:max-w-fit md:h-10 md:px-10 text-sm" {...triggerProps}>
              <BanknoteArrowDownIcon ref={WithdrawalIconRef} />
              Request Payout
            </Button>
          </div>
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Payout Requests</p>

          <div className="pt-2 pb-4">
            <PayoutDisplayCard />
          </div>
        </section>

        <section className="px-2 md:px-4">
          <p className="font-semibold">Transactions & Cash Flow</p>

          <div className="pt-2 pb-4">
            <AccountTransactionDisplayCard />
          </div>
        </section>
      </div>

      {payoutRequestDialogShow && <PayoutRequestDialog />}
    </>
  );
};
