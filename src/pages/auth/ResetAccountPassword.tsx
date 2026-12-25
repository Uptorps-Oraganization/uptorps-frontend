import { AuthMobileHeader } from "@/components/PageComponents/auth/AuthMobileHeader";
import { PasswordInputField } from "@/components/PageComponents/auth/PasswordInputField";
import { Button } from "@/components/ui/button";
import { SpinnerWheel } from "@/components/ui/spinner";
import { resetPasswordDataSchema, type ResetPasswordDataType } from "@/typesnschemas/schemas/AuthSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { RotateCcwKey } from "lucide-react";
import { useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export const ResetAccountPassword = () => {
  //const resetlink = useParams()
  const navigate = useNavigate();
  const [passwordResetLoading, setPasswordResetLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordDataType>({
    resolver: zodResolver(resetPasswordDataSchema),
  });

  const handleEmailSubmit: SubmitHandler<ResetPasswordDataType> = (data) => {
    setPasswordResetLoading(true);
    setTimeout(() => {
      console.log(data);
      setPasswordResetLoading(false);
      showToast();
    }, 1000);
  };

  const showToast = () => {
    return toast.success("Password Reset Successful", {
      className: "!text-green-600",
      onAutoClose: () => {
        navigate("/auth/signin", { replace: true });
      },
      duration: 2000,
    });
  };

  return (
    <div className="flex flex-col justify-center items-center text-primary space-y-6">
      <AuthMobileHeader welcome={false} />

      <p className="font-bold text-sm md:text-2xl lg:text-4xl">Account Password Reset</p>

      <p className="text-sm">Please set a new password for your account</p>

      <form onSubmit={handleSubmit(handleEmailSubmit)} className="flex flex-col w-75 md:w-85  text-primary space-y-1">
        <PasswordInputField label="New Password" fieldname="password" register={register} placeholder="Enter new password" required={true} errors={errors} />

        <PasswordInputField label="Confirm New Password" fieldname="confirmpassword" register={register} placeholder="Enter new password again" required={true} errors={errors} />

        <Button
          type="submit"
          className="w-70 md:w-80 h-10 mt-6 flex flex-row self-center items-center text-sm bg-green-600 text-primary-foreground hover:text-secondary"
          disabled={passwordResetLoading && true}
        >
          {passwordResetLoading ? <SpinnerWheel /> : <RotateCcwKey />}
          Reset Password
        </Button>
      </form>
    </div>
  );
};
