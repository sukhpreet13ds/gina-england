import "animate.css";
import "./globals.css";
import "./responsive.css";

export const metadata = {
  title: "Gina England Photography | Professional Headshots in Ocala, FL",
  description:
    "Professional studio and on-site headshots in Ocala, Florida. Look like yourself, at your best.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
