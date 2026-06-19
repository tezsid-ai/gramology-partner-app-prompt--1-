import { db } from "./index";
import {
  partners,
  farmers,
  purchases,
  payments,
  tickets,
  refunds,
  shipments,
  activities,
} from "./schema";

async function seed() {
  console.log("Seeding database...");

  const [partner] = await db.insert(partners).values({
    name: "Ramesh Patel",
    phone: "+919876543210",
    district: "Ahmedabad",
    taluka: "Daskroi",
    tier: "Core Leader — Ace Rank",
    kycStatus: "Verified",
    language: "en",
  }).returning();

  const farmerData = [
    { name: "Mohan Singh", village: "Kheda", landSizeAcres: "5.5", cropTypes: ["Wheat", "Rice"], kycStatus: "Verified" as const },
    { name: "Lakhan Yadav", village: "Bavla", landSizeAcres: "3.2", cropTypes: ["Cotton"], kycStatus: "Pending" as const },
    { name: "Suresh Patel", village: "Sanand", landSizeAcres: "8.0", cropTypes: ["Groundnut", "Bajra"], kycStatus: "Verified" as const },
    { name: "Kamlesh Rana", village: "Dholka", landSizeAcres: "2.5", cropTypes: ["Wheat"], kycStatus: "Rejected" as const },
    { name: "Prakash Meena", village: "Viramgam", landSizeAcres: "6.0", cropTypes: ["Rice", "Cotton"], kycStatus: "Verified" as const },
  ];

  const insertedFarmers = await db.insert(farmers).values(
    farmerData.map((f) => ({ ...f, partnerId: partner.id }))
  ).returning();

  const purchaseData = [
    { farmerId: insertedFarmers[0].id, cropType: "Wheat", grade: "A", quantityKg: "1200", mspRate: "22.50", totalValue: "27000", status: "Paid" as const },
    { farmerId: insertedFarmers[1].id, cropType: "Cotton", grade: "B", quantityKg: "800", mspRate: "62.00", totalValue: "49600", status: "Verified" as const },
    { farmerId: insertedFarmers[2].id, cropType: "Groundnut", grade: "A", quantityKg: "500", mspRate: "60.00", totalValue: "30000", status: "Paid" as const },
    { farmerId: insertedFarmers[4].id, cropType: "Rice", grade: "A", quantityKg: "1500", mspRate: "21.00", totalValue: "31500", status: "Logged" as const },
    { farmerId: insertedFarmers[0].id, cropType: "Rice", grade: "B", quantityKg: "900", mspRate: "20.00", totalValue: "18000", status: "Paid" as const },
  ];

  const insertedPurchases = await db.insert(purchases).values(
    purchaseData.map((p) => ({ ...p, partnerId: partner.id }))
  ).returning();

  await db.insert(payments).values([
    { partnerId: partner.id, farmerId: insertedFarmers[0].id, purchaseId: insertedPurchases[0].id, amount: "27000", status: "Completed", method: "Cashere" },
    { partnerId: partner.id, farmerId: insertedFarmers[2].id, purchaseId: insertedPurchases[2].id, amount: "30000", status: "Completed", method: "Cashere" },
    { partnerId: partner.id, farmerId: insertedFarmers[0].id, purchaseId: insertedPurchases[4].id, amount: "18000", status: "Pending", method: "Cashere" },
    { partnerId: partner.id, farmerId: insertedFarmers[1].id, purchaseId: insertedPurchases[1].id, amount: "49600", status: "Pending", method: "Cashere" },
  ]);

  await db.insert(tickets).values([
    { partnerId: partner.id, farmerId: insertedFarmers[0].id, category: "SoilTesting", title: "Soil test report delayed", description: "Farmer waiting for results", status: "Open", slaHours: 48 },
    { partnerId: partner.id, farmerId: insertedFarmers[1].id, category: "PaymentIssue", title: "Payment not received", description: "Cotton purchase payment pending", status: "InProgress", slaHours: 24 },
    { partnerId: partner.id, category: "Logistics", title: "Truck delay for pickup", description: "MAPPIN truck delayed by 2 days", status: "Resolved", slaHours: 12 },
    { partnerId: partner.id, farmerId: insertedFarmers[2].id, category: "LoanQuery", title: "Loan eligibility check", description: "Farmer wants to know loan options", status: "Open", slaHours: 72 },
  ]);

  await db.insert(refunds).values([
    { partnerId: partner.id, purchaseId: insertedPurchases[1].id, amount: "5000", reason: "Grade dispute — farmer claims Grade A", status: "Requested" },
  ]);

  await db.insert(shipments).values([
    { partnerId: partner.id, purchaseBatchId: insertedPurchases[0].id, status: "InTransit", fromPincode: "382330", toPincode: "380001", driverName: "Rajesh Kumar", vehicleNumber: "GJ01AB1234", eta: new Date(Date.now() + 86400000) },
    { partnerId: partner.id, purchaseBatchId: insertedPurchases[2].id, status: "Scheduled", fromPincode: "382210", toPincode: "380015", driverName: "Mahesh Patel", vehicleNumber: "GJ05XY9876", eta: new Date(Date.now() + 172800000) },
  ]);

  await db.insert(activities).values([
    { partnerId: partner.id, type: "purchase", title: "Wheat purchase from Mohan Singh", description: "1200 kg @ ₹22.50/kg", amount: "27000", createdAt: new Date(Date.now() - 3600000) },
    { partnerId: partner.id, type: "payment", title: "Payment disbursed to Suresh Patel", description: "Groundnut purchase", amount: "30000", createdAt: new Date(Date.now() - 7200000) },
    { partnerId: partner.id, type: "ticket", title: "Ticket resolved: Truck delay", description: "Logistics team confirmed new ETA", createdAt: new Date(Date.now() - 18000000) },
    { partnerId: partner.id, type: "farmer", title: "New farmer onboarded", description: "Prakash Meena from Viramgam", createdAt: new Date(Date.now() - 86400000) },
    { partnerId: partner.id, type: "purchase", title: "Rice purchase from Prakash Meena", description: "1500 kg @ ₹21/kg", amount: "31500", createdAt: new Date(Date.now() - 90000000) },
  ]);

  console.log("Seed complete. Partner ID:", partner.id);
}

seed().catch(console.error);
