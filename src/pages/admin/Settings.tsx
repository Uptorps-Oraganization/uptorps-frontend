import { AdminProfileSettings } from "@/components/PageComponents/admin/settings/AdminProfileSettings";
import { AdminSecuritySettings } from "@/components/PageComponents/admin/settings/AdminSecuritySettings";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { ShieldCogCorner, UserRoundCog } from "lucide-react";

export const AdminSettings = () => {
  return (
    <>
      <Tabs defaultValue="free" className="pt-2 px-10 py-5">
        <TabsList className={"px-1"}>
          <TabsTrigger value="details" className="w-35 p-2 focus:font-semibold!">
            <UserRoundCog />
            Profile
          </TabsTrigger>

          <TabsTrigger value="security" className="w-35 p-2 focus:font-semibold!">
            <ShieldCogCorner />
            Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value={"details"}>
          <AdminProfileSettings />
        </TabsContent>
        <TabsContent value={"security"}>
          <AdminSecuritySettings />
        </TabsContent>
      </Tabs>
    </>
  );
};
