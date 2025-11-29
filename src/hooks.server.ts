import { serverGql } from '$lib/server/api';
import type { Handle } from '@sveltejs/kit';

const GetUserQuery = `
  query me {
    me {
      id
      name
      email
      role
    }
  }
`;

export const handle: Handle = async ({ event, resolve }) => {
  const token = event.cookies.get('auth_token');

  if (token) {
    try {
      const data = await serverGql(GetUserQuery, {}, token);
      if (data && data.me) {
        event.locals.user = data.me;
      }
    } catch (error) {
      // Token is invalid or expired, proceed without a user
      console.log('Server hook error:', error);
    }
  }

  return resolve(event);
};
