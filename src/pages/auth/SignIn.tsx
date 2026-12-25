import { AuthInterceptorProvider } from "@/api/AuthInterceptorProvider";
import { signInUser } from "@/api/requests/authqueries";
import { AuthMobileHeader } from "@/components/PageComponents/auth/AuthMobileHeader";
import { PasswordInputField } from "@/components/PageComponents/auth/PasswordInputField";
import { TextInputField } from "@/components/PageComponents/auth/TextInputField";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { SpinnerWheel } from "@/components/ui/spinner";
import { useAuthState } from "@/contextproviders/AuthContextProvider";
import { signInDataSchema, type SignInDataType } from "@/typesnschemas/schemas/AuthSchemas";
import type { UserRoles } from "@/typesnschemas/types/DataTypes";
import { MailIcon } from "@animateicons/react/lucide";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { LogIn } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Controller, type SubmitHandler, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";

export const useSignInUser = () => {
  const { setAuthData } = useAuthState();

  return useMutation({
    mutationFn: signInUser,
    onSuccess: (response) => {
      setAuthData({
        user: response.user,
        accessToken: response.accessToken,
      });
    },
  });
};

export const SignIn = () => {
  const navigate = useNavigate();
  const { mutate: signInUser, isPending } = useSignInUser();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInDataType>({
    resolver: zodResolver(signInDataSchema),
    defaultValues: {
      remember_me: true,
    },
  });

  const handleSignInSubmit: SubmitHandler<SignInDataType> = async (data) => {
    signInUser(data, {
      onSuccess: (response) => {
        showToast({ state: true, role: response.user.role });
      },
      onError: (error) => {
        showToast({ state: false, errorMessage: error?.message });
      },
    });
  };

  const showToast = ({ state, role, errorMessage }: { state: boolean; role?: UserRoles; errorMessage?: string }) => {
    if (state) {
      return toast.success("Signed In Successfully.", {
        className: "text-green-600!",
        onAutoClose: () => {
          const redirectRoutes: Record<UserRoles, string> = {
            STUDENT: "/userpage/learneractionpage/dashboard",
            TEACHER: "/userpage/tutoractionpage/dashboard",
            ADMIN: "/adminpage/dashboard",
          };

          navigate(redirectRoutes[role ?? "ADMIN"], { replace: true });
        },
        duration: 2000,
      });
    }

    return toast.error(errorMessage, {
      className: "text-destructive!",
      duration: 2000,
    });
  };

  return (
    <>
      <AuthInterceptorProvider redirectUrl="">
        <Helmet>
          <title>Sign In | Uptorps</title>
        </Helmet>

        <div className="flex flex-col justify-center items-center text-primary space-y-2">
          <AuthMobileHeader />

          <p className="font-bold text-sm md:text-2xl lg:text-3xl">Account Sign In</p>

          <form onSubmit={handleSubmit(handleSignInSubmit)} className="flex flex-col items-center w-75 md:w-85 text-primary space-y-1">
            <TextInputField type="email" label="Email" fieldname="email" fieldicon={MailIcon} register={register} placeholder="Enter your email" required={true} errors={errors} />

            <PasswordInputField label="Password" fieldname="password" register={register} placeholder="Enter your password" required={true} errors={errors} />

            <section className="flex flex-row self-start items-center space-x-2 mt-4">
              <Controller
                name="remember_me"
                control={control}
                render={({ field }) => <Checkbox id="terms" checked={field.value} onCheckedChange={field.onChange} ref={field.ref} />}
              />
              <Label htmlFor="remember-me">Remember me</Label>
            </section>

            <Button
              type="submit"
              className="w-70 md:w-80 h-10 mt-4 text-sm flex flex-row items-center bg-green-600 text-primary-foreground hover:text-secondary"
              disabled={isPending}
            >
              {isPending ? <SpinnerWheel /> : <LogIn />}
              Sign In
            </Button>
          </form>

          <div className="flex flex-col justify-center items-center">
            <p className="text-sm text-primary">
              Forgot your password?{" "}
              <Link to={"/auth/forgotaccountpassword"} className="text-green-600 transition-[font] hover:font-semibold">
                Reset Password
              </Link>
            </p>
          </div>
        </div>
      </AuthInterceptorProvider>
    </>
  );
};
