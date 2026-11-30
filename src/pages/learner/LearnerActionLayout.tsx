import { LearnerSideBar } from "@/components/PageComponents/learner/LearnerSideBar";
import { NotificationSheet } from "@/components/PageComponents/sharedcomponents/NotificationSheet";
import { PageAccountHeader } from "@/components/PageComponents/sharedcomponents/PageAccountHeader";
import { Separator } from "@/components/ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { userMenuOptions } from "@/lib/data";
import { useState } from "react";
import { Outlet, useLocation } from "react-router";

export const LearnerActionLayout = () => {
  const currentLocation = useLocation();
  const [isNotificationSheetOpen, setIsNotificationSheetOpen] = useState<boolean>(false);

  const cleanPath = currentLocation.pathname.replace(/\/$/, "");

  return (
    <SidebarProvider className="select-none">
      <LearnerSideBar />
      <SidebarInset>
        <header className="sticky top-0 bg-background flex h-fit z-50 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-fit">
          <div className="w-full justify-between flex items-center py-5 group-has-data-[collapsible=icon]/sidebar-wrapper:pt-4">
            <section className="flex items-center gap-2 px-4">
              <SidebarTrigger />
              <Separator
                orientation="vertical"
                className="mr-2 data-[orientation=vertical]:h-8"
              />

              <article id="pageHeaderSection">
                {userMenuOptions.map(
                  (option) =>
                    cleanPath === option.link && (
                      <h1
                        key={option.name}
                        className="text-sm font-bold"
                      >
                        {option.name}
                      </h1>
                    ),
                )}

                {cleanPath == "/userpage/learneractionpage/settings" && <h1 className="text-sm font-bold">Account Settings</h1>}
              </article>
            </section>

            <PageAccountHeader
              accountImgUrl={
                "https://api.dicebear.com/10.x/lorelei/svg?backgroundColor=d6bd97&skinColor=e9d3b0&hairColor=4a3526&outlineColor=4a3526&eyebrowsColor=4a3526&eyesColor=4a3526&noseColor=4a3526&mouthColor=4a3526&frecklesColor=4a3526&glassesColor=4a3526&earringsColor=4a3526&hairAccessoriesColor=4a3526&seed=62tesywc"
              }
              accountName={"Jessica Annum Doe"}
              accountRole={"Learner"}
              notificationToggle={setIsNotificationSheetOpen}
            />
          </div>
        </header>

        <Outlet />

        <NotificationSheet
          isSheetOpen={isNotificationSheetOpen}
          setIsSheetOpen={setIsNotificationSheetOpen}
        />
      </SidebarInset>
    </SidebarProvider>
  );
};
