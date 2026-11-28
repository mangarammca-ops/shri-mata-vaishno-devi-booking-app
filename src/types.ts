export type AccommodationCategory = 'private_room' | 'dormitory' | 'dorm_bed';

export type RoomType = 
  | 'Single Bed Room'
  | 'Double Bed Room'
  | 'Family Room (4-Bed)'
  | 'Deluxe AC Suite'
  | 'General Dormitory'
  | 'AC Dormitory'
  | 'Non-AC Dormitory'
  | 'Male Dormitory'
  | 'Female Dormitory'
  | 'Single Dorm Bed'
  | 'Multiple Dorm Beds';

export interface Accommodation {
  id: string;
  name: string;
  category: AccommodationCategory;
  roomType: RoomType;
  buildingName: string; // e.g. Niharika Bhawan, Shakti Bhawan, Trikuta Bhawan
  location: string; // Katra town or Bhawan complex
  description: string;
  pricePerNight: number;
  totalCapacity: number;
  availableCount: number; // available rooms or beds
  ac: boolean;
  maxGuests: number;
  rating: number;
  reviewsCount: number;
  imageUrl: string;
  gallery: string[];
  facilities: string[];
  amenities: {
    wifi: boolean;
    locker: boolean;
    hotWater: boolean;
    attachedBathroom: boolean;
    chargingPoint: boolean;
    drinkingWater: boolean;
  };
  checkInTime: string;
  checkOutTime: string;
}

export interface DevoteeDetail {
  fullName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  idType: 'Aadhaar Card' | 'Voter ID' | 'Passport' | 'Driving License';
  idNumber: string;
}

export interface Booking {
  id: string;
  bookingRef: string;
  accommodationId: string;
  accommodationName: string;
  buildingName: string;
  category: AccommodationCategory;
  checkInDate: string;
  checkOutDate: string;
  nights: number;
  guestsCount: number;
  devotees: DevoteeDetail[];
  primaryMobile: string;
  totalAmount: number;
  paymentMethod: 'UPI' | 'Credit Card' | 'Debit Card' | 'Net Banking';
  paymentStatus: 'Paid' | 'Pending' | 'Failed';
  bookingStatus: 'Confirmed' | 'Cancelled' | 'Completed';
  createdAt: string;
}

export interface UserProfile {
  mobile: string;
  fullName: string;
  email: string;
  idType: string;
  idNumber: string;
  city: string;
  isLoggedIn: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface MapWaypoint {
  id: string;
  name: string;
  hindiName: string;
  distanceFromStart: string; // e.g. "0 km", "6 km", "12 km"
  elevation: string; // e.g. "750m", "1000m", "1500m"
  description: string;
  facilities: string[];
  type: 'start' | 'checkpoint' | 'shrine' | 'accommodation';
  coordinates: { x: number; y: number }; // percentage for interactive map
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'success' | 'alert' | 'info';
}
