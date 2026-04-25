import { ReactNode } from "react";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { WhatsAppButton } from "./whatsapp-button";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col min-h-[100dvh] w-full bg-background selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <main className="flex-grow w-full">{children}</main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
