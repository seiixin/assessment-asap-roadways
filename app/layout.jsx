import './globals.css';

export const metadata = {
  title: 'Assessment App',
  description: 'Full Stack Assessment Project',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
