import type { Metadata } from "next";
import { IBM_Plex_Mono, Lilita_One, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const lilitaOne = Lilita_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-lilita-one",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: "GDGOC University of Ilorin",
  description: "Google Developer Groups on Campus, University of Ilorin",
};

const themeBootstrap = `(() => {
  let savedTheme = null;

  try {
    savedTheme = localStorage.getItem("gdgoc-theme");
  } catch (error) {
    console.error("Unable to read the saved theme preference.", error);
  }

  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.classList.toggle(
    "dark",
    savedTheme === "dark" || (savedTheme !== "light" && prefersDark),
  );
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body
        className={`${outfit.variable} ${lilitaOne.variable} ${ibmPlexMono.variable} font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
