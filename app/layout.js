import LanguageProvider from "./Language";
import "./globals.css";
import Social from "./social";
export const metadata = { title: "My portfolio" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><LanguageProvider>{children}
        <Social /></LanguageProvider></body>
    </html>
  );
}