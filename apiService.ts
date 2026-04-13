
import { STORAGE_KEYS, INITIAL_USERS, INITIAL_LISTINGS, INITIAL_BOOKINGS } from './mockData';
import { User, LandListing, Booking, ListingStatus, BookingStatus } from './types';

class ApiService {
  constructor() {
    this.init();
  }

  private init() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(INITIAL_USERS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.LISTINGS)) {
      localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(INITIAL_LISTINGS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.BOOKINGS)) {
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(INITIAL_BOOKINGS));
    }
  }

  // Users
  getUsers(): User[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
  }

  getCurrentUser(): User | null {
    const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
  }

  login(identifier: string, password?: string): User | null {
    const users = this.getUsers();
    const user = users.find(u => (u.email === identifier || u.phone === identifier) && (!password || u.password === password));
    if (user) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
      return user;
    }
    return null;
  }

  logout() {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }

  register(userData: Partial<User>): User {
    const users = this.getUsers();
    const newUser: User = {
      id: `u${users.length + 1}`,
      email: userData.email!,
      phone: userData.phone!,
      fullName: userData.fullName!,
      role: userData.role!,
      password: userData.password!,
      isVerified: false,
      createdAt: new Date().toISOString(),
      ...userData
    } as User;
    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    return newUser;
  }

  // Listings
  getListings(): LandListing[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.LISTINGS) || '[]');
  }

  getListingById(id: string): LandListing | undefined {
    return this.getListings().find(l => l.id === id);
  }

  getLandownerListings(landownerId: string): LandListing[] {
    return this.getListings().filter(l => l.landownerId === landownerId);
  }

  createListing(listingData: Partial<LandListing>): LandListing {
    const listings = this.getListings();
    const newListing: LandListing = {
      id: `l${Date.now()}`,
      status: ListingStatus.PENDING,
      avgRating: 0,
      totalBookings: 0,
      isActive: true,
      createdAt: new Date().toISOString(),
      features: [],
      ...listingData
    } as LandListing;
    listings.push(newListing);
    localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(listings));
    return newListing;
  }

  deleteListing(id: string) {
    const listings = this.getListings();
    const filtered = listings.filter(l => l.id !== id);
    localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(filtered));
  }

  updateListingStatus(id: string, status: ListingStatus) {
    const listings = this.getListings();
    const index = listings.findIndex(l => l.id === id);
    if (index !== -1) {
      listings[index].status = status;
      localStorage.setItem(STORAGE_KEYS.LISTINGS, JSON.stringify(listings));
    }
  }

  // Bookings
  getBookings(): Booking[] {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKINGS) || '[]');
  }

  getBookingById(id: string): Booking | undefined {
    return this.getBookings().find(b => b.id === id);
  }

  getUserBookings(userId: string): Booking[] {
    return this.getBookings().filter(b => b.driverId === userId);
  }

  getLandownerBookings(landownerId: string): Booking[] {
    const myListingIds = new Set(this.getLandownerListings(landownerId).map(l => l.id));
    return this.getBookings().filter(b => myListingIds.has(b.listingId));
  }

  createBooking(bookingData: Partial<Booking>): Booking {
    const bookings = this.getBookings();
    const newBooking: Booking = {
      id: `b${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...bookingData
    } as Booking;
    bookings.push(newBooking);
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
    return newBooking;
  }

  updateBookingStatus(id: string, status: BookingStatus) {
    const bookings = this.getBookings();
    const index = bookings.findIndex(b => b.id === id);
    if (index !== -1) {
      bookings[index].bookingStatus = status;
      localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
    }
  }
}

export const api = new ApiService();
