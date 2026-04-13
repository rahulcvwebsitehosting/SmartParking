
import { User, UserRole, ListingStatus, LandListing, Booking, BookingStatus, PaymentStatus } from './types';

export const STORAGE_KEYS = {
  USERS: 'smartpark_users',
  LISTINGS: 'slp_listings',
  BOOKINGS: 'slp_bookings',
  CURRENT_USER: 'smartpark_user'
};

export const INITIAL_USERS: User[] = [
  {
    id: 'u1',
    email: 'admin@parksmart.in',
    phone: '9999999999',
    fullName: 'Platform Admin',
    role: UserRole.ADMIN,
    isVerified: true,
    password: 'Password123',
    createdAt: new Date().toISOString()
  },
  {
    id: 'u2',
    email: 'rajesh@gmail.com',
    phone: '9876543210',
    fullName: 'Rajesh Kumar',
    role: UserRole.LANDOWNER,
    isVerified: true,
    password: 'Password123',
    createdAt: new Date().toISOString()
  },
  {
    id: 'u3',
    email: 'driver@gmail.com',
    phone: '9123456789',
    fullName: 'John Doe',
    role: UserRole.DRIVER,
    isVerified: true,
    password: 'Password123',
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_LISTINGS: LandListing[] = [
  {
    id: 'l1',
    landownerId: 'u2',
    address: 'Plot 123, Sector 45',
    city: 'Gurgaon',
    state: 'Haryana',
    pincode: '122001',
    lat: 28.4595,
    lng: 77.0266,
    areaSqft: 5000,
    capacity: 20,
    surfaceType: 'paved',
    // Fix: Added missing features property to match LandListing interface
    features: ['CCTV', 'Security Guard'],
    hourlyRate: 30,
    availableFrom: '08:00',
    availableTo: '22:00',
    availableDays: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'],
    photos: ['https://picsum.photos/id/10/800/600', 'https://picsum.photos/id/11/800/600'],
    ownershipProofUrl: '#',
    status: ListingStatus.APPROVED,
    avgRating: 4.5,
    totalBookings: 12,
    isActive: true,
    createdAt: new Date().toISOString()
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    listingId: 'l1',
    driverId: 'u3',
    date: '2024-05-20',
    startTime: '10:00',
    endTime: '12:00',
    durationHours: 2,
    hourlyRate: 30,
    totalAmount: 60,
    platformCommission: 9,
    landownerPayout: 51,
    paymentStatus: PaymentStatus.PAID,
    bookingStatus: BookingStatus.COMPLETED,
    createdAt: new Date().toISOString()
  }
];
