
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
            <div className="min-h-screen bg-gray-50">
              <Sidebar />

              <main className="min-h-screen min-w-0 w-[calc(100%-16rem)]">
                {children}
              </main>
            </div>
          </StoreProvider>
        </MSWProvider>
      </body>
    </html>
  );
}
