import "./globals.css";
import Menu from "./components/Menu";
import Header from "./components/Header";

export const metadata = {
  title: "Portfólio Pessoal",
  description: "Exemplo Next.js com Menu",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <Menu />
        <main>{children}</main>
        <footer style={{ textAlign: "center", padding: "12px 0", color: "#666" }}>
          © 2025
        </footer>
      </body>
    </html>
  );
}
