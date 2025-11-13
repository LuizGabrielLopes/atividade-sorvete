import './globals.css';

export const metadata = {
  title: 'Sistema de Sorveteria',
  description: 'Sistema de gerenciamento de estoque de sorveteria',
};

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}