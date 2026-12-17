import type { Metadata } from "next";
import "@ant-design/v5-patch-for-react-19";
import "antd/dist/reset.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "医院电子病历编辑器 | EMR",
  description: "综合医院电子病历编辑器交互样例"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
