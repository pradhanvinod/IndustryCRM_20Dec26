import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ABC Industries | Business Command Centre',
  description: 'Business operations and performance command centre for ABC Industries.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
