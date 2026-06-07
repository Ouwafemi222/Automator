import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-surface">{children}</main>
      <Footer />
    </>
  );
}
