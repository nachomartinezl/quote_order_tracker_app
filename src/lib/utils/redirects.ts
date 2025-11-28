import { browser } from '$app/environment';
import { goto } from '$app/navigation';

/**
 * Redirects users if they don't have the required role.
 * Safe to call in reactive statements ($:).
 */
export function routeGuard(user: any, allowedRoles: string | string[]) {
  // 1. STOP if running on server (Fixes the 500 Error)
  if (!browser) return;

  // 2. Wait for user to load
  if (!user) return;

  // 3. Normalize allowedRoles to an array
  const allowed = Array.isArray(allowedRoles) ? allowedRoles : [allowedRoles];

  // 4. Check permissions
  if (!allowed.includes(user.role)) {
    console.warn(`Redirecting ${user.role} from restricted page.`);
    
    // Redirect map
    const homes: Record<string, string> = {
      admin: '/admin',
      sales: '/sales',
      purchases: '/purchases',
      client: '/client'
    };

    const target = homes[user.role] || '/login';
    goto(target);
  }
}