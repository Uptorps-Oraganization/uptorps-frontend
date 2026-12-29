import { useLogOutUser } from "@/api/requests/authqueries";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { SpinnerWheel } from "@/components/ui/spinner";
import { useAuthState } from "@/contextproviders/AuthContextProvider";
import { queryClient } from "@/contextproviders/QueryProvider";
import { useIconHover } from "@animateicons/react";
import { LogOut } from "@animateicons/react/lucide";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export const SidebarLogOutButton = () => {
  const { ref, triggerProps } = useIconHover({ trigger: "hover" });
  const { setAuthData } = useAuthState();

  const navigate = useNavigate();

  const { mutate: logoutUser, isPending } = useLogOutUser();

  const logOutAdmin = () => {
    logoutUser(undefined, {
      onSuccess: async () => {
        await queryClient.cancelQueries();

        setAuthData(null);

        queryClient.clear();

        showToast(true);
      },
      onError: () => {
        showToast(false);
      },
    });
  };

  const showToast = (state: boolean) => {
    if (state) {
      return toast.success("Logged out successfully.", {
        className: "text-green-600!",
        onAutoClose: () => {
          navigate("/auth/signin", { replace: true });
        },
        duration: 2000,
      });
    }

    return toast.error("Unable to log out.", {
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
