import ChatKitScriptLoader from "@/components/ChatKitScriptLoader";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AgentKit demo",
  description: "Demo of ChatKit with hosted workflow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Client component will load the ChatKit script and dispatch events */}
        <ChatKitScriptLoader />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
