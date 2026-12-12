import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "SkillAccess",
  description: "在自己的步調裡練習門市技能。 Practice retail skills at your own pace.",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-Hant"><body>{children}</body></html>
}
