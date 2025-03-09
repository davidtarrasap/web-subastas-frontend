import "./globals.css";
import Footer from "@/components/Footer/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="body">
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
