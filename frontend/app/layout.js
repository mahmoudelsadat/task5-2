import '../styles/globals.scss';
import Header from '@/components/Header';

export const metadata = {
  title: 'Travel Agent System - AI-Powered Trip Planning',
  description: 'Multi-agent travel assistant with LangChain and Gemini AI',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
