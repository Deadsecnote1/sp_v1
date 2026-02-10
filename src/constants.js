// Hardcoded test user for mock login
export const TEST_USER = {
  email: "tourist@test.com",
  password: "test123",
};

export const userProfile = {
  name: "Thanushiyan",
  email: "tourist@test.com",
  role: "Tourist",
  language: "English",
  phone: "+94 77 123 4567",
  address: "123 Main Street, Colombo, Sri Lanka",
  profilePicture: "",
  // Tourist
  nicPassport: "N123456789V",
  nicImage: "",
  billingAddress: "123 Main Street, Colombo, Sri Lanka",
  savedPaymentMethods: [],
  // Agent
  businessName: "",
  businessRegistrationNumber: "",
  contactEmailBookings: "",
  // Admin
  employeeId: "",
};

export const lastTransaction = {
  id: "TXN-12345",
  amount: "5000 LKR",
  date: "2026-02-10",
  status: "Success",
};

export const ROLES = ["Tourist", "Agent", "Hotel Manager", "Admin"];
export const LANGUAGES = ["English", "Sinhala", "Tamil"];

export const STORAGE_KEYS = {
  USERS: "tourism_app_users",
  CURRENT_USER: "tourism_app_current_user",
  REMEMBER_ME: "tourism_app_remember_me",
};
