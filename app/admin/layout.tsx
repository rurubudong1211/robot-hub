import "./admin.css";
export const metadata = { title: { default: "管理端", template: "%s · Robot Hub 管理端" }, robots: { index: false, follow: false } };
export default function AdminRootLayout({ children }: { children: React.ReactNode }) { return children; }
