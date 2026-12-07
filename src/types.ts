export type Language = 'mr' | 'hi' | 'en';

export type UserRole = 'farmer' | 'admin';

export interface UserProfile {
  id: string;
  role: UserRole;
  name: string;
  mobile: string;
  email?: string;
  village: string;
  district: string;
  state: string;
  latitude?: number | null;
  longitude?: number | null;
  preferredLanguage: Language;
  authProvider: 'password' | 'google' | 'admin';
  createdAt: string;
}

export interface DiscussionComment {
  id: string;
  postId: string;
  parentCommentId: string | null;
  authorId: string;
  authorName: string;
  district: string;
  state: string;
  authorRole: UserRole;
  body: string;
  createdAt: string;
}

export interface DiscussionPost {
  id: string;
  authorId: string;
  authorName: string;
  district: string;
  state: string;
  authorRole: UserRole;
  cropCategory: string;
  title: string;
  body: string;
  createdAt: string;
  comments: DiscussionComment[];
}

export interface DiscussionTotals {
  totalPosts: number;
  totalComments: number;
  totalReplies: number;
}

export type ComplaintStatus = 'Pending' | 'In Progress' | 'Resolved';

export interface FarmerComplaint {
  id: string;
  authorId: string;
  authorName: string;
  village: string;
  district: string;
  state: string;
  title: string;
  description: string;
  photoUrl: string | null;
  status: ComplaintStatus;
  adminNote: string | null;
  createdAt: string;
  updatedAt: string;
}

export type AnnouncementCategory = 'announcement' | 'education' | 'scheme';

export interface AnnouncementItem {
  id: string;
  authorId: string;
  category: AnnouncementCategory;
  title: string;
  body: string;
  createdAt: string;
  updatedAt: string;
}

export interface FarmingMediaItem {
  id: string;
  authorId: string;
  title: string;
  description: string;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  createdAt: string;
}

export type VideoCategory =
  | 'Crop Care'
  | 'Organic Farming'
  | 'Irrigation'
  | 'Fertilizers'
  | 'Pest Control'
  | 'Modern Farming';

export interface FarmingVideoItem {
  id: string;
  authorId: string;
  title: string;
  description: string;
  cropName: string;
  category: VideoCategory;
  videoUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface PlantChatMessage {
  id: string;
  userId: string;
  role: 'user' | 'model';
  language: Language;
  farmerName: string;
  district: string;
  state: string;
  text: string;
  imageUrl: string | null;
  createdAt: string;
}

export interface AdminOverviewStats {
  totalUsers: number;
  totalPosts: number;
  totalComments: number;
  totalReplies: number;
  totalComplaints: number;
  pendingComplaints: number;
  inProgressComplaints: number;
  resolvedComplaints: number;
  totalAnnouncements: number;
  totalMedia: number;
}

export interface LegendTimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface LegendLocaleContent {
  name: string;
  title: string;
  eraOrLifespan: string;
  shortIntro: string;
  fullBackground: string;
  educationAndCareer: string;
  majorAchievements: string[];
  agricultureContributions: string[];
  ruralDevelopmentContributions: string[];
  schemesAndInitiatives: string[];
  timeline: LegendTimelineEvent[];
  legacyAndLessons: string;
  sources: string[];
}

export interface LegendProfile {
  id: string;
  slug: string;
  photoUrl: string;
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
  translations: Record<Language, LegendLocaleContent>;
  createdAt: string;
  updatedAt: string;
}

export type WeightUnit = 'kg' | 'quintal' | 'tonne';
export type LandUnit = 'acre' | 'hectare' | 'guntha';

export type ExpenseCategoryKey =
  | 'seeds'
  | 'fertilizers'
  | 'pesticides'
  | 'labour'
  | 'tractor'
  | 'diesel'
  | 'electricity'
  | 'irrigation'
  | 'land_prep'
  | 'transport'
  | 'packaging'
  | 'storage'
  | 'land_rent'
  | 'loan_interest'
  | 'other'
  | 'custom';

export interface CropExpenseItem {
  id: string;
  category: ExpenseCategoryKey;
  customName: string;
  date: string;
  amount: number;
  note: string;
}

export interface CropSaleItem {
  id: string;
  date: string;
  quantity: number;
  unit: WeightUnit;
  pricePerUnit: number;
  note: string;
}

export interface CropProfitInput {
  farmerName: string;
  village: string;
  district: string;
  cropName: string;
  season: string;
  landArea: number;
  landUnit: LandUnit;
  startDate: string;
  harvestDate: string;
  expenses: CropExpenseItem[];
  harvestedQty: number;
  harvestUnit: WeightUnit;
  sales: CropSaleItem[];
  additionalIncome: number;
  additionalIncomeNote: string;
}

export interface ExpenseCategoryBreakdown {
  key: string;
  category: ExpenseCategoryKey;
  customName?: string;
  amount: number;
  percent: number;
}

export interface CropProfitSummary {
  landAreaAcres: number;
  totalExpenses: number;
  totalCropSalesIncome: number;
  additionalIncome: number;
  totalIncome: number;
  netProfitLoss: number;
  isProfit: boolean;
  isLoss: boolean;
  harvestedKg: number;
  harvestedQuintals: number;
  harvestedInHarvestUnit: number;
  totalSoldKg: number;
  totalSoldQuintals: number;
  totalSoldInHarvestUnit: number;
  remainingStockKg: number;
  remainingStockInHarvestUnit: number;
  oversoldWarning: boolean;
  costPerAcre: number;
  costPerQuintal: number;
  avgSellingPricePerQuintal: number;
  avgSellingPricePerHarvestUnit: number;
  profitPerAcre: number;
  profitMarginPercent: number | null;
  breakEvenPricePerQuintal: number;
  breakEvenPricePerHarvestUnit: number;
  categoryBreakdown: ExpenseCategoryBreakdown[];
}

export interface SavedCropProfitReport {
  id: string;
  userId: string;
  input: CropProfitInput;
  summary: CropProfitSummary;
  createdAt: string;
  updatedAt: string;
}

export type AdminPostStatus = 'published' | 'draft';

export interface AdminPostImage {
  url: string;
  caption: string;
}

export interface AdminNewsPost {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  description: string;
  translations?: Partial<Record<Language, string>>;
  label?: string;
  theme?: 'default' | 'innovation';
  images: AdminPostImage[];
  videoUrl: string | null;
  videoTitle: string;
  videoDescription: string;
  status: AdminPostStatus;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}
