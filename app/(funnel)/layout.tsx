import type { Metadata } from "next";
import { FunnelHeader, FunnelFooter } from "@/components/funnel/Chrome";

/* Ad funnel shell: no site navigation, so paid traffic has one way forward. Not indexed. */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function FunnelLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <FunnelHeader />
      <main id="main" className="page f-page">
        {children}
      </main>
      <FunnelFooter />
    </>
  );
}
