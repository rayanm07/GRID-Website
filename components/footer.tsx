"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { siteConfig, images, socialLinks } from "@/constants/config";
import { Icon } from "@/components/ui/icon-map";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 font-semibold">
              <Image src={images.logo} alt={`${siteConfig.name} logo`} width={28} height={28} />
              <span>{siteConfig.name}</span>
            </div>
            <p className="mt-3 text-sm text-muted">{siteConfig.description}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              {siteConfig.location}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold">Connect</h3>
            <ul className="mt-4 flex items-center gap-3">
              {socialLinks.map((link) => (
                <li key={link.id}>
                  <motion.a
                    href={link.url}
                    target={link.id === "email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    whileHover={{ y: -4, scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <Icon name={link.icon} className="h-4 w-4" />
                  </motion.a>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-4 block text-sm text-muted transition-colors hover:text-accent"
            >
              {siteConfig.contactEmail}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-center text-xs text-muted">
          © {siteConfig.copyrightYear} {siteConfig.name} — {siteConfig.fullName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
