import "./globals.css";

export const metadata = {
  title: "Haanji Amritsari Kulchas | Authentic Punjabi Food in Thaltej, Ahmedabad",
  description: "Authentic Amritsari kulchas & Punjabi cuisine in Shakti Extol, Thaltej. Clay tandoor cooked, family recipes. Order now: 087805 93527",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
