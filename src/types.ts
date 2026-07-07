export interface Room {
  id: string;
  name: string;
  category: 'deluxe' | 'executive' | 'family' | 'mountain';
  description: string;
  longDescription: string;
  price: number;
  size: string;
  capacity: string;
  bedType: string;
  images: string[];
  amenities: string[];
  featured: boolean;
  rating: number;
}

export interface Dish {
  id: string;
  name: string;
  category: 'pakistani' | 'continental' | 'dessert' | 'beverage';
  description: string;
  price: number;
  image: string;
  spicyLevel?: number;
  chefSpecial?: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: 'rooms' | 'pool' | 'restaurant' | 'nature' | 'weddings' | 'outdoor';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  comment: string;
  rating: number;
  image: string;
}

export interface Booking {
  id: string;
  roomType: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  totalPrice: number;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  status: 'confirmed' | 'pending';
  createdAt: string;
}

export interface TableReservation {
  id: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  date: string;
  time: string;
  guestsCount: number;
  specialRequests?: string;
  createdAt: string;
}

export interface EventBooking {
  id: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  eventType: string;
  guestCount: number;
  date: string;
  details: string;
  createdAt: string;
}
