import { API_BASE } from '@/src/config/api';

const BLOGS_ENDPOINT = `${API_BASE}/website/blogs`;

function getAuthorizationHeader() {
  const token =
    process.env.WEBSITE_BLOGS_BEARER_TOKEN ||
    process.env.BLOGS_API_BEARER_TOKEN ||
    process.env.API_BEARER_TOKEN;

  if (!token) return null;
  return token.startsWith('Bearer ') ? token : `Bearer ${token}`;
}

function toPlainText(value) {
  if (!value || typeof value !== 'string') return '';
  return value
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function toReadTime(value, fallbackText = '') {
  if (value && typeof value === 'string') return value;
  if (typeof value === 'number' && Number.isFinite(value)) return `${value} min read`;

  const words = fallbackText.split(/\s+/).filter(Boolean).length;
  if (!words) return '5 min read';
  const minutes = Math.max(1, Math.ceil(words / 220));
  return `${minutes} min read`;
}

function toDateLabel(value) {
  if (!value) return 'Recent';

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function normalizeContentSections(raw) {
  if (Array.isArray(raw) && raw.length > 0) {
    return raw
      .map((section, index) => {
        if (typeof section === 'string') {
          return {
            heading: `Section ${index + 1}`,
            body: toPlainText(section),
          };
        }

        if (section && typeof section === 'object') {
          const heading = section.heading || section.title || `Section ${index + 1}`;
          const body = toPlainText(section.body || section.content || section.description || '');
          return { heading, body };
        }

        return null;
      })
      .filter(Boolean)
      .filter((section) => section.body);
  }

  const fallbackBody = toPlainText(typeof raw === 'string' ? raw : '');
  if (!fallbackBody) return [];

  return [
    {
      heading: 'Overview',
      body: fallbackBody,
    },
  ];
}

export function normalizeWebsiteBlog(blog, index = 0) {
  if (!blog || typeof blog !== 'object') return null;

  const slug =
    blog.slug ||
    blog.blog_slug ||
    blog.url_slug ||
    blog.permalink ||
    blog.path ||
    null;

  const title = blog.title || blog.name || `Blog Post ${index + 1}`;
  const excerpt = toPlainText(blog.excerpt || blog.summary || blog.short_description || blog.description || '');
  const rawContent = blog.content || blog.body || blog.article || blog.description || '';

  return {
    id: blog.id || slug || index + 1,
    slug,
    title,
    excerpt: excerpt || toPlainText(rawContent).slice(0, 180),
    category: blog.category || blog.type || 'Insights',
    readTime: toReadTime(blog.read_time || blog.readTime || blog.reading_time, toPlainText(rawContent)),
    publishedAt: toDateLabel(blog.published_at || blog.publishedAt || blog.created_at || blog.createdAt),
    author: blog.author || blog.author_name || blog.created_by || 'GrowSnap Team',
    coverImage: blog.featured_image || blog.cover_image || blog.coverImage || blog.image || blog.feature_image || blog.thumbnail || null,
    htmlDescription: typeof blog.description === 'string' ? blog.description : '',
    coverAccent: 'from-cyan-100 via-blue-100 to-indigo-100',
    content: normalizeContentSections(rawContent),
  };
}

async function parseResponseJson(response) {
  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) return {};
  return response.json();
}

function extractBlogsList(payload) {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.data?.blogs)) return payload.data.blogs;
  if (Array.isArray(payload?.blogs)) return payload.blogs;
  return [];
}

function extractSingleBlog(payload) {
  if (!payload) return null;
  if (payload?.data && !Array.isArray(payload.data) && typeof payload.data === 'object') return payload.data;
  if (payload?.blog && typeof payload.blog === 'object') return payload.blog;
  if (!Array.isArray(payload) && typeof payload === 'object') return payload;
  return null;
}

export async function fetchWebsiteBlogs() {
  const authorization = getAuthorizationHeader();

  if (!authorization) {
    return [];
  }

  const response = await fetch(BLOGS_ENDPOINT, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: authorization,
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    return [];
  }

  const payload = await parseResponseJson(response);
  const blogs = extractBlogsList(payload);

  return blogs
    .map((blog, index) => normalizeWebsiteBlog(blog, index))
    .filter(Boolean)
    .filter((blog) => !!blog.slug);
}

export async function fetchWebsiteBlogBySlug(slug) {
  const authorization = getAuthorizationHeader();
  if (!authorization || !slug) return null;

  const response = await fetch(`${BLOGS_ENDPOINT}/${encodeURIComponent(slug)}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: authorization,
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    return null;
  }

  const payload = await parseResponseJson(response);
  const rawBlog = extractSingleBlog(payload);
  if (!rawBlog) return null;

  return normalizeWebsiteBlog(rawBlog);
}
