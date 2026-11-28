import {
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

import { SiSubstack } from "react-icons/si";
import { Mail } from "lucide-react";

export const socials = [
  {
    name: "LinkedIn",
    description: "Let's connect professionally.",
    icon: FaLinkedin,
    href: "www.linkedin.com/in/naman-mehrotra-5290b428b",
  },
  {
    name: "GitHub",
    description: "Explore what I'm building.",
    icon: FaGithub,
    href: "https://github.com/NamanHub25",
  },
  {
    name: "Substack",
    description: "Thoughts, ideas and curiosity.",
    icon: SiSubstack,
    href: "https://substack.com/@namanmehrotra",
  },
  {
    name: "Email",
    description: "A good old-fashioned conversation.",
    icon: Mail,
    href: "namanjunover@gmail.com",
  },
];