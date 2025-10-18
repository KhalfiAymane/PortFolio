import './globals.css';

export const metadata = {
  title: 'Aymane Khalfi Portfolio',
  description: 'Portfolio of Aymane Khalfi, Full-Stack Developer & Data Analyst',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}