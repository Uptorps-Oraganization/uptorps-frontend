import { AuthInterceptorManager } from "@/api/ApiInterceptorManager";
import { signInUser } from "@/api/requests/authqueries";
import { AccountSelect } from "@/components/PageComponents/auth/AccountSelect";
import { AuthMobileHeader } from "@/components/PageComponents/auth/AuthMobileHeader";
import { PasswordInputField } from "@/components/PageComponents/auth/PasswordInputField";
import { TextInputField } from "@/components/PageComponents/auth/TextInputField";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { useAuthState } from "@/contexthandlers/AuthContextProvider";
import { useAuthStore } from "@/statemanagers/AuthStore";
import { signInDataSchema, type SignInDataType } from "@/typesnschemas/schemas/AuthSchemas";
import { MailIcon } from "@animateicons/react/lucide";
import { zodResolver } from "@hookform/resolvers/zod";
import { LogIn } from "lucide-react";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Controller, type SubmitHandler, useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";

export const SignIn = () => {
  const navigate = useNavigate();
  const { authLoadingState, setAuthLoadingState, clearAuthState } = useAuthStore();
  const { setUser } = useAuthState();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInDataType>({
    resolver: zodResolver(signInDataSchema),
    defaultValues: {
      accounttype: "learner",
      remember_me: true,
    },
  });

  const handleSignInSubmit: SubmitHandler<SignInDataType> = async (data) => {
    setAuthLoadingState();

    const signInUserResponse = await signInUser(data);

    if (signInUserResponse.success) {
      setAuthLoadingState();
      setUser(signInUserResponse.userData);
      showToast(true, data.accounttype);
    } else {
      setAuthLoadingState();
      showToast(false, data.accounttype);
    }
  };

  const showToast = (state: boolean, accountType: SignInDataType["accounttype"]) => {
    if (state) {
      return toast.success("Sign in Successful.", {
        className: "text-green-500!",
        onAutoClose: () => {
          const actionpage = accountType === "learner" ? "learneractionpage" : "tutoractionpage";
          navigate(`/userpage/${actionpage}/dashboard`, { replace: true });
        },
        duration: 1000,
      });
    }

    return toast.error(`${accountType === "learner" ? "Learner" : "Tutor"} account not found. Sign In Unsuccessful`, {
      className: "text-destructive!",
      duration: 2000,
    });
  };

  useEffect(() => {
    clearAuthState();

    return () => {
      toast.dismiss();
    };
  }, [clearAuthState]);

  return (
    <>
      <AuthInterceptorManager redirectUrl="">
        <Helmet>
          <title>Sign In | Uptorps</title>
        </Helmet>

        <div className="flex flex-col justify-center items-center text-primary space-y-2">
          <AuthMobileHeader />

          <p className="font-bold text-sm md:text-2xl lg:text-4xl">Log into your account</p>

          <form onSubmit={handleSubmit(handleSignInSubmit)} className="flex flex-col items-center w-75 md:w-85 text-primary space-y-1">
            <AccountSelect control={control} errors={errors} />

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
              className="w-80 h-12 md:h-10 mt-4 text-sm flex flex-row items-center bg-green-500 text-primary-foreground hover:text-secondary"
              disabled={authLoadingState && true}
            >
              {authLoadingState ? <Spinner /> : <LogIn />}
              Sign In
            </Button>
          </form>

          <div className="flex flex-col justify-center items-center">
            <p className="text-sm text-primary">
              Forgot your password?{" "}
              <Link to={"/auth/passwordreset"} className="text-green-500 transition-[font] hover:font-semibold">
                Reset Password
              </Link>
            </p>
          </div>

          <div>
            <span>Demo Access Buttons</span>
            <Button
              onClick={() => navigate("/adminpage/dashboard", { replace: true })}
              className="w-80 h-9 flex flex-row items-center text-sm bg-green-500 text-primary-foreground hover:text-secondary"
            >
              Go to Admin Page
            </Button>

            {/*   <Button
            onClick={() => navigate("/userpage/tutoractionpage/dashboard", { replace: true })}
            className="w-80 h-9 flex flex-row  items-center text-sm bg-green-500 text-primary-foreground hover:text-secondary"
          >
            Go to Tutor Page
          </Button> */}
          </div>
        </div>
      </AuthInterceptorManager>
    </>
  );
};
