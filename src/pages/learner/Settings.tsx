import { LearnerProfileSettings } from "@/components/PageComponents/learner/settings/LearnerProfileSettings";
import { LearnerSecuritySettings } from "@/components/PageComponents/learner/settings/LearnerSecuritySettings";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldCogCorner, UserRoundCog } from "lucide-react";

export const LearnerSettings = () => {
  return (
    <>
      <Tabs defaultValue="security" className="flex-1 pt-2 pb-1 px-10">
        <TabsList>
          <TabsTrigger value="details" className="w-40 focus:font-semibold!">
            <UserRoundCog />
            Profile
          </TabsTrigger>

          <TabsTrigger value="security" className="w-40 focus:font-semibold!">
            <ShieldCogCorner />
            Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value={"details"}>
          <LearnerProfileSettings />
        </TabsContent>

        <TabsContent value={"security"}>
          <LearnerSecuritySettings />
        </TabsContent>
      </Tabs>
    </>
  );
};
