export interface PackageCardItem {
  experienceSlug: string;
  experienceTitle: string;
  destination: string;
  country: string;
  flagUrl: string;
  duration: string;
  altitude: string;
  heroImage: string;
  packageId: string;
  packageName: string;
  badge?: string;
  summary: string;
  priceDisplay: string;
  currency: string;
  priceNumeric: number;
  inclusions: string[];
  notIncludedNote?: string;
}

export interface ShowPackagesOutput {
  heading: string;
  items: PackageCardItem[];
}

export interface MediaPhotoItem {
  url: string;
  alt: string;
  destination: string;
  experienceTitle: string;
}

export interface MediaVideoItem {
  id: string;
  country: string;
  flagUrl: string;
  categoryLabel: string;
  caption: string;
  videoUrl: string;
  posterImage: string;
}

export interface ShowMediaOutput {
  heading: string;
  photos: MediaPhotoItem[];
  videos: MediaVideoItem[];
}

export interface PrepareBookingOutput {
  experienceSlug: string;
  experienceTitle: string;
  destination: string;
  heroImage: string;
  duration: string;
  altitude: string;
  selectedPackageId: string;
  suggestedDate?: string;
  suggestedJumpers: number;
  availablePackages: Array<{
    id: string;
    name: string;
    priceDisplay: string;
    priceNumeric: number;
    currency: string;
    summary: string;
  }>;
  weatherPolicyShort: string;
  limitsNote: string;
}

export interface OfferHumanSupportOutput {
  reason: string;
  prefilledQuestion: string;
  supportEmail: string;
}
