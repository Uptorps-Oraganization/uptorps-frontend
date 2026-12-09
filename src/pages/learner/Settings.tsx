import { LearnerProfileSettings } from "@/components/PageComponents/learner/settings/LearnerProfileSettings";
import { LearnerSecuritySettings } from "@/components/PageComponents/learner/settings/LearnerSecuritySettings";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldCogCorner, UserRoundCog } from "lucide-react";

export const LearnerSettings = () => {
  return (
    <>
      <Tabs defaultValue="details" className="flex-1 pt-2 pb-1 px-1 md:px-10">
        <TabsList className="self-center md:self-start">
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
