import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

type Props = { children: ReactNode };

export function MainLayout({ children }: Props) {
  return (
    <>
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-8">{children}</div>
      <Footer />
    </>
  );
}
