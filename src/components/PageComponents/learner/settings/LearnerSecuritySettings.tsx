import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { SpinnerWheel } from "@/components/ui/spinner";
import { useResponsiveScreen } from "@/hooks/useResponsiveScreen";
import { useSettingsStore } from "@/statemanagers/adminpagestore/SettingsStore";
import { accountPasswordSettingsSchema, type AccountPasswordSettingsType } from "@/typesnschemas/schemas/AccountSchema";
import { ShieldOff } from "@animateicons/react/huge";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCheck, SaveCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { PasswordInputField } from "../../auth/PasswordInputField";
import { TwoFactorAuthSetupDialog } from "../../sharedcomponents/dialogs/TwoFactorAuthSetupDialog";

export const LearnerSecuritySettings = () => {
  const { isSmallScreen, isMediumScreen } = useResponsiveScreen();
  const [passwordChangeState, setPasswordChangeState] = useState(false);

  const { showTwoFactorAuthSetupDialog, setShowTwoFactorAuthSetupDialog, resetSettingsStoreState } = useSettingsStore();

  useEffect(() => {
    return () => {
      resetSettingsStoreState();
    };
  }, [resetSettingsStoreState]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AccountPasswordSettingsType>({
    resolver: zodResolver(accountPasswordSettingsSchema),
  });

  const handlePasswordChange: SubmitHandler<AccountPasswordSettingsType> = (data) => {
    setPasswordChangeState(true);
    setTimeout(() => {
      console.log(data);
      setPasswordChangeState(false);
    }, 2000);
  };

  return (
    <>
      <div className="h-full flex flex-col md:flex-row items-center py-5 md:space-x-5">
        <section className="w-full md:w-5/12 h-full flex flex-col justify-center items-center space-y-6">
          <p className="text-sm font-semibold pb-4">Two Factor Authentication</p>

          <article className="bg-red-500/10 size-40 flex justify-center items-center rounded-full">
            <ShieldOff size={70} />
          </article>
          {/* 
          <article className="bg-green-600/10 size-40 flex justify-center items-center rounded-full">
            <Shield size={70} />
          </article> */}

          <span>Two Factor Authentication not Enabled</span>

          {/*  <span>Two Factor Authentication Enabled</span> */}

          <Button onClick={setShowTwoFactorAuthSetupDialog} variant="outline" className="w-70 h-10 md:h-12 mt-1">
            <CheckCheck />
            Enable 2FA
          </Button>
          {/* 
          <Button variant="destructive" className="w-70 h-12 md:h-10 mt-2">
            <CircleXIcon />
            Disable 2FA
          </Button> */}
        </section>

        {(isSmallScreen || isMediumScreen) && <Separator orientation="horizontal" className="my-4" />}
        {!isSmallScreen && <Separator orientation="vertical" />}

        <section className="size-full flex flex-col px-2 md:px-8 items-center!">
          <p className="self-start text-sm font-semibold pb-4">Account Password Settings</p>

          <form onSubmit={handleSubmit(handlePasswordChange)} className="flex flex-col items-center w-75 md:w-85 text-primary space-y-2">
            <PasswordInputField
              label="Current Password"
              fieldname="currentpassword"
              register={register}
              placeholder="Enter your current password"
              required={true}
              errors={errors}
            />

            <PasswordInputField label="New Password" fieldname="newpassword" register={register} placeholder="Set a new password" required={true} errors={errors} />

            <PasswordInputField
              label="Confirm New Password"
              fieldname="confirmnewpassword"
              register={register}
              placeholder="Confirm your new password"
              required={true}
              errors={errors}
            />

            <Button type="submit" className="w-70 h-12 md:h-10 mt-4 bg-green-600 text-primary-foreground hover:text-secondary" disabled={passwordChangeState && true}>
              {passwordChangeState ? <SpinnerWheel /> : <SaveCheck />}
              Save Changes
            </Button>
          </form>
        </section>
      </div>

      {showTwoFactorAuthSetupDialog && <TwoFactorAuthSetupDialog />}
    </>
  );
};
