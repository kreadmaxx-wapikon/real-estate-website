export type BusinessInfo = {
  id: number;
  name: string;
  phone: string;
  address: string;
  logoUrl: string | null;
  updatedAt?: string | Date;
};

export const DEFAULT_BUSINESS: BusinessInfo = {
  id: 1,
  name: "ProXpert",
  phone: "8409700152",
  address: "Ahmad khani puraini bhagalpur bihar india 812005",
  logoUrl: null,
};

