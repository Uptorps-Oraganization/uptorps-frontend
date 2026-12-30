import { Badge } from "@/components/ui/badge";
import { useIconHover } from "@animateicons/react";
import { useNavigate } from "react-router";

type BadgeLinkType = {
  title: string;
  icon: any;
  iconSize: number;
  link: string;
  style: string;
};

export const BadgeLink = (props: BadgeLinkType) => {
  const { ref, triggerProps } = useIconHover({ trigger: "hover" });

  const navigate = useNavigate();

  const BadgeIcon = props.icon;

  return (
    <>
      <Badge onClick={() => navigate(props.link)} className={`${props.style}`} variant="link" {...triggerProps}>
        {props.title}
        <BadgeIcon ref={ref} size={props.iconSize} />
      </Badge>
    </>
  );
};
