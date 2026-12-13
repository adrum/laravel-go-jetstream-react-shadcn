import { route } from '../route';

export const store = route('post', '/teams/{team}/members');
export const update = route('put', '/teams/{team}/members/{user}');
export const destroy = route('delete', '/teams/{team}/members/{user}');
