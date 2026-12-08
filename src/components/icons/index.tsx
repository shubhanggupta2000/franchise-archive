import type { ComponentType } from "react";
import ArrowverseLogo from "../assets/arrowverse.svg";
import DceuLogo from "../assets/dc_comics_2016.svg";
import DcuLogo from "../assets/DC_Studios.svg";
import GotLogo from "../assets/House_Targaryen.png";
import JamesBondLogo from "../assets/007.svg";
import McuLogo from "../assets/avengers.svg";
import StarWarsLogo from "../assets/Star_wars.svg";
import WizardingWorldLogo from "../assets/Wizarding_World.svg";

type IconProps = { className?: string };

const imageIcon = (src: string, alt: string): ComponentType<IconProps> =>
  function FranchiseImageIcon({ className }) {
    return <img src={src} alt={alt} className={className} />;
  };

function EmptyIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    />
  );
}

export const franchiseIcons: Record<string, ComponentType<IconProps>> = {
  mcu: imageIcon(McuLogo, "Avengers logo"),
  arrowverse: imageIcon(ArrowverseLogo, "Arrowverse logo"),
  dceu: imageIcon(DceuLogo, "DC Comics logo"),
  dcu: imageIcon(DcuLogo, "DC Studios logo"),
  "fast-furious": EmptyIcon,
  "middle-earth": EmptyIcon,
  "star-wars": imageIcon(StarWarsLogo, "Star Wars logo"),
  "wizarding-world": imageIcon(WizardingWorldLogo, "Wizarding World logo"),
  "x-men": EmptyIcon,
  jamesBond: imageIcon(JamesBondLogo, "James Bond 007 logo"),
  gotUniverse: imageIcon(GotLogo, "Targaryen sigil"),
};