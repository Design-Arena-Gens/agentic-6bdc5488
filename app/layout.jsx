export const metadata = {
  title: 'SPA Serenidad',
  description: 'Rel?jate y reserva tus citas en l?nea',
};

import './globals.css';

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {children}
      </body>
    </html>
  );
}
