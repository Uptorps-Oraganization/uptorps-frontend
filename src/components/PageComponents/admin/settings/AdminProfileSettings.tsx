import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SpinnerWheel } from "@/components/ui/spinner";
import { useResponsiveScreen } from "@/hooks/useResponsiveScreen";
import { useIconHover } from "@animateicons/react";
import { ImagePlusIcon, MailIcon, UserIcon } from "@animateicons/react/lucide";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleCheckBig, CircleXIcon, SaveCheck } from "lucide-react";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { accountProfileSettingsSchema, type AccountProfileSettingsType } from "../../../../typesnschemas/schemas/AccountSchema";
import { TextInputField } from "../../auth/TextInputField";
import BeepingDot from "../../sharedcomponents/BeepingDot";
import { UserProfileImg } from "../../sharedcomponents/UserProfileImg";

export const AdminProfileSettings = () => {
  const { isSmallScreen, isMediumScreen } = useResponsiveScreen();
  const { ref: ImagePlusIconRef, triggerProps } = useIconHover({ trigger: "hover" });

  const [picChangeState, setpicChangeState] = useState(false);
  const [profdetailchangeState, setprofdetailchangeState] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AccountProfileSettingsType>({
    resolver: zodResolver(accountProfileSettingsSchema),
  });

  const handleProfilePicChange = () => {
    setpicChangeState(true);
    setTimeout(() => {
      setpicChangeState(false);
    }, 2000);
  };

  const handleProfileDetailChange: SubmitHandler<AccountProfileSettingsType> = (data) => {
    setprofdetailchangeState(true);
    setTimeout(() => {
      console.log(data);
      setprofdetailchangeState(false);
    }, 2000);
  };

  return (
    <>
      <div className="h-full flex flex-col md:flex-row items-center py-5 md:space-x-5">
        <section className="w-full md:w-6/12 h-full flex flex-col justify-between items-center gap-6">
          <div className="flex flex-col justify-center items-center space-y-6">
            <UserProfileImg
              size="size-35 md:size-45"
              borderStyle="border-8"
              headerImgUrl={
                "https://api.dicebear.com/10.x/micah/svg?backgroundColor=e3d2b4&baseColor=d8b48c,c19a70,a37e58&hairColor=5a3d28,6b4f35,7d6047&shirtColor=8a6a48,9c7c58&eyebrowsColor=3f2d1e&eyesColor=3f2d1e&mouthColor=3f2d1e&facialHairColor=3f2d1e&eyeShadowColor=f0e2cc&glassesColor=3f2d1e&earringColor=8a6a48&mouthVariant=frown,nervous,pucker,sad,smile,smirk&seed=4t9tlzqh"
              }
              altText={"UserImg"}
            />

            <Button variant="outline" onClick={() => handleProfilePicChange()} className="px-8 h-9 max-w-fit" {...triggerProps}>
              {picChangeState ? <SpinnerWheel /> : <ImagePlusIcon ref={ImagePlusIconRef} />}
              Change Profile Picture
            </Button>
          </div>

          <div className="w-11/12 flex flex-col justify-center items-center space-y-2 border p-2">
            <BeepingDot color="red" size="sm" />

            <span>Your new email is awaiting verification.</span>

            <span>
              <i className="text-green-600">Verify or </i>
              <i className="text-destructive">Forfeit</i>
            </span>

            <span className="break-all text-center p-1 px-2 border border-destructive rounded-full">ddsadsadsadadewemail@whoseewho.com</span>

            <Button className="w-11/12 h-10 md:h-8 mt-2 bg-green-600 text-primary-foreground hover:text-secondary">
              <CircleCheckBig />
              Verify Pending Email
            </Button>

            <Button variant={"destructive"} className="w-11/12 h-10 md:h-8 font-semibold" disabled={picChangeState && true}>
              <CircleXIcon />
              Forfeit Change
            </Button>
          </div>
        </section>

        {(isSmallScreen || isMediumScreen) && <Separator orientation="horizontal" className="my-4" />}
        {!isSmallScreen && <Separator orientation="vertical" />}

        <section className="size-full flex flex-col px-2 md:px-8 items-center">
          <p className="self-start text-sm font-semibold pb-4">Account Details Settings</p>

          <form onSubmit={handleSubmit(handleProfileDetailChange)} className="flex flex-col items-center w-75 md:w-85 text-primary space-y-2">
            <TextInputField
              type={"text"}
              label="Username"
              fieldname={"username"}
              fieldicon={UserIcon}
              register={register}
              placeholder={"Enter your username"}
              required={true}
              errors={errors}
            />

            <TextInputField
              type={"email"}
              label="Email"
              fieldname={"email"}
              fieldicon={MailIcon}
              register={register}
              placeholder={"Enter your email"}
              required={true}
              errors={errors}
            />

            <Button type="submit" className="w-70 h-12 md:h-10 mt-4 bg-green-600 text-primary-foreground hover:text-secondary" disabled={picChangeState && true}>
              {profdetailchangeState ? <SpinnerWheel /> : <SaveCheck />}
              Save Changes
            </Button>
          </form>

          <span className="w-full pt-6">
            <i className="text-green-600">NB: </i>
            Changing email would require a verification, so your new email will be pending until verification. Please check this page for a "Verify Pending Email" button to verify
            your new email.
          </span>
        </section>
      </div>
    </>
  );
};
