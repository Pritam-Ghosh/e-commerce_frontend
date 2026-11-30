import "./globals.css";
import ConditionalHeader from "@/components/atom/ConditionalHeader"
import Footer from "@/components/atom/Footer"
import StoreProvider from "@/provider/StoreProvider"
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body>
        <StoreProvider>
          <ConditionalHeader />
          {children}
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
