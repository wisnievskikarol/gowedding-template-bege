import "./globals.css";
import type { Metadata } from "next";
import ClientProvider from "./provider";

export const metadata: Metadata = {
  title: "Claudia & Niklas",
  description: "Zaproszenie ślubne - Claudia & Niklas",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pl">
      <head>
        <script
          defer
          data-site="https://www.gowedding.online/"
          src="https://api.nepcha.com/js/nepcha-analytics.js"
        ></script>
        <link rel="shortcut icon" href="/favicon.png" type="image/png" />
      </head>
      <body className="bg-black text-white antialiased relative selection:bg-editorial-gold selection:text-black">
        <ClientProvider>{children}</ClientProvider>
      </body>
    </html>
  );
}
