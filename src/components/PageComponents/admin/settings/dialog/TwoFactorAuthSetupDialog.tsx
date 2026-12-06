import { TextInputField } from "@/components/PageComponents/auth/TextInputField";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { useSettingsStore } from "@/statemanagers/adminpagestore/SettingsStore";
import { twoFactorAuthCodeSchema, type TwoFactorAuthCodeType } from "@/typesnschemas/schemas/AccountSchema";
import { LockPassword } from "@animateicons/react/huge";
import { XIcon } from "@animateicons/react/lucide";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";

export const TwoFactorAuthSetupDialog = () => {
  const { setShowTwoFactorAuthSetupDialog } = useSettingsStore();
  const [submitLoadingState, setSubmitLoadingState] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TwoFactorAuthCodeType>({
    resolver: zodResolver(twoFactorAuthCodeSchema),
  });

  const handle2FACodeSubmit: SubmitHandler<TwoFactorAuthCodeType> = (data) => {
    setSubmitLoadingState(true);
    setTimeout(() => {
      console.log(data);
      setSubmitLoadingState(false);
    }, 2000);
  };

  return (
    <>
      <Dialog open>
        <DialogContent className="max-w-110!" showCloseButton={false}>
          <Button onClick={setShowTwoFactorAuthSetupDialog} className="absolute top-1 right-1" variant="ghost">
            <XIcon />
          </Button>

          <DialogHeader className="text-green-500!">
            <DialogTitle>2FA Setup</DialogTitle>
            <DialogDescription>Setup two factor authentication for your account</DialogDescription>
          </DialogHeader>

          <div className="flex flex-col justify-center items-center space-y-3">
            <span>Scan QRCode with your authenticator app (eg: Google Authenticator, Microsoft Authentication, etc.)</span>

            <div className="size-40 rounded-md border-2 outline-2 bg-white">QRCODE</div>

            <form id="2fa-form" onSubmit={handleSubmit(handle2FACodeSubmit)}>
              <TextInputField
                type={"text"}
                label="Generated Code"
                fieldname={"twoFactorAuthCode"}
                fieldicon={LockPassword}
                register={register}
                placeholder={"Enter your 2FA auth code"}
                required={true}
                errors={errors}
              />
            </form>
          </div>

          <DialogFooter className="justify-center!">
            <Button type="submit" form="2fa-form" className="px-6 h-10 min-w-50">
              {submitLoadingState && <Spinner />}
              Verify 2FA Code
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};
