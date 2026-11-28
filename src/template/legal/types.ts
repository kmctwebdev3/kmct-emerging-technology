export interface LegalContentData {
  title?: string;
  content?: any;
  lastUpdated?: string;
}

export interface LegalPageData {
  legalContent?: LegalContentData;
}
