// Mock Data for Connect SaaS

export const initialPlans = [
  {
    id: "plan-1",
    name: "Fiber 1Gbps (Baltic Ultra)",
    price: 89.99,
    speed: "1 Gbps",
    data: "Unlimited",
    channels: "250+ HD Channels",
    features: ["1 Gbps Symmetric Speed", "Free Dual-Band Router", "Premium Cable Box", "Priority 24/7 Support"]
  },
  {
    id: "plan-2",
    name: "Premium Bundle (Entertainment Pro)",
    price: 129.50,
    speed: "500 Mbps",
    data: "Unlimited",
    channels: "350+ Channels (HBO Max incl.)",
    features: ["500 Mbps Speed", "Ultimate Channel Pack", "2 Cable Boxes included", "Netflix & HBO Included"]
  },
  {
    id: "plan-3",
    name: "Basic Starter (Home Basic)",
    price: 45.00,
    speed: "100 Mbps",
    data: "Unlimited",
    channels: "80+ Standard Channels",
    features: ["100 Mbps Speed", "Standard Router", "1 Standard Cable Box", "Self-service Support"]
  }
];

export const initialCustomers = [
  {
    id: "CC-48201",
    name: "Julianne Davenport",
    email: "julianne.d@gmail.com",
    phone: "+1 (555) 234-5678",
    status: "Active", // Active, Suspended, Inactive
    district: "Downtown Core",
    planId: "plan-1", // Fiber 1Gbps
    lastPaymentDate: "2026-05-24",
    balance: 0.00,
    macAddress: "00:1A:2B:3C:4D:5E",
    ipAddress: "192.168.1.104",
    serialNumber: "SN-88492019-X",
    joinedDate: "2024-02-15",
    address: "742 Evergreen Terrace, Downtown Core"
  },
  {
    id: "CC-99231",
    name: "Marcus Kensington",
    email: "marcus.k@kensington.co",
    phone: "+1 (555) 876-5432",
    status: "Suspended",
    district: "Suburban West",
    planId: "plan-3", // Basic Starter
    lastPaymentDate: "2026-04-12",
    balance: 124.50,
    macAddress: "E4:F0:42:18:A9:C2",
    ipAddress: "10.0.4.15",
    serialNumber: "SN-99238410-P",
    joinedDate: "2023-11-05",
    address: "104 Baker St, Suburban West"
  },
  {
    id: "CC-55120",
    name: "Aria Sterling",
    email: "aria@sterlingdesigns.io",
    phone: "+1 (555) 345-6789",
    status: "Active",
    district: "Industrial Park",
    planId: "plan-2", // Premium Bundle
    lastPaymentDate: "2026-05-02",
    balance: 0.00,
    macAddress: "4A:9E:8B:7C:6D:5F",
    ipAddress: "172.16.85.12",
    serialNumber: "SN-55102948-Q",
    joinedDate: "2025-05-18",
    address: "99 Industrial Way, Suite B, Industrial Park"
  },
  {
    id: "CC-10042",
    name: "Robert Halloway",
    email: "robert.h@hallowaytech.com",
    phone: "+1 (555) 901-2345",
    status: "Inactive",
    district: "Downtown Core",
    planId: "plan-1", // Fiber 1Gbps
    lastPaymentDate: "2026-03-30",
    balance: 0.00,
    macAddress: "BC:D1:23:45:67:89",
    ipAddress: "192.168.1.189",
    serialNumber: "SN-10042093-Y",
    joinedDate: "2023-01-10",
    address: "12 Pine Rd, Downtown Core"
  },
  {
    id: "CC-22340",
    name: "Sarah Miller",
    email: "sarah.miller@outlook.com",
    phone: "+1 (555) 456-7890",
    status: "Active",
    district: "Suburban West",
    planId: "plan-3", // Basic Starter
    lastPaymentDate: "2026-05-24",
    balance: 0.00,
    macAddress: "A1:B2:C3:D4:E5:F6",
    ipAddress: "10.0.4.78",
    serialNumber: "SN-22340019-Z",
    joinedDate: "2025-09-01",
    address: "448 Elm Street, Suburban West"
  },
  {
    id: "CC-11928",
    name: "Michael K.",
    email: "michael.k@gmail.com",
    phone: "+1 (555) 890-1234",
    status: "Active",
    district: "Industrial Park",
    planId: "plan-2", // Premium Bundle
    lastPaymentDate: "2026-05-24",
    balance: 129.50,
    macAddress: "90:A1:B2:C3:D4:E5",
    ipAddress: "172.16.85.90",
    serialNumber: "SN-11928834-M",
    joinedDate: "2024-08-22",
    address: "20 Manufacturing Road, Industrial Park"
  }
];

export const initialComplaints = [
  {
    id: "COMP-101",
    customerId: "CC-99231", // Marcus Kensington
    customerName: "Marcus Kensington",
    category: "Connectivity Outage", // Outage, Billing, Slow Speed, Channel Missing
    priority: "High", // High, Medium, Low
    status: "Pending", // Pending, In Progress, Resolved
    description: "Fiber line physically severed after wind storm. Complete loss of internet.",
    dateRaised: "2026-05-30",
    assignedTechnician: "David Vance (Tech-4)"
  },
  {
    id: "COMP-102",
    customerId: "CC-48201", // Julianne Davenport
    customerName: "Julianne Davenport",
    category: "Channel Missing",
    priority: "Low",
    status: "In Progress",
    description: "HBO Max channels showing authorization error on screen.",
    dateRaised: "2026-05-29",
    assignedTechnician: "Robert Chen (Tech-1)"
  },
  {
    id: "COMP-103",
    customerId: "CC-11928", // Michael K
    customerName: "Michael K.",
    category: "Slow Speed",
    priority: "Medium",
    status: "Resolved",
    description: "Speeds dropping below 50 Mbps during peak business hours (4 PM - 8 PM).",
    dateRaised: "2026-05-27",
    assignedTechnician: "Sarah Connor (Tech-2)"
  },
  {
    id: "COMP-104",
    customerId: "CC-55120", // Aria Sterling
    customerName: "Aria Sterling",
    category: "Billing Dispute",
    priority: "Medium",
    status: "Pending",
    description: "Incorrect tax rate applied to premium subscription plan in May invoice.",
    dateRaised: "2026-05-30",
    assignedTechnician: "Alex Rivera (Admin)"
  }
];

export const initialInvoices = [
  {
    id: "INV-2026-001",
    customerId: "CC-48201",
    customerName: "Julianne Davenport",
    planName: "Fiber 1Gbps (Baltic Ultra)",
    amount: 89.99,
    issueDate: "2026-05-15",
    dueDate: "2026-05-30",
    status: "Paid", // Paid, Unpaid, Overdue
    transactionId: "TXN_8842109X"
  },
  {
    id: "INV-2026-002",
    customerId: "CC-99231",
    customerName: "Marcus Kensington",
    planName: "Basic Starter (Home Basic)",
    amount: 45.00,
    issueDate: "2026-04-01",
    dueDate: "2026-04-15",
    status: "Overdue",
    transactionId: ""
  },
  {
    id: "INV-2026-003",
    customerId: "CC-55120",
    customerName: "Aria Sterling",
    planName: "Premium Bundle (Entertainment Pro)",
    amount: 129.50,
    issueDate: "2026-05-01",
    dueDate: "2026-05-15",
    status: "Paid",
    transactionId: "TXN_1120054P"
  },
  {
    id: "INV-2026-004",
    customerId: "CC-11928",
    customerName: "Michael K.",
    planName: "Premium Bundle (Entertainment Pro)",
    amount: 129.50,
    issueDate: "2026-05-15",
    dueDate: "2026-05-30",
    status: "Unpaid",
    transactionId: ""
  },
  {
    id: "INV-2026-005",
    customerId: "CC-22340",
    customerName: "Sarah Miller",
    planName: "Basic Starter (Home Basic)",
    amount: 45.00,
    issueDate: "2026-05-15",
    dueDate: "2026-05-30",
    status: "Paid",
    transactionId: "TXN_9932104R"
  }
];

export const revenueAnalytics = [
  { day: "May 1", revenue: 8500, customers: 12400 },
  { day: "May 5", revenue: 14200, customers: 12420 },
  { day: "May 10", revenue: 19800, customers: 12450 },
  { day: "May 15", revenue: 26400, customers: 12480 },
  { day: "May 20", revenue: 33100, customers: 12510 },
  { day: "May 25", revenue: 38900, customers: 12530 },
  { day: "May 30", revenue: 42894, customers: 12560 }
];

export const districtData = [
  { name: "Downtown Core", active: 5800, suspended: 120, inactive: 400 },
  { name: "Suburban West", active: 4600, suspended: 220, inactive: 380 },
  { name: "Industrial Park", active: 2082, suspended: 60, inactive: 180 }
];

export const categoryComplaintsData = [
  { name: "Outages", value: 45 },
  { name: "Speed Issues", value: 30 },
  { name: "Billing Queries", value: 15 },
  { name: "Missing Channels", value: 10 }
];
