import { usePasswordResetRequest } from "@/api/requests/authqueries";
import { AuthMobileHeader } from "@/components/PageComponents/auth/AuthMobileHeader";
import { TextInputField } from "@/components/PageComponents/auth/TextInputField";
import { Button } from "@/components/ui/button";
import { SpinnerWheel } from "@/components/ui/spinner";
import { forgotPasswordDataSchema, type ForgotPasswordDataType } from "@/typesnschemas/schemas/AuthSchemas";
import { MailIcon } from "@animateicons/react/lucide";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export const ForgotAccountPassword = () => {
  const navigate = useNavigate();

  const { mutate: passwordResetRequest, isPending } = usePasswordResetRequest();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordDataType>({
    resolver: zodResolver(forgotPasswordDataSchema),
  });

  const handleEmailSubmit: SubmitHandler<ForgotPasswordDataType> = async (data) => {
    const { email } = data;

    passwordResetRequest(email, {
      onSuccess: () => {
        showToast(true, email);
      },
    });
  };

  const showToast = (status: boolean, email: string) => {
    if (status) {
      return toast.success("Password reset request successful.", {
        className: "text-green-600!",
        onAutoClose: () => {
          const encodedEmailAddress = encodeURIComponent(email);
          navigate(`/auth/passwordresetlinksent/?email=${encodedEmailAddress}`, { replace: true });
        },
        duration: 2000,
      });
    }

    return toast.error("Password reset request unsuccessful", {
      className: "text-destructive!",
      duration: 2000,
    });
  };

  return (
    <div className="flex flex-col justify-center items-center text-primary space-y-6">
      <AuthMobileHeader welcome={false} />

      <p className="font-bold text-sm md:text-2xl lg:text-4xl">Forgot Account Password</p>

      <p className="text-sm">Please enter your email to receive account password reset link</p>

      <form onSubmit={handleSubmit(handleEmailSubmit)} className="flex flex-col w-75 md:w-85  text-primary space-y-1">
        <TextInputField
          type={"email"}
          label="Confirm Account Email"
          fieldname={"email"}
          fieldicon={MailIcon}
          register={register}
          placeholder={"Enter your account email"}
          required={true}
          errors={errors}
        />

        <Button
          type="submit"
          className="w-70 md:w-80 h-10 mt-6 flex flex-row self-center items-center text-sm bg-green-600 text-primary-foreground hover:text-secondary"
          disabled={isPending && true}
        >
          {isPending ? <SpinnerWheel /> : <Link />}
          Get Reset Link
        </Button>
      </form>
    </div>
  );
};
