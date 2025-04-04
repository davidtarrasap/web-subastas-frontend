import "./globals.css";
import Footer from "@/components/Footer/Footer";
import { AuctionsProvider } from "@/context/AuctionContext";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="body">
        <AuctionsProvider>
          <main>{children}</main>
          <Footer />
        </AuctionsProvider>
      </body>
    </html>
  );
}
