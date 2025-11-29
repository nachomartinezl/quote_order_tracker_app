import { createContext } from 'svelte';
import type { User } from '$lib/stores/auth';

export const [getUser, setUser] = createContext<User>();
