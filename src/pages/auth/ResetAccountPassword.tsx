import { usePasswordConfirmReset } from "@/api/requests/authqueries";
import { AuthMobileHeader } from "@/components/PageComponents/auth/AuthMobileHeader";
import { PasswordInputField } from "@/components/PageComponents/auth/PasswordInputField";
import { Button } from "@/components/ui/button";
import { SpinnerWheel } from "@/components/ui/spinner";
import { resetPasswordDataSchema, type ResetPasswordDataType } from "@/typesnschemas/schemas/AuthSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { RotateCcwKey } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Navigate, useNavigate, useSearchParams } from "react-router";
import { toast } from "sonner";

export const ResetAccountPassword = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const navigate = useNavigate();

  const { mutate: passwordConfirmResetRequest, isPending } = usePasswordConfirmReset();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordDataType>({
    resolver: zodResolver(resetPasswordDataSchema),
  });

  const handleResetSubmit: SubmitHandler<ResetPasswordDataType> = (data) => {
    const requestData = { token: token as string, new_password: data.password };

    passwordConfirmResetRequest(requestData, {
      onSuccess: () => {
        showToast(true);
      },
      onError: () => {
        showToast(false);
      },
    });
  };

  const showToast = (status: boolean) => {
    if (status) {
      return toast.success("Password reset successful", {
        className: "text-green-600!",
        onAutoClose: () => {
          navigate("/auth/signin", { replace: true });
        },
        duration: 2000,
      });
    }

    return toast.error("Password reset unsuccessful", {
      className: "text-destructive!",
      duration: 2000,
    });
  };

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex flex-col justify-center items-center text-primary space-y-6">
      <AuthMobileHeader welcome={false} />

      <p className="font-bold text-sm md:text-2xl lg:text-4xl">Account Password Reset</p>

      <p className="text-sm">Please set a new password for your account</p>

      <form onSubmit={handleSubmit(handleResetSubmit)} className="flex flex-col w-75 md:w-85  text-primary space-y-1">
        <PasswordInputField label="New Password" fieldname="password" register={register} placeholder="Enter new password" required={true} errors={errors} />

        <PasswordInputField label="Confirm New Password" fieldname="confirmpassword" register={register} placeholder="Enter new password again" required={true} errors={errors} />

        <Button
          type="submit"
          className="w-70 md:w-80 h-10 mt-6 flex flex-row self-center items-center text-sm bg-green-600 text-primary-foreground hover:text-secondary"
          disabled={isPending && true}
        >
          {isPending ? <SpinnerWheel /> : <RotateCcwKey />}
          Reset Password
        </Button>
      </form>
    </div>
  );
};
