import { 
  type User, 
  type InsertUser, 
  type Client, 
  type InsertClient,
  type Provider,
  type InsertProvider,
  type Booking,
  type InsertBooking,
  type Review,
  type InsertReview,
  type Payment,
  type InsertPayment,
  type Promotion,
  type InsertPromotion,
  type Waitlister,
  type InsertWaitlister
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Clients
  getClients(): Promise<Client[]>;
  getClient(id: string): Promise<Client | undefined>;
  createClient(client: InsertClient): Promise<Client>;
  updateClient(id: string, client: Partial<InsertClient>): Promise<Client | undefined>;

  // Providers
  getProviders(): Promise<Provider[]>;
  getProvider(id: string): Promise<Provider | undefined>;
  createProvider(provider: InsertProvider): Promise<Provider>;
  updateProvider(id: string, provider: Partial<InsertProvider>): Promise<Provider | undefined>;

  // Bookings
  getBookings(): Promise<Booking[]>;
  getBooking(id: string): Promise<Booking | undefined>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBooking(id: string, booking: Partial<InsertBooking>): Promise<Booking | undefined>;

  // Reviews
  getReviews(): Promise<Review[]>;
  getReview(id: string): Promise<Review | undefined>;
  createReview(review: InsertReview): Promise<Review>;
  updateReview(id: string, review: Partial<InsertReview>): Promise<Review | undefined>;

  // Payments
  getPayments(): Promise<Payment[]>;
  getPayment(id: string): Promise<Payment | undefined>;
  createPayment(payment: InsertPayment): Promise<Payment>;

  // Promotions
  getPromotions(): Promise<Promotion[]>;
  getPromotion(id: string): Promise<Promotion | undefined>;
  createPromotion(promotion: InsertPromotion): Promise<Promotion>;
  updatePromotion(id: string, promotion: Partial<InsertPromotion>): Promise<Promotion | undefined>;

  // Waitlisters
  getWaitlisters(): Promise<Waitlister[]>;
  getWaitlister(id: string): Promise<Waitlister | undefined>;
  createWaitlister(waitlister: InsertWaitlister): Promise<Waitlister>;

  // Analytics
  getDashboardStats(): Promise<{
    totalUsers: number;
    newSignups: number;
    totalBookings: number;
    totalRevenue: number;
    averageRating: number;
    noShowRate: number;
    totalWaitlisters: number;
  }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private clients: Map<string, Client>;
  private providers: Map<string, Provider>;
  private bookings: Map<string, Booking>;
  private reviews: Map<string, Review>;
  private payments: Map<string, Payment>;
  private promotions: Map<string, Promotion>;
  private waitlisters: Map<string, Waitlister>;

  constructor() {
    this.users = new Map();
    this.clients = new Map();
    this.providers = new Map();
    this.bookings = new Map();
    this.reviews = new Map();
    this.payments = new Map();
    this.promotions = new Map();
    this.waitlisters = new Map();

    // Initialize with some sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample clients
    const sampleClients: Client[] = [
      {
        id: randomUUID(),
        name: "Emma Thompson",
        email: "emma@example.com",
        location: "New York, NY",
        completedBookings: 12,
        averageRating: "4.8",
        lastActive: new Date(),
        status: "active",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Michael Chen",
        email: "michael@example.com",
        location: "Los Angeles, CA",
        completedBookings: 8,
        averageRating: "4.6",
        lastActive: new Date(),
        status: "active",
        createdAt: new Date(),
      },
    ];

    // Sample providers
    const sampleProviders: Provider[] = [
      {
        id: randomUUID(),
        name: "Sarah Beauty",
        businessName: "Sarah's Hair & Makeup Studio",
        email: "sarah@beautyservice.com",
        services: ["Hair Styling", "Makeup", "Bridal Services"],
        averageRating: "4.9",
        totalBookings: 156,
        revenueGenerated: "12450.00",
        lastActive: new Date(),
        status: "active",
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "Mike's Barbershop",
        businessName: "Mike's Traditional Cuts",
        email: "mike@barbershop.com",
        services: ["Haircuts", "Beard Grooming", "Hot Towel Shaves"],
        averageRating: "4.8",
        totalBookings: 203,
        revenueGenerated: "8930.00",
        lastActive: new Date(),
        status: "active",
        createdAt: new Date(),
      },
    ];

    sampleClients.forEach(client => this.clients.set(client.id, client));
    sampleProviders.forEach(provider => this.providers.set(provider.id, provider));

    // Sample waitlisters
    const sampleWaitlisters: Waitlister[] = [
      {
        id: randomUUID(),
        email: "alex.johnson@email.com",
        name: "Alex Johnson",
        location: "London",
        interestedServices: ["Hair Styling", "Makeup"],
        source: "website",
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      },
      {
        id: randomUUID(),
        email: "james.smith@email.com",
        name: "James Smith",
        location: "Manchester",
        interestedServices: ["Barbering", "Beard Grooming"],
        source: "social_media",
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      },
      {
        id: randomUUID(),
        email: "sophie.williams@email.com",
        name: "Sophie Williams",
        location: "Birmingham",
        interestedServices: ["Nail Art", "Massage"],
        source: "website",
        createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
      },
      {
        id: randomUUID(),
        email: "david.brown@email.com",
        name: "David Brown",
        location: "Liverpool",
        interestedServices: ["Wellness", "Fitness Training"],
        source: "referral",
        createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
      },
      {
        id: randomUUID(),
        email: "olivia.davis@email.com",
        name: "Olivia Davis",
        location: "Leeds",
        interestedServices: ["Skincare", "Esthetics"],
        source: "website",
        createdAt: new Date(), // Just now
      },
    ];

    sampleWaitlisters.forEach(waitlister => this.waitlisters.set(waitlister.id, waitlister));
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Client methods
  async getClients(): Promise<Client[]> {
    return Array.from(this.clients.values());
  }

  async getClient(id: string): Promise<Client | undefined> {
    return this.clients.get(id);
  }

  async createClient(insertClient: InsertClient): Promise<Client> {
    const id = randomUUID();
    const client: Client = { 
      ...insertClient, 
      id,
      createdAt: new Date(),
      lastActive: new Date(),
    };
    this.clients.set(id, client);
    return client;
  }

  async updateClient(id: string, clientUpdate: Partial<InsertClient>): Promise<Client | undefined> {
    const client = this.clients.get(id);
    if (!client) return undefined;
    
    const updatedClient = { ...client, ...clientUpdate };
    this.clients.set(id, updatedClient);
    return updatedClient;
  }

  // Provider methods
  async getProviders(): Promise<Provider[]> {
    return Array.from(this.providers.values());
  }

  async getProvider(id: string): Promise<Provider | undefined> {
    return this.providers.get(id);
  }

  async createProvider(insertProvider: InsertProvider): Promise<Provider> {
    const id = randomUUID();
    const provider: Provider = { 
      ...insertProvider, 
      id,
      createdAt: new Date(),
      lastActive: new Date(),
    };
    this.providers.set(id, provider);
    return provider;
  }

  async updateProvider(id: string, providerUpdate: Partial<InsertProvider>): Promise<Provider | undefined> {
    const provider = this.providers.get(id);
    if (!provider) return undefined;
    
    const updatedProvider = { ...provider, ...providerUpdate };
    this.providers.set(id, updatedProvider);
    return updatedProvider;
  }

  // Booking methods
  async getBookings(): Promise<Booking[]> {
    return Array.from(this.bookings.values());
  }

  async getBooking(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = { 
      ...insertBooking, 
      id,
      createdAt: new Date(),
    };
    this.bookings.set(id, booking);
    return booking;
  }

  async updateBooking(id: string, bookingUpdate: Partial<InsertBooking>): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (!booking) return undefined;
    
    const updatedBooking = { ...booking, ...bookingUpdate };
    this.bookings.set(id, updatedBooking);
    return updatedBooking;
  }

  // Review methods
  async getReviews(): Promise<Review[]> {
    return Array.from(this.reviews.values());
  }

  async getReview(id: string): Promise<Review | undefined> {
    return this.reviews.get(id);
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const id = randomUUID();
    const review: Review = { 
      ...insertReview, 
      id,
      createdAt: new Date(),
    };
    this.reviews.set(id, review);
    return review;
  }

  async updateReview(id: string, reviewUpdate: Partial<InsertReview>): Promise<Review | undefined> {
    const review = this.reviews.get(id);
    if (!review) return undefined;
    
    const updatedReview = { ...review, ...reviewUpdate };
    this.reviews.set(id, updatedReview);
    return updatedReview;
  }

  // Payment methods
  async getPayments(): Promise<Payment[]> {
    return Array.from(this.payments.values());
  }

  async getPayment(id: string): Promise<Payment | undefined> {
    return this.payments.get(id);
  }

  async createPayment(insertPayment: InsertPayment): Promise<Payment> {
    const id = randomUUID();
    const payment: Payment = { 
      ...insertPayment, 
      id,
      createdAt: new Date(),
    };
    this.payments.set(id, payment);
    return payment;
  }

  // Promotion methods
  async getPromotions(): Promise<Promotion[]> {
    return Array.from(this.promotions.values());
  }

  async getPromotion(id: string): Promise<Promotion | undefined> {
    return this.promotions.get(id);
  }

  async createPromotion(insertPromotion: InsertPromotion): Promise<Promotion> {
    const id = randomUUID();
    const promotion: Promotion = { 
      ...insertPromotion, 
      id,
      createdAt: new Date(),
    };
    this.promotions.set(id, promotion);
    return promotion;
  }

  async updatePromotion(id: string, promotionUpdate: Partial<InsertPromotion>): Promise<Promotion | undefined> {
    const promotion = this.promotions.get(id);
    if (!promotion) return undefined;
    
    const updatedPromotion = { ...promotion, ...promotionUpdate };
    this.promotions.set(id, updatedPromotion);
    return updatedPromotion;
  }

  // Waitlisters
  async getWaitlisters() {
    return Array.from(this.waitlisters.values());
  }

  async getWaitlister(id: string) {
    return this.waitlisters.get(id);
  }

  async createWaitlister(waitlister: InsertWaitlister) {
    const id = this.generateId();
    const newWaitlister: Waitlister = {
      id,
      ...waitlister,
      createdAt: new Date(),
    };
    
    this.waitlisters.set(id, newWaitlister);
    return newWaitlister;
  }

  // Analytics
  async getDashboardStats() {
    const clients = await this.getClients();
    const providers = await this.getProviders();
    const bookings = await this.getBookings();
    const payments = await this.getPayments();
    const reviews = await this.getReviews();
    const waitlisters = await this.getWaitlisters();

    const totalUsers = clients.length + providers.length;
    const newSignups = clients.filter(c => 
      c.createdAt && new Date(c.createdAt).getTime() > Date.now() - 24 * 60 * 60 * 1000
    ).length + providers.filter(p => 
      p.createdAt && new Date(p.createdAt).getTime() > Date.now() - 24 * 60 * 60 * 1000
    ).length;
    
    const totalBookings = bookings.length;
    const totalRevenue = payments.reduce((sum, p) => sum + parseFloat(p.amount), 0);
    const averageRating = reviews.length > 0 
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
      : 0;
    const noShowRate = bookings.length > 0 
      ? (bookings.filter(b => b.status === "no_show").length / bookings.length) * 100 
      : 0;
    const totalWaitlisters = waitlisters.length;

    return {
      totalUsers,
      newSignups,
      totalBookings,
      totalRevenue,
      averageRating,
      noShowRate,
      totalWaitlisters,
    };
  }
}

export const storage = new MemStorage();
