import { useResendEmailVerificationLink } from "@/api/requests/authqueries";
import { AuthMobileHeader } from "@/components/PageComponents/auth/AuthMobileHeader";
import { Button } from "@/components/ui/button";
import { SpinnerWheel } from "@/components/ui/spinner";
import { maildelivery } from "@/lib/assets";
import { ClockIcon, Info, MailsIcon, Send } from "lucide-react";
import { Navigate, useSearchParams } from "react-router";
import { toast } from "sonner";

export const EmailVerificationLinkSent = () => {
  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");

  const { mutate: resendEmailVerificationLink, isPending } = useResendEmailVerificationLink();

  const resendVerificationLink = async () => {
    resendEmailVerificationLink(email as string, {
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
      return toast.success("Email verification mail sent.", {
        icon: <MailsIcon className="size-4 mr-1" />,
        className: "text-green-600!",
        duration: 2000,
      });
    }

    return toast.error("Unable to send email verification mail.", {
      className: "text-destructive!",
      duration: 2000,
    });
  };

  if (!email) {
    return <Navigate to="/auth/signup" replace />;
  }

  return (
    <div className="flex flex-col justify-center items-center text-primary space-y-6">
      <AuthMobileHeader welcome={false} />

      <img className="size-20 md:size-25" src={maildelivery} alt="CheckmarkAnimation" />

      <section className="flex flex-col justify-center items-center px-2 lg:px-10 space-y-4 text-center text-pretty">
        <span className="text-sm font-semibold">If you entered a correct email address, then you will find a mail containing a verification link in your mailbox.</span>
        <span className="text-sm text-destructive inline-flex justify-center items-center">
          <Info className="size-4 mr-2" />
          Also check spam folder if you cannot see verification mail in mailbox
        </span>
        <span className="text-sm inline-flex justify-center items-center">
          <ClockIcon className="text-green-600 size-4 mr-2" />
          Link has a life span of <b className="ml-1 animate-pulse"> 10 minutes</b>
        </span>

        <span className="mt-4 text-xs md:text-sm">If you didn't receive the verification link or it has expired, click the button below</span>
      </section>

      <Button variant={"ghost"} onClick={() => resendVerificationLink()} className="w-80 h-10 text-sm bg-green-600 text-primary-foreground" disabled={isPending && true}>
        {isPending ? <SpinnerWheel /> : <Send />}
        Resend Verification Mail
      </Button>
    </div>
  );
};
