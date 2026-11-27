import "./globals.css";
import Header from "@/components/atom/Header"
import Footer from "@/components/atom/Footer"
export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body>
<Header/>
        {children}
<Footer/>
      </body>
    </html>
  );
}
