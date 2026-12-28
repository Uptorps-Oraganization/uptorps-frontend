import { usePasswordResetRequest } from "@/api/requests/authqueries";
import { AuthMobileHeader } from "@/components/PageComponents/auth/AuthMobileHeader";
import { Button } from "@/components/ui/button";
import { SpinnerWheel } from "@/components/ui/spinner";
import { maildelivery } from "@/lib/assets";
import { ClockIcon } from "@animateicons/react/lucide";
import { Info, MailsIcon, Send } from "lucide-react";
import { Navigate, useSearchParams } from "react-router";
import { toast } from "sonner";

export const PasswordResetLinkSent = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");

  const { mutate: passwordResetRequest, isPending } = usePasswordResetRequest();

  const resendResetLink = async () => {
    const accountemail = email as string;

    passwordResetRequest(accountemail, {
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
      return toast.success("Password reset mail resent.", {
        icon: <MailsIcon className="size-4 mr-1" />,
        duration: 2000,
      });
    }

    return toast.error("Unable to send reset mail", {
      className: "text-destructive!",
      duration: 2000,
    });
  };

  if (!email) {
    return <Navigate to="/auth/signin" replace />;
  }

  return (
    <div className="flex flex-col justify-center items-center text-primary space-y-10">
      <AuthMobileHeader welcome={false} />

      <img className="size-20 md:size-25" src={maildelivery} alt="CheckmarkAnimation" />

      <section className="flex flex-col justify-center items-center px-2 lg:px-6 space-y-4 text-center text-pretty">
        <span className="text-sm md:text-[15px] font-bold">Click on the reset link you will find in your mailbox to reset your password.</span>
        <span className="text-sm text-destructive inline-flex justify-center items-center">
          <Info className="size-4 mr-2" />
          Also check spam folder if you cannot see reset mail in mailbox
        </span>
        <span className="text-sm md:text-[15px] inline-flex justify-center items-center">
          <ClockIcon className="text-green-600 size-4 mr-2" />
          Link has a life span of <b className="ml-1 animate-pulse"> 10 minutes</b>
        </span>

        <span className="text-xs md:text-sm">If you didn't receive the reset link or it has expired, click the button below</span>
      </section>

      <Button onClick={() => resendResetLink()} className="w-80 h-10 text-sm bg-green-600 text-primary-foreground hover:text-secondary" disabled={isPending && true}>
        {isPending ? <SpinnerWheel /> : <Send />}
        Resend Reset Mail
      </Button>
    </div>
  );
};
