import { redirect } from '@sveltejs/kit';
import { base } from '$app/paths';

// Old address, still linked from elsewhere
export const load = () => redirect(308, `${base}/ueber-uns/`);
