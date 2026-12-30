import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { FilterIcon, SearchIcon } from "@animateicons/react/lucide";
import { useState } from "react";
import { DisplayTableFooter } from "../../sharedcomponents/tableunits/DisplayTableFooter";
import { AccountDetailTable } from "./AccountDetailTable";

const accountQueryChoiceOptions = [
  { label: "All Users", value: "allusers" },
  { label: "Students", value: "students" },
  { label: "Teachers", value: "teachers" },
  { label: "Administrators", value: "administrators" },
];

export const AccountDisplayCard = () => {
  const [tabValue, setTabValue] = useState("all");

  return (
    <>
      <Card>
        <CardHeader>
          <section className="flex flex-row justify-between items-center gap-1 md:gap-6 h-8">
            <InputGroup className="w-full md:max-w-120">
              <InputGroupAddon align="inline-start">
                <SearchIcon className="size-4 cursor-auto" />
              </InputGroupAddon>

              <InputGroupInput type="text" className="text-sm!" placeholder="Search Account By Name or Email........." />
            </InputGroup>

            <Select items={accountQueryChoiceOptions} defaultValue={accountQueryChoiceOptions[0]} onValueChange={(value) => console.log(value)}>
              <SelectTrigger className="w-fit min-w-2/12 h-full!">
                <FilterIcon />
                <SelectValue className="text-[13px]! font-semibold" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Accounts</SelectLabel>
                  {accountQueryChoiceOptions.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </section>
        </CardHeader>

        <CardContent>
          <section>
            <Tabs defaultValue="all" onValueChange={(value) => setTabValue(value)}>
              <TabsList className="overflow-x-auto overflow-y-hidden scroll-smooth max-w-full justify-start space-x-3">
                <TabsTrigger className="account_tab_trigger" value="all">
                  ALL
                </TabsTrigger>
                <TabsTrigger className="account_tab_trigger" value="free">
                  FREE
                </TabsTrigger>
                <TabsTrigger className="account_tab_trigger" value="premium">
                  PREMIUM
                </TabsTrigger>
                <TabsTrigger className="account_tab_trigger" value="active">
                  ACTIVE
                </TabsTrigger>
                <TabsTrigger className="account_tab_trigger" value="inactive">
                  INACTIVE
                </TabsTrigger>
                <TabsTrigger className="account_tab_trigger" value="suspended">
                  SUSPENDED
                </TabsTrigger>
              </TabsList>

              <TabsContent value={tabValue} className="pt-1">
                <AccountDetailTable />
              </TabsContent>
            </Tabs>
          </section>
        </CardContent>

        <DisplayTableFooter />
      </Card>
    </>
  );
};
