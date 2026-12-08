import { Button } from "@/components/ui/button";
import { umamiIcon } from "@/lib/assets";
import { useIconHover } from "@animateicons/react";
import { ArrowUpRight } from "@animateicons/react/lucide";

export const AdminAnalytics = () => {
  const { ref, triggerProps } = useIconHover({ trigger: "hover" });

  return (
    <>
      <div className="flex flex-1 justify-center items-center">
        <section className="flex flex-col justify-center items-center">
          <p>
            Site Analytics Handled With <b className="text-green-500">Umami</b>
          </p>

          <img className="size-30 md:size-50 my-2" src={umamiIcon} alt="umami" />

          <Button className="w-80 h-12 md:h-10 p-5 px-8" {...triggerProps}>
            <ArrowUpRight ref={ref} />
            Visit Analytics Dashbord
          </Button>
        </section>
      </div>
    </>
  );
};
