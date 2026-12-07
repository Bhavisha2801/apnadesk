
import "./globals.css";

import MSWProvider from "../providers/MSWProvider";
import StoreProvider from "../providers/StoreProvider";
import Sidebar from "../components/layout/Sidebar";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <MSWProvider>
          <StoreProvider>
            <div className="grid min-h-screen grid-cols-[16rem_minmax(0,1fr)] bg-gray-50">
              <Sidebar />

              <main className="min-w-0 w-full">
                {children}
              </main>
            </div>
          </StoreProvider>
        </MSWProvider>
      </body>
    </html>
  );
}
