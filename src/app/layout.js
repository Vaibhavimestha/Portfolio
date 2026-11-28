
import "./globals.css";

export const metadata = {
  title: "Vaibhavi | Personal Portfolio",
  description: "Personal portfolio website of Vaibhavi",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}