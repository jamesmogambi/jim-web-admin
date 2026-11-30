import "./globals.css";

export const metadata = {
  title: "James Mogambi | Web Content Manager & Digital Experiences",
  description:
    " Web Content Manager that crafts purposeful, responsive websites and manage digital experiences that put users first.",
  openGraph: {
    title: "James Mogambi | Web Content Manager",
    description:
      "I craft web presences and manage digital experiences. Explore my projects, skills, and background.",
    type: "website",
  },
};

import type { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
