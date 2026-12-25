import { AuthInterceptorProvider } from "@/api/AuthInterceptorProvider";
import { signUpUser } from "@/api/requests/authqueries";
import { AccountSelect } from "@/components/PageComponents/auth/AccountSelect";
import { AuthMobileHeader } from "@/components/PageComponents/auth/AuthMobileHeader";
import { PasswordInputField } from "@/components/PageComponents/auth/PasswordInputField";
import { TextInputField } from "@/components/PageComponents/auth/TextInputField";
import { Button } from "@/components/ui/button";
import { SpinnerWheel } from "@/components/ui/spinner";
import { signUpDataSchema, type SignUpDataType } from "@/typesnschemas/schemas/AuthSchemas";
import { ChevronsLeftRightEllipsisIcon, MailIcon, UserIcon } from "@animateicons/react/lucide";
import { zodResolver } from "@hookform/resolvers/zod";
import { MailWarning, UserPlus } from "lucide-react";
import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export const SignUp = () => {
  const navigate = useNavigate();
  const [signUpIsLoading, setsignUpIsLoading] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<SignUpDataType>({
    resolver: zodResolver(signUpDataSchema),
    defaultValues: {
      role: "STUDENT",
    },
  });

  const handleSignUpSubmit: SubmitHandler<SignUpDataType> = async (data) => {
    setsignUpIsLoading(true);

    const signUpUserResponse = await signUpUser(data);

    if (signUpUserResponse.success || signUpUserResponse.message?.code === "email_verification_required") {
      setsignUpIsLoading(false);
      showToast(true, data.email);
    } else {
      setsignUpIsLoading(false);

      (["username", "email"] as const).forEach((field) => {
        const message = signUpUserResponse.message?.[field]?.[0];
        if (message) setError(field, { type: "server", message }, { shouldFocus: true });
      });

      showToast(false);
    }
  };

  const showToast = (state: boolean, email?: string) => {
    if (state) {
      return toast.message("Email Verification Required.", {
        icon: <MailWarning className="size-4 mr-1" />,
        onAutoClose: () => {
          const encodedEmailAddress = encodeURIComponent(email as string);
          navigate(`/auth/emailverificationlinksent/?email=${encodedEmailAddress}`, { replace: true });
        },
        duration: 2000,
      });
    }

    return toast.error("Account Creation Unsuccessful", {
      className: "text-destructive!",
      duration: 2000,
    });
  };

  return (
    <>
      <AuthInterceptorProvider redirectUrl="">
        <Helmet>
          <title>Sign Up | Uptorps</title>
        </Helmet>

        <div className="flex flex-col justify-center items-center text-primary space-y-2">
          <AuthMobileHeader />

          <p className="font-bold text-sm md:text-2xl lg:text-3xl">Account Sign Up</p>

          <form onSubmit={handleSubmit(handleSignUpSubmit)} className="flex flex-col items-center w-75 md:w-85 text-primary space-y-1">
            <AccountSelect control={control} errors={errors} />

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

            <PasswordInputField label="Password" fieldname="password" register={register} placeholder={"Set a password"} required={true} errors={errors} />

            <PasswordInputField label="Confirm Password" fieldname="confirmpassword" register={register} placeholder={"Confirm your password"} required={true} errors={errors} />

            <TextInputField
              type={"text"}
              label="Referral Code"
              fieldname={"referralcode"}
              fieldicon={ChevronsLeftRightEllipsisIcon}
              register={register}
              placeholder={"Enter Referral Code"}
              errors={errors}
            />

            <Button type="submit" className="w-70 md:w-80 h-10 mt-4 text-sm bg-green-600 text-primary-foreground hover:text-secondary" disabled={signUpIsLoading && true}>
              {signUpIsLoading ? <SpinnerWheel /> : <UserPlus />}
              Create Account
            </Button>
          </form>
        </div>
      </AuthInterceptorProvider>
    </>
  );
};
