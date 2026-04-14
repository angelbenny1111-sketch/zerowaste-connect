export interface Donation {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  location: string;
  timestamp: number;
  status: "available" | "requested" | "collected";
}

export interface User {
  name: string;
  email: string;
  password?: string;
}
