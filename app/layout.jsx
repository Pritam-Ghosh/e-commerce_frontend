import "./globals.css";
import ConditionalHeader from "@/components/atom/ConditionalHeader"
import Footer from "@/components/atom/Footer"
import StoreProvider from "@/provider/StoreProvider"
import AuthProvider from "@/provider/AuthProvider"
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body>
        <StoreProvider>
        <AuthProvider>
          <ConditionalHeader />
          {children}
          <Footer />
        </AuthProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
