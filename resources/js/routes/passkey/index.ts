import { route } from '../route';

export const loginOptions = route('get', '/passkeys/login/options');
export const login = route('post', '/passkeys/login');
export const confirmOptions = route('get', '/passkeys/confirm/options');
export const confirm = route('post', '/passkeys/confirm');
export const registrationOptions = route('get', '/user/passkeys/options');
export const store = route('post', '/user/passkeys');
export const destroy = route('delete', '/user/passkeys/{passkey}');
