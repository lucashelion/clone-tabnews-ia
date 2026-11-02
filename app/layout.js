import './globals.css';

export const metadata = { title: 'Desafio das 5 perguntas' };

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
