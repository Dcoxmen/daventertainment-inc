import { existsSync, statSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Contact from "@/components/Contact";
import { RESUME_FILE } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact | David Cox",
  description:
    "Contact David Cox and Daventertainment Inc about a web, AI or e-commerce project, or a contract or full-time role.",
  alternates: { canonical: "/contact" },
};

const resumePath = path.join(process.cwd(), "public", RESUME_FILE);
const resume = existsSync(resumePath)
  ? { href: `/${RESUME_FILE}`, size: `${(statSync(resumePath).size / 1_000_000).toFixed(1)} MB` }
  : undefined;

export default function ContactPage() {
  return <Contact resume={resume} />;
}
