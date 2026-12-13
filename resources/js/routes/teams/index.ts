import { route } from '../route';

export const create = route('get', '/teams/create');
export const store = route('post', '/teams');
export const show = route('get', '/teams/{team}');
export const update = route('put', '/teams/{team}');
export const destroy = route('delete', '/teams/{team}');
