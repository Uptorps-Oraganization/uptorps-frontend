import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { CheckmarkCircle01Icon, type CheckmarkCircle01IconHandle } from "@animateicons/react/huge";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export const EmailVerificationConfirm = () => {
  //const { token } = useParams();
  const navigate = useNavigate();
  const [verificationCheckLoading, setVerificationCheckLoading] = useState(false);
  const [verificationConfirmLoading, setVerificationConfirmLoading] = useState(false);

  const checkmarkRef = useRef<CheckmarkCircle01IconHandle>(null);

  const confirmVerification = () => {
    setVerificationConfirmLoading(true);
    setTimeout(() => {
      setVerificationConfirmLoading(false);
      navigate("/userpage/learneractionpage/dashboard", { replace: true });
      showToast();
    }, 3000);
  };

  const showToast = () => {
    return toast.success("Email verification Confirmed.", {
      className: "text-green-600!",
      onAutoClose: () => {
        navigate("/userpage/learneractionpage/dashboard", { replace: true });
      },
      duration: 1000,
    });
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setVerificationCheckLoading(true);
    }, 3000);

    return () => clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (verificationCheckLoading && checkmarkRef.current) {
      checkmarkRef.current?.startAnimation();
    }
  }, [verificationCheckLoading]);

  return (
    <>
      <div className="flex flex-col justify-center items-center text-primary text-pretty">
        <section className="py-4">
          {verificationCheckLoading ? (
            <CheckmarkCircle01Icon ref={checkmarkRef} className="[&_svg]:size-25! md:[&_svg]:size-20! text-green-600" />
          ) : (
            <Spinner className="size-6 md:size-8 lg:size-10" />
          )}
        </section>

        {verificationCheckLoading ? (
          <p className="text-lg md:text-xl font-bold transition-all duration-200">Email Verifed Successfully</p>
        ) : (
          <p className="animate-pulse">Verification in progress.....</p>
        )}

        {verificationCheckLoading && (
          <Button
            onClick={() => confirmVerification()}
            className="w-80 h-12 md:h-10 mt-6 flex flex-row self-center items-center text-sm bg-green-600 text-primary-foreground hover:text-secondary"
          >
            {verificationConfirmLoading ? <Spinner /> : <ArrowRight />}
            Go to Dashboard
          </Button>
        )}
      </div>
    </>
  );
};
