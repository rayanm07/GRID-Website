import {
  GraduationCap,
  Hammer,
  FlaskConical,
  Users,
  Trophy,
  Network,
  Code2,
  Megaphone,
  Microscope,
  UserCog,
  Heart,
  Zap,
  MessageCircle,
  Clock,
  HandHeart,
  BookOpen,
  Sparkles,
  ShieldCheck,
  Mail,
  type LucideIcon,
} from "lucide-react";
import { InstagramIcon, LinkedInIcon, GitHubIcon } from "@/components/ui/brand-icons";

export const iconMap: Record<string, LucideIcon> = {
  GraduationCap,
  Hammer,
  FlaskConical,
  Users,
  Trophy,
  Network,
  Code2,
  Megaphone,
  Microscope,
  UserCog,
  Heart,
  Zap,
  MessageCircle,
  Clock,
  HandHeart,
  BookOpen,
  Sparkles,
  ShieldCheck,
  Instagram: InstagramIcon as unknown as LucideIcon,
  Linkedin: LinkedInIcon as unknown as LucideIcon,
  Github: GitHubIcon as unknown as LucideIcon,
  Mail,
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Comp = iconMap[name] ?? Sparkles;
  return <Comp className={className} aria-hidden="true" />;
}
