import { useLogOutUser } from "@/api/requests/authqueries";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { SpinnerWheel } from "@/components/ui/spinner";
import { useIconHover } from "@animateicons/react";
import { LogOut } from "@animateicons/react/lucide";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export const SidebarLogOutButton = () => {
  const { ref, triggerProps } = useIconHover({ trigger: "hover" });

  const navigate = useNavigate();

  const { mutate: logoutUser, isPending } = useLogOutUser();

  const logOutAdmin = () => {
    logoutUser(undefined, {
      onSuccess: () => {
        showToast({ state: true });
      },
      onError: (error) => {
        showToast({ state: false, errorMessage: error.message });
      },
    });
  };

  const showToast = ({ state, errorMessage }: { state: boolean; errorMessage?: string }) => {
    if (state) {
      return toast.success("Logged Out Successfully.", {
        className: "text-green-600!",
        onAutoClose: () => {
          navigate("/auth/signin", { replace: true });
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
      <SidebarMenuButton tooltip={"Log Out"} className="font-bold" onClick={logOutAdmin} {...triggerProps} disabled={isPending}>
        {isPending ? <SpinnerWheel /> : <LogOut ref={ref} />}
        <span>Log Out</span>
      </SidebarMenuButton>
    </>
  );
};
