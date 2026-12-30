import type { ReactNode } from "react";
import Footer from "@/components/Footer";

interface EditorialShellProps {
  rail: ReactNode;
  children: ReactNode;
}

export default function EditorialShell({ rail, children }: EditorialShellProps) {
  return (
    <div className="min-h-screen max-w-[1200px] mx-auto px-gutter-md sm:px-gutter-xl py-gutter-lg lg:py-section">
      <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-gutter-xl lg:gap-section items-start">
        {rail}
        <main className="flex flex-col gap-gutter-xl min-w-0">
          {children}
          <Footer />
        </main>
      </div>
    </div>
  );
}
