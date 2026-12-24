import type { Metadata } from "next";
import { Contributions } from "@/components/sections/Contributions";

export const metadata: Metadata = {
  title: "Contributions",
  description: "Apps and tools Fahad Ali has built: planning calculators, master plan generators, maps and everyday apps, each with its link.",
  alternates: { canonical: "/contributions" },
};

export default function Page() {
  return (
    <main id="main" className="main">
      <Contributions />
    </main>
  );
}
