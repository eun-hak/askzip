export type ContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'steps'; steps: { step: number; title: string; description: string }[] }
  | { type: 'faq'; items: { question: string; answer: string }[] }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | { type: 'warning'; text: string }
  | { type: 'tip'; text: string }
  | { type: 'notice'; text: string }
  | {
      /** 실제 수행 과정 스크린샷. 파일은 public/images/articles/<slug>/ 에 배치 */
      type: 'image';
      src: string;
      alt: string;
      caption?: string;
      width?: number;
      height?: number;
    };

export interface Article {
  slug: string;
  title: string;
  description: string;
  category: string;
  tags: string[];
  publishedAt: string;
  updatedAt: string;
  /** 글 전체를 공식 자료와 다시 대조한 날. 실제로 대조했을 때만 적습니다 */
  checkedAt?: string;
  readingTime: number;
  toc: { id: string; title: string }[];
  summary: { label: string; value: string }[];
  content: ContentBlock[];
  relatedSlugs: string[];
}
