import "./globals.css";

export const metadata = {
  title: "Acesso Privado Liberado",
  description: "Comunidade exclusiva"
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}