// Authentication & User Data Layer for CargoTrace
// Compliant with Slide 11 (Users Table ERD) & Slide 12/13 (Sanctum RESTful Auth)

export const DEFAULT_USERS = [
  {
    id: 1,
    name: "Captain Alexander Hart",
    email: "admin@cargotrace.com",
    password: "admin123",
    role: "admin",
    title: "Fleet Operations & System Director",
    company: "CargoTrace Global Maritime HQ",
    avatarColor: "from-purple-600 to-indigo-600",
    token: "1|adm_7bC901SanctumTokenCargoTrace2026"
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    email: "operator@cargotrace.com",
    password: "operator123",
    role: "operator",
    title: "Senior Port & Voyage Dispatcher",
    company: "Tanjung Perak Operations Hub",
    avatarColor: "from-blue-600 to-cyan-600",
    token: "2|ops_8fD102SanctumTokenCargoTrace2026"
  },
  {
    id: 10,
    name: "Bambang Wijaya",
    email: "customer@agromakmur.com",
    password: "customer123",
    role: "customer",
    title: "Supply Chain & Logistics Director",
    company: "PT Agromakmur Sentosa",
    avatarColor: "from-emerald-600 to-teal-600",
    token: "10|cus_9eE203SanctumTokenCargoTrace2026"
  }
];

const USERS_STORAGE_KEY = 'cargotrace_registered_users';
const AUTH_STORAGE_KEY = 'cargotrace_active_session';

export function getRegisteredUsers() {
  try {
    const raw = localStorage.getItem(USERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
      return DEFAULT_USERS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_USERS;
  } catch (e) {
    console.error('Failed to read users from localStorage:', e);
    return DEFAULT_USERS;
  }
}

export function saveRegisteredUsers(users) {
  try {
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
  } catch (e) {
    console.error('Failed to save users to localStorage:', e);
  }
}

export function authenticate(email, password) {
  const users = getRegisteredUsers();
  const trimmedEmail = (email || '').trim().toLowerCase();
  
  // Accept alternate email alias for customer if budi@agromakmur.co.id is entered
  const matched = users.find(u => {
    const uEmail = u.email.toLowerCase();
    const isDirectMatch = uEmail === trimmedEmail;
    const isAliasMatch = (trimmedEmail === 'budi@agromakmur.co.id' && u.role === 'customer');
    return (isDirectMatch || isAliasMatch) && u.password === password;
  });

  if (!matched) {
    return {
      success: false,
      message: "Email atau password tidak sesuai. Silakan periksa kembali."
    };
  }

  // Generate / refresh Sanctum token preview
  const authenticatedUser = {
    ...matched,
    lastLoginAt: new Date().toISOString()
  };

  return {
    success: true,
    message: "Autentikasi berhasil",
    user: authenticatedUser,
    token: matched.token || `${matched.id}|sanctum_${Date.now()}`
  };
}

export function registerNewUser({ name, email, password, role = 'customer', company_name, phone = '' }) {
  const users = getRegisteredUsers();
  const trimmedEmail = (email || '').trim().toLowerCase();

  if (users.some(u => u.email.toLowerCase() === trimmedEmail)) {
    return {
      success: false,
      message: "Email sudah terdaftar dalam sistem. Gunakan email lain atau silakan login."
    };
  }

  const newId = Date.now();
  const newUser = {
    id: newId,
    name: name.trim(),
    email: trimmedEmail,
    password,
    role: role || 'customer',
    title: role === 'customer' ? 'Corporate Consignee' : role === 'operator' ? 'Logistics Specialist' : 'System Officer',
    company: company_name || (role === 'customer' ? 'PT Agromakmur Sentosa' : 'CargoTrace Global'),
    phone: phone || '+628123456789',
    avatarColor: role === 'admin' ? 'from-purple-600 to-indigo-600' : role === 'operator' ? 'from-blue-600 to-cyan-600' : 'from-emerald-600 to-teal-600',
    token: `${newId}|sanctum_${Math.random().toString(36).substring(2, 10)}`,
    lastLoginAt: new Date().toISOString()
  };

  const updatedUsers = [...users, newUser];
  saveRegisteredUsers(updatedUsers);

  return {
    success: true,
    message: "Akun berhasil didaftarkan!",
    user: newUser
  };
}

export function getActiveSession() {
  try {
    const raw = localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

export function setActiveSession(user) {
  try {
    if (user) {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch (e) {
    console.error('Failed to update session:', e);
  }
}
