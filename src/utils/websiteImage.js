import { API_BASE } from '../config/api';

export function websiteImage(value) {
  if (!value || typeof value !== 'string') return null;
  if (/^https?:\/\//i.test(value)) return value;
  const origin = API_BASE.replace(/\/api\/?$/, '');
  const path = value.replace(/^\/+/, '');
  return `${origin}/${path.startsWith('storage/') ? path : `storage/${path}`}`;
}
