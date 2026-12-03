// components/SocialIcons.tsx
// npm i react-icons
import { FaFacebookF, FaInstagram } from "react-icons/fa";
import type { IconType } from "react-icons";

type SocialIconsProps = {
  facebookUrl?: string;
  instagramUrl?: string;
  size?: number; // icon size in px
  className?: string;
};

type SocialLink = {
  label: string;
  href: string;
  Icon: IconType;
  hoverClass: string;
};

export default function SocialIcons({
  facebookUrl = "https://www.facebook.com/bodycalibrationist",
  instagramUrl = "https://www.instagram.com/bodycalibrationist",
  size = 24,
  className = "",
}: SocialIconsProps) {
  const links: SocialLink[] = [
    {
      label: "Facebook",
      href: facebookUrl,
      Icon: FaFacebookF,
      hoverClass: "hover:text-[#0866FF]",
    },
    {
      label: "Instagram",
      href: instagramUrl,
      Icon: FaInstagram,
      hoverClass: "hover:text-[#E4405F]",
    },
  ];

  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {links.map(({ label, href, Icon, hoverClass }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className={`inline-flex items-center justify-center rounded-full p-1.5 transition-colors hover:bg-cream/70 ${hoverClass} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900`}
          >
            <Icon size={size} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

// Usage:
// import SocialIcons from "@/components/SocialIcons";
//
// <SocialIcons
//   facebookUrl="https://www.facebook.com/your-page"
//   instagramUrl="https://www.instagram.com/your-page"
//   size={28}
// />