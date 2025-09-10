export type ScrapedData = {
  id: string;
  sourceUrl: string;
  linkedIn: string | null;
  facebook: string | null;
  twitter: string | null;
  instagram: string | null;
  tiktok: string | null;
  error?: string;
};
