import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

/* The main website's chrome. The ad funnel (/audit) lives in its own group without it. */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main id="main" className="page">
        {children}
      </main>
      <Footer />
    </>
  );
}
