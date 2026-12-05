import type { Metadata } from "next";
import { Lora, Raleway } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "StretchPulse — Mindful Pomodoro & Stretch Reminder",
  description:
    "Calm Pomodoro-style focus and guided stretch reminder with tactile dial timer, soft audio chimes, and daily wellness stats.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${lora.variable} ${raleway.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-bg font-sans text-fg antialiased selection:bg-primary/20 selection:text-fg">
        {children}
      </body>
    </html>
  );
}
