export interface DestinationActivity {
  title: string;
  duration: string;
  description: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  tagline: string | null;
  description: string | null;
  image_url: string;
  activities_count: number;
  activities?: DestinationActivity[];
  is_featured: boolean;
  display_order: number;
}

export interface ThemeItem {
  id: string;
  slug: string;
  name: string;
  image_url: string;
  display_order: number;
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TravelPackage {
  id: string;
  slug: string;
  title: string;
  destination_id: string | null;
  location_label: string;
  theme_name: string;
  duration_nights: number;
  duration_days: number;
  price_display: string;
  price_amount: number | null;
  badge_text: string | null;
  image_url: string;
  gallery_urls: string[];
  overview: string | null;
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  policy_terms: string | null;
  includes_flight: boolean;
  includes_hotel: boolean;
  includes_meals: boolean;
  includes_transfer: boolean;
  is_best_selling: boolean;
  is_upcoming: boolean;
}

export interface Cruise {
  id: string;
  slug: string;
  name: string;
  route: string;
  duration_label: string;
  price_amount: number;
  price_display: string;
  image_url: string;
  description: string | null;
  highlights: string[];
}

export interface Hotel {
  id: string;
  slug: string;
  name: string;
  location: string;
  category: "domestic" | "international";
  star_rating: number;
  price_display: string;
  image_url: string;
  amenities: string[];
  description: string | null;
}

export interface Visa {
  id: string;
  country: string;
  slug: string;
  processing_time: string;
  validity: string;
  entry_type: string;
  price_display: string;
  image_url: string;
  requirements: string[];
  description: string | null;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image_url: string;
  author: string;
  published_at: string;
}

export interface Testimonial {
  id: string;
  name: string;
  email: string | null;
  mobile: string | null;
  rating: number;
  review: string;
  avatar_url: string | null;
  is_approved: boolean;
  created_at: string;
}

export interface Enquiry {
  id: string;
  enquiry_type: string;
  reference_title: string | null;
  destination: string | null;
  start_date: string | null;
  nights: number | null;
  adults: number | null;
  children: number | null;
  name: string;
  country_code: string | null;
  phone: string;
  email: string;
  comments: string | null;
  status: "new" | "contacted" | "closed";
  created_at: string;
}

export interface UserProfile {
  id: string;
  full_name: string | null;
  email: string;
  phone: string | null;
  role: string;
  status: "active" | "blocked";
  created_at: string;
}

export interface Flight {
  id: string;
  origin: string;
  origin_code: string;
  destination: string;
  destination_code: string;
  airline: string;
  flight_number: string;
  departure_time: string;
  arrival_time: string;
  duration: string;
  stops: string;
  cabin_class: string;
  price_display: string;
  price_amount: number | null;
  image_url: string;
  is_featured: boolean;
}

export interface SiteSettings {
  id: string;
  phone_number: string;
  whatsapp_url: string;
  facebook_url: string;
  instagram_url: string;
  youtube_url: string;
  x_url: string;
  linkedin_url: string;
}
