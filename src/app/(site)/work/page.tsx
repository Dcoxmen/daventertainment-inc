import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import WorkCards from "@/components/work/WorkCards";
import { APPS } from "@/content/apps";

export const metadata: Metadata = {
  title: "Work | David Cox",
  description:
    "Featured apps by David Cox, including AI assistants, audit engines, analytics platforms, and SaaS products.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <PageIntro label="Featured work" title="Apps built for real businesses.">
        AI assistants, audit engines, data platforms, sales software and an e-commerce site.
      </PageIntro>
      <WorkCards apps={APPS} />
    </>
  );
}
