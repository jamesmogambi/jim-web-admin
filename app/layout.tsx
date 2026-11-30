import "./globals.css";

export const metadata = {
  title: "JAMES MOGAMBI | Web Content Manager & Developer",
  description:
    "Web content manager and developer creating responsive websites and meaningful digital experiences.",
};

import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
