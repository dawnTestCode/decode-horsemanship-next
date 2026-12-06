import type { Metadata } from "next";
import PageLayout from "@/components/layout/PageLayout";

const title = "Mustang Immersion — Private half-day and full-day sessions with a wild horse";
const description =
  "Private half-day (3–4 hrs) and full-day (6–7 hrs) sessions working directly with a BLM mustang learning to trust humans. Contact for pricing.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Decode Horsemanship",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function MustangLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageLayout>{children}</PageLayout>;
}
