declare module '@/content/home.json' {
  import type { HomeDocumentData } from '@/prismicio-types';

  /** Homepage, about page and footer text. It replaces the older text in Prismic. */
  const home: {
    metaDescription: string;
    title: string;
    description: string;
    about: {
      title: string;
      description: string;
      content: HomeDocumentData['about_content'];
    };
    community: {
      title: string;
      description: string;
      items: HomeDocumentData['community_outlinks'];
    };
  };

  export default home;
}
