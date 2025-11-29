import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ locals, url }) => {
  // If the user is not authenticated, redirect to the login page
  if (!locals.user) {
    throw redirect(303, `/login?redirectTo=${url.pathname}`);
  }

  // If the user is logged in, but accessing a page they shouldn't,
  // redirect them to their respective home page.
  const { role } = locals.user;
  const path = url.pathname;

  if (role === 'admin' && !path.startsWith('/admin')) {
    throw redirect(303, '/admin');
  } else if (role === 'sales' && !path.startsWith('/sales')) {
    throw redirect(303, '/sales');
  } else if (role === 'purchases' && !path.startsWith('/purchases')) {
    throw redirect(303, '/purchases');
  } else if (role === 'client' && !path.startsWith('/client')) {
    throw redirect(303, '/client');
  }

  return {
    user: locals.user
  };
};