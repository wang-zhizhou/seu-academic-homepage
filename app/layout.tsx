import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wangzhi Zhou｜Southeast University",
  description: "东南大学本科生个人学术主页：研究兴趣、项目经历、课程与学术活动。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  openGraph: {
    title: "Wangzhi Zhou｜Academic Homepage",
    description: "Research interests, selected projects, coursework, and academic activities.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="js">
      <body>
        <noscript>
          <style>{`
            .js [data-reveal],
            .js [data-reveal] * {
              opacity: 1 !important;
              translate: none !important;
            }
          `}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
