import "./globals.css";
import Footer from "@/components/Footer/Footer";
import { AuctionsProvider } from "@/context/AuctionContext";
import { BidsProvider } from "@/context/bidContext";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="body">
        <AuctionsProvider>
          <BidsProvider>
            <main>{children}</main>
            <Footer />
          </BidsProvider>
        </AuctionsProvider>
      </body>
    </html>
  );
}
