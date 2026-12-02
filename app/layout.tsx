import type { Metadata } from "next";
import { LabReadyProvider } from "@/components/providers/LabReadyProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "LabReady — Engineering Laboratory & Viva Preparation",
  description:
    "Upload your lab manual. Understand the experiment. Prepare your viva. Walk into the lab confidently.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#F6F5F0] text-[#141619] font-sans selection:bg-[#B7F34D] selection:text-[#141619]">
        <LabReadyProvider>{children}</LabReadyProvider>
      </body>
    </html>
  );
}
