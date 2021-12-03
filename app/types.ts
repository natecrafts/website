// Plain data shared by the React UI and the Astro pages.
export interface Post {
  slug: string;
  title: string;
  summary: string;
  date: string;
  tags: string[];
  minutes: number;
}
