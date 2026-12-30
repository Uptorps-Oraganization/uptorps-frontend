import { Button } from "@/components/ui/button";
import { useIconHover } from "@animateicons/react";

type ButtonWithMotionIconType = {
  title: string;
  icon: any;
  onClick: () => void;
  disabled?: boolean;
};

export const ButtonWithMotionIcon = (props: ButtonWithMotionIconType) => {
  const { ref, triggerProps } = useIconHover({ trigger: "hover" });

  const ButtonIcon = props.icon;

  return (
    <>
      <Button className="w-full h-12 md:max-w-fit md:h-10 md:px-10 text-sm" onClick={props.onClick} {...triggerProps} disabled={props.disabled}>
        <ButtonIcon ref={ref} />
        {props.title}
      </Button>
    </>
  );
};
