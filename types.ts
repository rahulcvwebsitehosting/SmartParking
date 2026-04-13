
export enum UserRole {
  DRIVER = 'driver',
  LANDOWNER = 'landowner',
  ADMIN = 'admin'
}

export enum ListingStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

export enum BookingStatus {
  UPCOMING = 'upcoming',
  ACTIVE = 'active',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed'
}

export interface User {
  id: string;
  email: string;
  phone: string;
  fullName: string;
  role: UserRole;
  isVerified: boolean;
  profilePhoto?: string;
  password?: string; // For mock local storage auth
  createdAt: string;
}

export interface LandListing {
  id: string;
  landownerId: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  lat: number;
  lng: number;
  areaSqft: number;
  capacity: number;
  surfaceType: 'paved' | 'unpaved' | 'gravel' | 'mud';
  features: string[]; // Phase 5: CCTV, Security Guard, etc.
  hourlyRate: number;
  availableFrom: string;
  availableTo: string;
  availableDays: string[];
  photos: string[];
  ownershipProofUrl: string;
  status: ListingStatus;
  adminNotes?: string;
  avgRating: number;
  totalBookings: number;
  isActive: boolean;
  createdAt: string;
}

export interface Booking {
  id: string;
  listingId: string;
  driverId: string;
  date: string;
  startTime: string;
  endTime: string;
  durationHours: number;
  hourlyRate: number;
  totalAmount: number;
  platformCommission: number;
  landownerPayout: number;
  paymentStatus: PaymentStatus;
  bookingStatus: BookingStatus;
  createdAt: string;
}

export interface Transaction {
  id: string;
  bookingId: string;
  type: 'payment' | 'payout' | 'refund';
  amount: number;
  status: 'pending' | 'success' | 'failed';
  createdAt: string;
}
