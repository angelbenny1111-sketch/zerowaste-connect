import type { Donation, User } from "../types";

const DONATIONS_KEY = "donations";
const USER_KEY = "currentUser";
const USERS_KEY = "users";

// --- Donations ---

export function getDonations(): Donation[] {
  try {
    const raw = localStorage.getItem(DONATIONS_KEY);
    return raw ? (JSON.parse(raw) as Donation[]) : [];
  } catch {
    return [];
  }
}

export function setDonations(donations: Donation[]): void {
  localStorage.setItem(DONATIONS_KEY, JSON.stringify(donations));
}

export function addDonation(donation: Donation): void {
  const existing = getDonations();
  setDonations([...existing, donation]);
}

export function removeDonation(id: string): void {
  const existing = getDonations();
  setDonations(existing.filter((d) => d.id !== id));
}

// --- Registered Users ---

export function getUsers(): User[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as User[]) : [];
  } catch {
    return [];
  }
}

export function addUser(user: User): void {
  const existing = getUsers();
  localStorage.setItem(USERS_KEY, JSON.stringify([...existing, user]));
}

export function findUserByEmail(email: string): User | null {
  return getUsers().find((u) => u.email === email) ?? null;
}

// --- Current Session ---

export function getCurrentUser(): User | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

export function setCurrentUser(user: User): void {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function removeCurrentUser(): void {
  localStorage.removeItem(USER_KEY);
}

export function isAuthenticated(): boolean {
  return getCurrentUser() !== null;
}
