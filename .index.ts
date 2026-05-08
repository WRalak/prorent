// Property types
export interface Property {
    id: string;
    title: string;
    address: string;
    city: string;
    price: number;
    bedrooms: number;
    bathrooms: number;
    sqft: number;
    type: "apartment" | "house" | "studio" | "condo" | "loft" | "duplex";
    status: "available" | "rented" | "pending" | "coming_soon";
    featured: boolean;
    images: string[];
    amenities: string[];
    description: string;
    agentId: string;
    views: number;
    saved: number;
    leaseTerm: number;
    availableFrom: string;
    petPolicy: "allowed" | "not_allowed" | "case_by_case";
    createdAt: string;
  }
  
  // User types
  export type UserRole = "super_admin" | "admin" | "agent" | "tenant";
  
  export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    status: "active" | "banned" | "unverified";
    avatar?: string;
    initials: string;
    joinedAt: string;
    lastLogin: string;
  }
  
  export interface Agent extends User {
    role: "agent";
    spaceName: string;
    plan: "basic" | "pro";
    spaceStatus: "active" | "pending" | "suspended";
    rating: number;
    responseRate: number;
    responseTime: string;
    totalListings: number;
    totalLeases: number;
  }
  
  // Message types
  export interface Message {
    id: string;
    senderId: string;
    content: string;
    timestamp: string;
    read: boolean;
    type: "text" | "file" | "image";
  }
  
  export interface Conversation {
    id: string;
    participant: User;
    property: Pick<Property, "id" | "title" | "address">;
    lastMessage: string;
    lastMessageTime: string;
    unread: number;
    isOnline: boolean;
    messages: Message[];
  }
  
  // Dashboard stats
  export interface AgentStats {
    totalViews: number;
    viewsChange: number;
    totalMessages: number;
    newMessages: number;
    occupancyRate: number;
    rating: number;
    ratingCount: number;
    properties: { rented: number; available: number; pending: number };
  }
  
  export interface AdminStats {
    totalUsers: number;
    newUsersToday: number;
    activeListings: number;
    newListingsWeek: number;
    monthlyRevenue: number;
    revenueChange: number;
    flaggedItems: number;
    newFlaggedToday: number;
  }
  
  // Application types
  export interface Application {
    id: string;
    tenantId: string;
    propertyId: string;
    status: "submitted" | "under_review" | "approved" | "denied" | "lease_signing";
    submittedAt: string;
    updatedAt: string;
  }
  
  // Audit log
  export interface AuditEntry {
    id: string;
    action: string;
    performedBy: string;
    role: UserRole;
    targetId?: string;
    targetName?: string;
    timestamp: string;
    ip: string;
    type: "approve" | "ban" | "delete" | "update" | "promote";
  }
  
  // Space (Agent workspace)
  export interface Space {
    id: string;
    name: string;
    agentId: string;
    agentName: string;
    plan: "basic" | "pro";
    status: "pending" | "active" | "suspended" | "rejected";
    requestedAt: string;
    propertyCount: number;
  }
  
  // Subscription plan
  export interface Plan {
    id: string;
    name: string;
    price: number;
    maxProperties: number;
    activeAgents: number;
    monthlyRevenue: number;
    status: "active" | "disabled";
  }