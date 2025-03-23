import "./globals.css";
import Footer from "@/components/Footer/Footer";
import { BidsProvider } from "@/context/BidContext";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="body">
        <BidsProvider>
          <main>{children}</main>
          <Footer />
        </BidsProvider>
      </body>
    </html>
  );
}
