import {
  FiGithub,
  FiInstagram,
  FiLinkedin,
  FiMail,
  FiTwitter,
} from "react-icons/fi";
import { socials } from "@/app/data/site";

const icons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
  instagram: FiInstagram,
  mail: FiMail,
};

type SocialLinksProps = {
  className?: string;
  showLabels?: boolean;
};

export default function SocialLinks({
  className = "",
  showLabels = false,
}: SocialLinksProps) {
  return (
    <ul
      className={`social-links ${showLabels ? "social-links--labels" : ""} ${className}`}
      aria-label="Social links"
    >
      {socials.map((social) => {
        const Icon = icons[social.icon];

        return (
          <li key={social.label}>
            <a
              href={social.href}
              target={social.icon === "mail" ? undefined : "_blank"}
              rel={social.icon === "mail" ? undefined : "noopener noreferrer"}
              aria-label={social.label}
              className={`social-link social-link--${social.icon}`}
            >
              <Icon aria-hidden="true" />
              {showLabels ? <span>{social.label}</span> : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
