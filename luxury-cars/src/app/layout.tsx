import ClientLayout from "./ClientLayout";

export const metadata = {
  title: "Horia's Dealer",
  description: "Portofoliu React + Next.js + MUI",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{backgroundColor: '#f8f9fa'}}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
