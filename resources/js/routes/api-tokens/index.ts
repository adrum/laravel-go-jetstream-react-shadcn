import { route } from '../route';

export const index = route('get', '/user/api-tokens');
export const store = route('post', '/user/api-tokens');
export const update = route('put', '/user/api-tokens/{token}');
export const destroy = route('delete', '/user/api-tokens/{token}');
