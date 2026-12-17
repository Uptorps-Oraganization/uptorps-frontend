import { verifyUserEmail } from "@/api/requests/authqueries";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { CheckmarkCircle01Icon, type CheckmarkCircle01IconHandle } from "@animateicons/react/huge";
import { CircleXIcon } from "@animateicons/react/lucide";
import { Link, SquareArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";

export const EmailVerificationConfirm = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");

  const navigate = useNavigate();

  const [verificationCheckLoading, setVerificationCheckLoading] = useState(true);
  const [verificationStatus, setVericationStatus] = useState<"verified" | "expired" | null>(null);

  const checkmarkRef = useRef<CheckmarkCircle01IconHandle>(null);

  useEffect(() => {
    if (!token) {
      navigate("/", { replace: true });
      return;
    }

    const confirmVerification = async () => {
      const emailverificationRequest = await verifyUserEmail(token as string);

      if (emailverificationRequest.success) {
        setVerificationCheckLoading(false);
        setVericationStatus("verified");
      } else {
        setVerificationCheckLoading(false);
        setVericationStatus("expired");
      }
    };

    confirmVerification();
  }, [token]);

  useEffect(() => {
    if (!verificationCheckLoading && checkmarkRef.current) {
      checkmarkRef.current?.startAnimation();
    }
  }, [verificationCheckLoading]);

  return (
    <>
      <div className="flex flex-col justify-center items-center text-primary text-pretty">
        {verificationCheckLoading && (
          <>
            <section className="py-4">
              <Spinner className="size-6 md:size-8 lg:size-10" />
            </section>
            <p className="animate-pulse">Verification in progress.....</p>
          </>
        )}

        {verificationStatus === "verified" && (
          <>
            <section className="py-4">
              <CheckmarkCircle01Icon ref={checkmarkRef} className="[&_svg]:size-25! md:[&_svg]:size-20! text-green-600" />
            </section>

            <p className="text-lg md:text-xl font-bold transition-all duration-200">Email Verifed Successfully</p>

            <Button
              onClick={() => navigate("/auth/signin", { replace: true })}
              className="w-80 h-12 md:h-10 mt-5 flex flex-row self-center items-center text-sm bg-green-600 text-primary-foreground hover:text-secondary"
            >
              <SquareArrowUpRight />
              Go to Sign In
            </Button>
          </>
        )}

        {verificationStatus === "expired" && (
          <>
            <section className="py-4">
              <CircleXIcon ref={checkmarkRef} className="[&_svg]:size-25! md:[&_svg]:size-20! text-destructive" />
            </section>

            <p className="text-lg md:text-xl font-bold transition-all duration-200">Email Verification Unsuccessful</p>

            <span className="flex flex-row items-center text-sm pt-2">
              <Link className="mr-2" size={12} /> Maybe link has expired
            </span>

            <span className="text-sm pt-2 px-5 text-center">
              If so, please use the button below to sign up with your username, email and password again and request a new verification link
            </span>

            <Button
              variant={"destructive"}
              onClick={() => navigate("/auth/signup", { replace: true })}
              className="w-80 h-12 md:h-10 mt-5 flex flex-row self-center items-center text-sm "
            >
              <SquareArrowUpRight />
              Go to Sign Up
            </Button>
          </>
        )}
      </div>
    </>
  );
};
