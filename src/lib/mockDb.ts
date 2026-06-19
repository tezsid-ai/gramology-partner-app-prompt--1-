export interface Partner {
  id: number;
  name: string;
  phone: string;
  district: string;
  taluka: string;
  tier: string;
  kycStatus: "Verified" | "Pending" | "Rejected";
  language: string;
  theme: string;
  createdAt: Date;
}

export interface Farmer {
  id: number;
  partnerId: number;
  name: string;
  village: string;
  phone: string | null;
  landSizeAcres: string | null;
  kycStatus: "Verified" | "Pending" | "Rejected";
  cropTypes: string[];
  bankAccount: string | null;
  photoUrl: string | null;
  createdAt: Date;
}

export interface Purchase {
  id: number;
  partnerId: number;
  farmerId: number;
  cropType: string;
  grade: string | null;
  quantityKg: string;
  mspRate: string;
  totalValue: string;
  status: "Logged" | "Verified" | "Paid";
  receiptUrl: string | null;
  createdAt: Date;
}

export interface Payment {
  id: number;
  partnerId: number;
  farmerId: number;
  purchaseId: number | null;
  amount: string;
  status: "Pending" | "Completed" | "Failed";
  method: string;
  paidAt: Date | null;
  createdAt: Date;
}

export interface Ticket {
  id: number;
  partnerId: number;
  farmerId: number | null;
  category: "SoilTesting" | "LoanQuery" | "MilkCollection" | "Logistics" | "PaymentIssue" | "Other";
  title: string;
  description: string | null;
  status: "Open" | "InProgress" | "Resolved";
  slaHours: number;
  createdAt: Date;
  resolvedAt: Date | null;
}

export interface Refund {
  id: number;
  partnerId: number;
  purchaseId: number;
  amount: string;
  reason: string;
  status: "Requested" | "Approved" | "Processed" | "Rejected";
  evidenceUrl: string | null;
  createdAt: Date;
}

export interface Shipment {
  id: number;
  partnerId: number;
  purchaseBatchId: number | null;
  status: "Scheduled" | "InTransit" | "Delivered" | "Delayed";
  fromPincode: string | null;
  toPincode: string | null;
  driverName: string | null;
  vehicleNumber: string | null;
  eta: Date | null;
  deliveredAt: Date | null;
  createdAt: Date;
}

export interface Activity {
  id: number;
  partnerId: number;
  type: string;
  title: string;
  description: string | null;
  amount: string | null;
  createdAt: Date;
}

// In-Memory Database State
const partner: Partner = {
  id: 1,
  name: "Ramesh Patel",
  phone: "+919876543210",
  district: "Ahmedabad",
  taluka: "Daskroi",
  tier: "Core Leader — Ace Rank",
  kycStatus: "Verified",
  language: "en",
  theme: "system",
  createdAt: new Date(),
};

let farmers: Farmer[] = [
  { id: 1, partnerId: 1, name: "Mohan Singh", village: "Kheda", phone: "+919999888801", landSizeAcres: "5.5", cropTypes: ["Wheat", "Rice"], kycStatus: "Verified", bankAccount: null, photoUrl: null, createdAt: new Date(Date.now() - 86400000 * 5) },
  { id: 2, partnerId: 1, name: "Lakhan Yadav", village: "Bavla", phone: "+919999888802", landSizeAcres: "3.2", cropTypes: ["Cotton"], kycStatus: "Pending", bankAccount: null, photoUrl: null, createdAt: new Date(Date.now() - 86400000 * 4) },
  { id: 3, partnerId: 1, name: "Suresh Patel", village: "Sanand", phone: "+919999888803", landSizeAcres: "8.0", cropTypes: ["Groundnut", "Bajra"], kycStatus: "Verified", bankAccount: null, photoUrl: null, createdAt: new Date(Date.now() - 86400000 * 3) },
  { id: 4, partnerId: 1, name: "Kamlesh Rana", village: "Dholka", phone: "+919999888804", landSizeAcres: "2.5", cropTypes: ["Wheat"], kycStatus: "Rejected", bankAccount: null, photoUrl: null, createdAt: new Date(Date.now() - 86400000 * 2) },
  { id: 5, partnerId: 1, name: "Prakash Meena", village: "Viramgam", phone: "+919999888805", landSizeAcres: "6.0", cropTypes: ["Rice", "Cotton"], kycStatus: "Verified", bankAccount: null, photoUrl: null, createdAt: new Date(Date.now() - 86400000 * 1) },
];

let purchases: Purchase[] = [
  { id: 1, partnerId: 1, farmerId: 1, cropType: "Wheat", grade: "A", quantityKg: "1200", mspRate: "22.50", totalValue: "27000", status: "Paid", receiptUrl: null, createdAt: new Date(Date.now() - 3600000) },
  { id: 2, partnerId: 1, farmerId: 2, cropType: "Cotton", grade: "B", quantityKg: "800", mspRate: "62.00", totalValue: "49600", status: "Verified", receiptUrl: null, createdAt: new Date(Date.now() - 7200000) },
  { id: 3, partnerId: 1, farmerId: 3, cropType: "Groundnut", grade: "A", quantityKg: "500", mspRate: "60.00", totalValue: "30000", status: "Paid", receiptUrl: null, createdAt: new Date(Date.now() - 14400000) },
  { id: 4, partnerId: 1, farmerId: 5, cropType: "Rice", grade: "A", quantityKg: "1500", mspRate: "21.00", totalValue: "31500", status: "Logged", receiptUrl: null, createdAt: new Date(Date.now() - 90000000) },
  { id: 5, partnerId: 1, farmerId: 1, cropType: "Rice", grade: "B", quantityKg: "900", mspRate: "20.00", totalValue: "18000", status: "Paid", receiptUrl: null, createdAt: new Date(Date.now() - 93600000) },
];

let payments: Payment[] = [
  { id: 1, partnerId: 1, farmerId: 1, purchaseId: 1, amount: "27000", status: "Completed", method: "Cashere", paidAt: new Date(), createdAt: new Date(Date.now() - 3600000) },
  { id: 2, partnerId: 1, farmerId: 3, purchaseId: 3, amount: "30000", status: "Completed", method: "Cashere", paidAt: new Date(), createdAt: new Date(Date.now() - 14400000) },
  { id: 3, partnerId: 1, farmerId: 1, purchaseId: 5, amount: "18000", status: "Pending", method: "Cashere", paidAt: null, createdAt: new Date(Date.now() - 93600000) },
  { id: 4, partnerId: 1, farmerId: 2, purchaseId: 2, amount: "49600", status: "Pending", method: "Cashere", paidAt: null, createdAt: new Date(Date.now() - 7200000) },
];

let tickets: Ticket[] = [
  { id: 1, partnerId: 1, farmerId: 1, category: "SoilTesting", title: "Soil test report delayed", description: "Farmer waiting for results", status: "Open", slaHours: 48, createdAt: new Date(Date.now() - 86400000), resolvedAt: null },
  { id: 2, partnerId: 1, farmerId: 2, category: "PaymentIssue", title: "Payment not received", description: "Cotton purchase payment pending", status: "InProgress", slaHours: 24, createdAt: new Date(Date.now() - 43200000), resolvedAt: null },
  { id: 3, partnerId: 1, farmerId: null, category: "Logistics", title: "Truck delay for pickup", description: "MAPPIN truck delayed by 2 days", status: "Resolved", slaHours: 12, createdAt: new Date(Date.now() - 18000000), resolvedAt: new Date() },
  { id: 4, partnerId: 1, farmerId: 3, category: "LoanQuery", title: "Loan eligibility check", description: "Farmer wants to know loan options", status: "Open", slaHours: 72, createdAt: new Date(Date.now() - 86400000 * 2), resolvedAt: null },
];

let refunds: Refund[] = [
  { id: 1, partnerId: 1, purchaseId: 2, amount: "5000", reason: "Grade dispute — farmer claims Grade A", status: "Requested", evidenceUrl: null, createdAt: new Date(Date.now() - 43200000) },
];

let shipments: Shipment[] = [
  { id: 1, partnerId: 1, purchaseBatchId: 1, status: "InTransit", fromPincode: "382330", toPincode: "380001", driverName: "Rajesh Kumar", vehicleNumber: "GJ01AB1234", eta: new Date(Date.now() + 86400000), deliveredAt: null, createdAt: new Date(Date.now() - 86400000) },
  { id: 2, partnerId: 1, purchaseBatchId: 3, status: "Scheduled", fromPincode: "382210", toPincode: "380015", driverName: "Mahesh Patel", vehicleNumber: "GJ05XY9876", eta: new Date(Date.now() + 172800000), deliveredAt: null, createdAt: new Date(Date.now() - 43200000) },
];

let activities: Activity[] = [
  { id: 1, partnerId: 1, type: "purchase", title: "Wheat purchase from Mohan Singh", description: "1200 kg @ ₹22.50/kg", amount: "27000", createdAt: new Date(Date.now() - 3600000) },
  { id: 2, partnerId: 1, type: "payment", title: "Payment disbursed to Suresh Patel", description: "Groundnut purchase", amount: "30000", createdAt: new Date(Date.now() - 7200000) },
  { id: 3, partnerId: 1, type: "ticket", title: "Ticket resolved: Truck delay", description: "Logistics team confirmed new ETA", amount: null, createdAt: new Date(Date.now() - 18000000) },
  { id: 4, partnerId: 1, type: "farmer", title: "New farmer onboarded", description: "Prakash Meena from Viramgam", amount: null, createdAt: new Date(Date.now() - 86400000) },
  { id: 5, partnerId: 1, type: "purchase", title: "Rice purchase from Prakash Meena", description: "1500 kg @ ₹21/kg", amount: "31500", createdAt: new Date(Date.now() - 90000000) },
];

// Helper Functions simulating DB operations
export function getFarmers(partnerId: number = 1): Farmer[] {
  return farmers.filter((f) => f.partnerId === partnerId);
}

export function insertFarmer(farmer: Omit<Farmer, "id" | "partnerId" | "createdAt">): Farmer {
  const newFarmer: Farmer = {
    ...farmer,
    id: farmers.length + 1,
    partnerId: 1,
    createdAt: new Date(),
  };
  farmers.push(newFarmer);

  // Auto-generate activity
  insertActivity({
    type: "farmer",
    title: "New farmer onboarded",
    description: `${newFarmer.name} from ${newFarmer.village}`,
    amount: null,
  });

  return newFarmer;
}

export function getTickets(partnerId: number = 1): Ticket[] {
  return [...tickets]
    .filter((t) => t.partnerId === partnerId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export function insertTicket(ticket: Omit<Ticket, "id" | "partnerId" | "createdAt" | "resolvedAt" | "status">): Ticket {
  const newTicket: Ticket = {
    ...ticket,
    id: tickets.length + 1,
    partnerId: 1,
    status: "Open",
    createdAt: new Date(),
    resolvedAt: null,
  };
  tickets.push(newTicket);

  // Auto-generate activity
  insertActivity({
    type: "ticket",
    title: `Ticket raised: ${newTicket.title}`,
    description: newTicket.description || `Category: ${newTicket.category}`,
    amount: null,
  });

  return newTicket;
}

export function getShipments(partnerId: number = 1): Shipment[] {
  return [...shipments]
    .filter((s) => s.partnerId === partnerId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export function getRefunds(partnerId: number = 1): Refund[] {
  return [...refunds]
    .filter((r) => r.partnerId === partnerId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export function getWalletData(partnerId: number = 1) {
  const partnerPayments = payments.filter((p) => p.partnerId === partnerId);
  
  // Format disbursements with farmer name
  const disbursements = partnerPayments
    .map((p) => {
      const farmer = farmers.find((f) => f.id === p.farmerId);
      return {
        id: p.id,
        amount: p.amount,
        status: p.status,
        method: p.method,
        createdAt: p.createdAt,
        farmerName: farmer ? farmer.name : "Unknown Farmer",
      };
    })
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 20);

  const purchaseSum = purchases
    .filter((p) => p.partnerId === partnerId)
    .reduce((sum, p) => sum + parseFloat(p.totalValue), 0);

  return {
    disbursements,
    earnings: {
      cropCommission: Math.round(purchaseSum * 0.1),
      socialIncome: Math.round(purchaseSum * 0.05),
      aceBonus: Math.round(purchaseSum * 0.1),
    },
  };
}

export function getDashboardStats(partnerId: number = 1) {
  const partnerFarmers = farmers.filter((f) => f.partnerId === partnerId);
  const partnerPurchases = purchases.filter((p) => p.partnerId === partnerId);
  const partnerPayments = payments.filter((p) => p.partnerId === partnerId);
  const partnerTickets = tickets.filter((t) => t.partnerId === partnerId);
  const partnerRefunds = refunds.filter((r) => r.partnerId === partnerId);
  const partnerShipments = shipments.filter((s) => s.partnerId === partnerId);

  const totalValueSum = partnerPurchases.reduce((sum, p) => sum + parseFloat(p.totalValue), 0);
  const cropKgSum = partnerPurchases.reduce((sum, p) => sum + parseFloat(p.quantityKg), 0);
  const pendingPaymentsCount = partnerPayments.filter((p) => p.status === "Pending").length;
  const openTicketsCount = partnerTickets.filter((t) => t.status === "Open").length;
  const requestedRefundsCount = partnerRefunds.filter((r) => r.status === "Requested").length;
  const activeShipmentsCount = partnerShipments.filter((s) => ["Scheduled", "InTransit"].includes(s.status)).length;

  const recent = [...activities]
    .filter((a) => a.partnerId === partnerId)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 10);

  return {
    stats: {
      totalPayments: totalValueSum,
      farmersCount: partnerFarmers.length,
      cropKg: Math.round(cropKgSum),
      pendingPayments: pendingPaymentsCount,
      commission: Math.round(totalValueSum * 0.1),
      shipments: activeShipmentsCount,
      openTickets: openTicketsCount,
      refunds: requestedRefundsCount,
      soilTests: Math.floor(partnerFarmers.length * 0.6),
      milkLiters: Math.round(cropKgSum * 0.3),
    },
    activities: recent,
  };
}

export function insertActivity(activity: Omit<Activity, "id" | "partnerId" | "createdAt">): Activity {
  const newActivity: Activity = {
    ...activity,
    id: activities.length + 1,
    partnerId: 1,
    createdAt: new Date(),
  };
  activities.unshift(newActivity); // Add to the top
  return newActivity;
}

export function insertRefund(refund: Omit<Refund, "id" | "partnerId" | "createdAt" | "status">): Refund {
  const newRefund: Refund = {
    ...refund,
    id: refunds.length + 1,
    partnerId: 1,
    status: "Requested",
    createdAt: new Date(),
  };
  refunds.push(newRefund);

  // Auto-generate activity
  insertActivity({
    type: "refund",
    title: `Refund requested: #${newRefund.id}`,
    description: newRefund.reason,
    amount: newRefund.amount,
  });

  return newRefund;
}

