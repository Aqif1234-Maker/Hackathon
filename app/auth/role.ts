// app/auth/role.ts

// Current logged-in user role
// 'user' -> normal user, 'admin' -> admin user, null -> not logged in
export let currentUserRole: 'user' | 'admin' | null = null;

// Function to set role after login
export function setCurrentUserRole(role: 'user' | 'admin') {
  currentUserRole = role;
}

// Function to log out
export function logout() {
  currentUserRole = null;
}