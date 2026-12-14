import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "SkillAccess",
  description: "Practice retail tasks at your own pace, check each item and choose which skills to share.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>
}
