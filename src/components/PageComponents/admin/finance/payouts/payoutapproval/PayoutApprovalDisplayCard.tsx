import { DisplayTableFooter } from "@/components/PageComponents/sharedcomponents/tableunits/DisplayTableFooter";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SearchIcon } from "@animateicons/react/lucide";
import { useState } from "react";
import { PayoutApprovalDetailTable } from "./PayoutApprovalDetailTable";

export const PayoutApprovalDisplayCard = () => {
  const [tabValue, setTabValue] = useState("all");

  return (
    <>
      <Card>
        <CardHeader className="border-b">
          <p className="text-sm font-semibold">APPROVED PAYOUTS</p>
        </CardHeader>

        <CardContent className="space-y-4">
          <section className="flex flex-row justify-between items-center gap-1 md:gap-6 h-8">
            <InputGroup className="w-full md:max-w-120">
              <InputGroupAddon align="inline-start">
                <SearchIcon className="size-4 cursor-auto" />
              </InputGroupAddon>

              <InputGroupInput type="text" className="text-[14px]!" placeholder="Search payout requests by username, date or amount......." />
            </InputGroup>
          </section>

          <section>
            <Tabs defaultValue="all" className="w-full" onValueChange={(value) => setTabValue(value)}>
              <TabsList className="overflow-x-auto overflow-y-hidden scroll-smooth max-w-full justify-start space-x-3">
                <TabsTrigger className="account_tab_trigger" value="all">
                  ALL
                </TabsTrigger>
                <TabsTrigger className="account_tab_trigger" value="learner">
                  LEARNERS
                </TabsTrigger>
                <TabsTrigger className="account_tab_trigger" value="tutors">
                  TUTORS
                </TabsTrigger>
                <TabsTrigger className="account_tab_trigger" value="success">
                  SUCCESS
                </TabsTrigger>
                <TabsTrigger className="account_tab_trigger" value="failure">
                  FAILURE
                </TabsTrigger>
              </TabsList>

              <TabsContent value={tabValue} className="pt-1">
                <PayoutApprovalDetailTable />
              </TabsContent>
            </Tabs>
          </section>
        </CardContent>

        <DisplayTableFooter />
      </Card>
    </>
  );
};
