import { Badge } from "@/components/ui/badge";
import { useIconHover } from "@animateicons/react";
import { ArrowRight02Icon } from "@animateicons/react/huge";
import { useNavigate } from "react-router";

type BadgeLinkType = {
  title: string;
  iconSize: number;
  link: string;
  style: string;
};

export const BadgeLink = (props: BadgeLinkType) => {
  const { ref, triggerProps } = useIconHover({ trigger: "hover" });

  const navigate = useNavigate();

  return (
    <>
      <Badge onClick={() => navigate(props.link)} className={`${props.style}`} variant="link" {...triggerProps}>
        {props.title}
        <ArrowRight02Icon ref={ref} size={props.iconSize} />
      </Badge>
    </>
  );
};
