import { route } from '../route';

export const request = route('get', '/forgot-password');
export const email = route('post', '/forgot-password');
export const reset = route('get', '/reset-password/{token}');
export const update = route('post', '/reset-password');
export const confirmation = route('get', '/user/confirmed-password-status');
