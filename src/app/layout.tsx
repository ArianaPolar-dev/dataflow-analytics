import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DataFlow Analytics - Plataforma SaaS de Análisis',
  description: 'Plataforma SaaS que permite a startups y pymes analizar métricas de negocio en tiempo real',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
