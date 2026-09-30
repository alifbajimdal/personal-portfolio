import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import NavigationBar from "@/components/navigation-bar";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ['400', '500', '600', '700']
});

export const metadata: Metadata = {
  title: 'Portfolio Test',
  description: "Coming Soon...",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={`${jakartaSans.className} h-full antialiased`}>
        <NavigationBar/>
        <main>{children}</main>
      </body>
    </html>
  );
}
