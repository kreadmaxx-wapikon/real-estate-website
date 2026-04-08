import "dotenv/config";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

type SeedProperty = {
  title: string;
  description: string;
  price: number;
  location: string;
  type: "Apartment" | "Villa" | "Plot" | "Commercial";
  amenities: string[];
  imageUrls: string[];
};

const seedProperties: SeedProperty[] = [
  // Apartments (3)
  {
    title: "Sunrise Heights 2BHK Apartment",
    description:
      "Well-planned 2BHK apartment with natural light, lift access, and easy connectivity to city essentials.",
    price: 4200000,
    location: "Tilkamanjhi, Bhagalpur",
    type: "Apartment",
    amenities: ["Lift", "Parking", "Power Backup", "CCTV"],
    imageUrls: ["https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1400&q=80"],
  },
  {
    title: "River View 3BHK Apartment",
    description:
      "Spacious 3BHK home with premium interiors, balcony views, and secure gated community access.",
    price: 6900000,
    location: "Barari, Bhagalpur",
    type: "Apartment",
    amenities: ["Balcony", "Security", "Clubhouse", "Visitor Parking"],
    imageUrls: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80"],
  },
  {
    title: "City Center Studio Apartment",
    description:
      "Compact studio apartment ideal for professionals, close to transit, shopping, and daily conveniences.",
    price: 2600000,
    location: "Khalifabagh, Bhagalpur",
    type: "Apartment",
    amenities: ["Lift", "24x7 Water", "Power Backup"],
    imageUrls: ["https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1400&q=80"],
  },
  // Villas (3)
  {
    title: "Palm Residency 4BHK Villa",
    description:
      "Premium independent villa with landscaped front lawn, private parking, and elegant modern design.",
    price: 18500000,
    location: "Nathnagar, Bhagalpur",
    type: "Villa",
    amenities: ["Private Garden", "Covered Parking", "CCTV", "Modular Kitchen"],
    imageUrls: ["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80"],
  },
  {
    title: "Emerald Court Luxury Villa",
    description:
      "Large luxury villa in a serene neighborhood with spacious bedrooms, family lounge, and terrace.",
    price: 22500000,
    location: "Adampur, Bhagalpur",
    type: "Villa",
    amenities: ["Terrace", "Garden", "Security", "Power Backup"],
    imageUrls: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80"],
  },
  {
    title: "Greenfield Duplex Villa",
    description:
      "Contemporary duplex villa designed for family living with open spaces and premium fittings.",
    price: 17200000,
    location: "Mayaganj, Bhagalpur",
    type: "Villa",
    amenities: ["Duplex Layout", "Car Porch", "Children Play Area", "Gated Entry"],
    imageUrls: ["https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80"],
  },
  // Plots (3)
  {
    title: "Main Road Residential Plot",
    description:
      "Road-facing residential plot suitable for immediate construction in a fast-developing location.",
    price: 3200000,
    location: "Sabour, Bhagalpur",
    type: "Plot",
    amenities: ["Road Access", "Nearby Market", "Electricity Nearby"],
    imageUrls: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80"],
  },
  {
    title: "Corner Plot in Gated Layout",
    description:
      "Corner plot with clear title and strong future value potential in planned residential layout.",
    price: 4100000,
    location: "Habibpur, Bhagalpur",
    type: "Plot",
    amenities: ["Corner Plot", "Drainage", "Street Lights"],
    imageUrls: ["https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1400&q=80"],
  },
  {
    title: "Investment Plot Near Highway",
    description:
      "Strategically placed plot near highway corridor, ideal for long-term investment and appreciation.",
    price: 5100000,
    location: "Jagdishpur, Bhagalpur",
    type: "Plot",
    amenities: ["Highway Connectivity", "Wide Road Frontage", "Clear Title"],
    imageUrls: ["https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1400&q=80"],
  },
  // Commercial (3)
  {
    title: "Prime Commercial Shop Space",
    description:
      "Ground-floor commercial unit in a high-footfall area, ideal for retail and franchise outlets.",
    price: 9800000,
    location: "Station Road, Bhagalpur",
    type: "Commercial",
    amenities: ["High Footfall", "Road Facing", "Power Backup"],
    imageUrls: ["https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80"],
  },
  {
    title: "Office Floor in Business Hub",
    description:
      "Ready-to-move commercial office floor with elevator access and excellent business visibility.",
    price: 13200000,
    location: "Tilka Manjhi Chowk, Bhagalpur",
    type: "Commercial",
    amenities: ["Lift", "24x7 Security", "Parking", "Reception Lobby"],
    imageUrls: ["https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80"],
  },
  {
    title: "Showroom Space on Main Avenue",
    description:
      "Large frontage showroom space suitable for automobile, furniture, or branded retail business.",
    price: 16800000,
    location: "Bhikhanpur, Bhagalpur",
    type: "Commercial",
    amenities: ["Wide Frontage", "Display Area", "Customer Parking"],
    imageUrls: ["https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80"],
  },
];

async function main() {
  const username = process.env.ADMIN_USERNAME ?? "admin";
  const password = process.env.ADMIN_PASSWORD ?? "admin123";

  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.adminUser.upsert({
    where: { username },
    update: { password: passwordHash },
    create: { username, password: passwordHash },
  });

  const businessName = process.env.PROXPERT_NAME ?? "ProXpert";
  const businessPhone = process.env.PROXPERT_PHONE ?? "8409700152";
  const businessAddress =
    process.env.PROXPERT_ADDRESS ??
    "Ahmad khani puraini bhagalpur bihar india 812005";
  const businessLogoUrl = process.env.PROXPERT_LOGO_URL ?? null;

  await prisma.businessInfo.upsert({
    where: { id: 1 },
    update: {
      name: businessName,
      phone: businessPhone,
      address: businessAddress,
      logoUrl: businessLogoUrl,
    },
    create: {
      id: 1,
      name: businessName,
      phone: businessPhone,
      address: businessAddress,
      logoUrl: businessLogoUrl,
    },
  });

  for (const p of seedProperties) {
    const exists = await prisma.property.findFirst({
      where: { title: p.title },
      select: { id: true },
    });

    if (exists) continue;

    await prisma.property.create({
      data: {
        title: p.title,
        description: p.description,
        price: p.price,
        location: p.location,
        type: p.type,
        amenities: p.amenities,
        images: {
          create: p.imageUrls.map((url) => ({ url })),
        },
      },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

