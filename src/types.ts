export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  description: string;
  category: 'safety' | 'innovation' | 'standards' | 'milestone';
}

export interface OrgNode {
  id: string;
  name: string;
  title: string;
  description: string;
  parentId?: string;
  subdepartments?: string[];
}

export interface ResearchCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  isHighlighted?: boolean;
}

export interface ProjectItem {
  id: string;
  name: string;
  period: string;
  client: string;
  status: '진행중' | '완료';
  category: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
}

export interface NoticeItem {
  id: string;
  title: string;
  date: string;
  views: number;
  author: string;
  isImportant?: boolean;
  content: string;
}

export interface PartnerLogo {
  id: string;
  name: string;
  type: string;
}

export interface InquiryFormData {
  name: string;
  affiliation: string;
  contact: string;
  email: string;
  title: string;
  content: string;
}
