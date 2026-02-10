import { STORAGE_KEYS, TEST_USER, userProfile } from "../constants";

export function getStoredUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USERS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveUser(user) {
  const users = getStoredUsers();
  const exists = users.find((u) => u.email === user.email);
  const next = exists ? users.map((u) => (u.email === user.email ? user : u)) : [...users, user];
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(next));
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setCurrentUser(user) {
  if (user) {
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  }
}

export function login(email, password) {
  // Hardcoded test user check first
  if (email === TEST_USER.email && password === TEST_USER.password) {
    const user = { ...userProfile, email, role: "Tourist" };
    setCurrentUser(user);
    return user;
  }
  const users = getStoredUsers();
  const found = users.find((u) => u.email === email && u.password === password);
  if (found) {
    const { password: _, ...user } = found;
    setCurrentUser(user);
    return user;
  }
  return null;
}

export function logout() {
  setCurrentUser(null);
}

export function getRememberMe() {
  return localStorage.getItem(STORAGE_KEYS.REMEMBER_ME) === "true";
}

export function setRememberMe(value) {
  localStorage.setItem(STORAGE_KEYS.REMEMBER_ME, value ? "true" : "false");
}

/** Tourist must have NIC/Passport and Billing Address to use Payment. */
export function isProfileCompleteForPayment(user) {
  if (!user || user.role !== "Tourist") return true;
  const nic = (user.nicPassport || "").trim();
  const billing = (user.billingAddress || "").trim();
  return nic.length > 0 && billing.length > 0;
}
