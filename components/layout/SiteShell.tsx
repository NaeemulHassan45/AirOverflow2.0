import { ParticleCanvas } from "@/components/effects/ParticleCanvas";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  return (
    <>
      <ParticleCanvas />
      <Navbar />
      <main className="site-main">{children}</main>
      <Footer />
    </>
  );
}
