import ClientLayout from "./ClientLayout";

export const metadata = {
  title: "Luxury Cars",
  description: "Portofoliu React + Next.js + MUI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
