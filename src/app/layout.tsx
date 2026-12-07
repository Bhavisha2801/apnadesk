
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
              {/* Fixed Sidebar */}
              <Sidebar />

              {/* Main Content */}
              <main className="ml-64 min-h-screen min-w-0">
                {children}
              </main>
            </div>
          </StoreProvider>
        </MSWProvider>
      </body>
    </html>
  );
}
