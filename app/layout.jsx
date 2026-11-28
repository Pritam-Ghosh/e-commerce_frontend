import "./globals.css";
import Header from "@/components/atom/Header"
import Footer from "@/components/atom/Footer"
import StoreProvider from "@/provider/StoreProvider"
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body>
        <StoreProvider>
          <Header />
          {children}
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
