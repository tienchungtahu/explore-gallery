// app/layout.tsx
import { Open_Sans } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { cn } from "@/lib/utils";
import "./globals.css";
import Providers from "@/components/provider/provider";

const openSans = Open_Sans({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={cn(openSans.className, "bg-white dark:bg-[#313338]")}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <Providers>
          {children}
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
