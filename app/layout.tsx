import { PrismicPreview } from '@prismicio/next';
import { Analytics } from '@vercel/analytics/react';
import NavigationBar from '@/components/navigation/navigation-bar';
import Providers from '@/components/providers';
import { createClient, repositoryName } from '@/lib/prismic';
import type { FC, ReactElement, ReactNode } from 'react';
import '../styles/globals.css';
import Footer from '@/components/footer';
import homeContent from '@/content/home.json';
import news from '@/content/news.json';
import blogPosts from '@/content/blog.json';
import type { Viewport } from 'next';
import { Figtree } from 'next/font/google';
import localFont from 'next/font/local';

const figtree = Figtree({ subsets: ['latin'], variable: '--font-figtree' });

/** Figtree's two arrows, which its latin subset leaves out. */
const figtreeArrows = localFont({
  src: '../fonts/figtree-arrows.woff2',
  variable: '--font-figtree-arrows',
  weight: '300 900',
  declarations: [{ prop: 'unicode-range', value: 'U+2190, U+2192' }],
  adjustFontFallback: false,
  preload: false,
});

type LayoutProps = {
  readonly children: ReactNode;
};

export const viewport: Viewport = {
  minimumScale: 1,
  initialScale: 1,
  width: 'device-width',
  viewportFit: 'cover',
};

const Layout: FC<LayoutProps> = async ({ children }): Promise<ReactElement> => {
  const client = createClient();
  const { data: settings } = await client.getSingle('settings');
  const { data } = await client.getSingle('home');

  return (
    <html
      lang="en"
      className={`${figtree.variable} ${figtreeArrows.variable}`}
      suppressHydrationWarning
    >
      <body className="bg-white pt-16 dark:bg-gray-900">
        <Providers>
          <PrismicPreview repositoryName={repositoryName}>
            <NavigationBar
              // items={settings.navigation}
              projects={data.projects}
              news={news}
              summits={data.summits}
              blogPosts={blogPosts}
            />
            {children}
            <Footer
              navigation={settings.navigation}
              description={homeContent.description}
              projects={data.projects}
              community={homeContent.community.items}
            />
          </PrismicPreview>
        </Providers>
        <Analytics />
      </body>
    </html>
  );
};

export default Layout;
