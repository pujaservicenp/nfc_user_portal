
import { API_BASE } from '../config/api';

function normalizeFieldName(field) {
  if (!field || typeof field !== 'string') return field;

  const map = {
    phone: 'phone_number',
    phoneNumber: 'phone_number',
    username: 'email',
  };

  return map[field] || field;
}

function parseFieldErrors(rawErrors) {
  if (!rawErrors) return {};

  if (typeof rawErrors === 'string') {
    return { form: rawErrors };
  }

  if (Array.isArray(rawErrors)) {
    return { form: rawErrors.filter(Boolean).join(', ') };
  }

  if (typeof rawErrors === 'object') {
    const parsed = {};

    Object.entries(rawErrors).forEach(([key, value]) => {
      const normalizedKey = normalizeFieldName(key);

      if (Array.isArray(value)) {
        parsed[normalizedKey] = value.filter(Boolean).join(', ');
      } else if (typeof value === 'string') {
        parsed[normalizedKey] = value;
      } else if (value && typeof value === 'object') {
        const nested = Object.values(value).flat().filter(Boolean).join(', ');
        if (nested) parsed[normalizedKey] = nested;
      }
    });

    return parsed;
  }

  return {};
}

function parseApiError(responseData, fallbackMessage) {
  const fieldErrors = parseFieldErrors(
    responseData?.errors || responseData?.validation_errors || responseData?.fieldErrors
  );

  const preferredFieldOrder = [
    'phone_number',
    'email',
    'name',
    'executive_title',
    'organization',
    'address',
    'password',
    'profile_image',
    'organization_logo',
    'form',
  ];

  const prioritizedFieldMessage = preferredFieldOrder
    .map((field) => fieldErrors[field])
    .find(Boolean);

  const primaryFieldMessage = Object.values(fieldErrors).find(Boolean);
  const messageFromApi =
    responseData?.message ||
    responseData?.error ||
    responseData?.detail;

  const isGenericMessage = (message) => {
    if (!message || typeof message !== 'string') return true;
    const normalized = message.toLowerCase();
    return [
      'validation error',
      'validation failed',
      'request failed',
      'unprocessable entity',
      'registration failed',
      'something went wrong',
      'error',
    ].includes(normalized.trim());
  };

  const message =
    (isGenericMessage(messageFromApi)
      ? prioritizedFieldMessage || primaryFieldMessage || messageFromApi
      : messageFromApi) ||
    primaryFieldMessage ||
    fallbackMessage;

  return { message, fieldErrors };
}

function saveTokens(accessToken, refreshToken = null) {
  if (accessToken) {
    localStorage.setItem('access_token', accessToken);
    document.cookie = `access_token=${accessToken}; path=/; max-age=${60 * 60 * 24 * 7}; SameSite=Lax`;
  }
  if (refreshToken) {
    localStorage.setItem('refresh_token', refreshToken);
  }
}

function toBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
  });
}

export function logout() {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
  localStorage.removeItem('user');
  document.cookie = 'access_token=; path=/; max-age=0; SameSite=Lax';
  window.location.href = '/signin';
}

async function verifyToken(token) {
  try {
    const response = await fetch(`${API_BASE}/profile`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });
    return response.ok;
  } catch {
    return false;
  }
}

export async function loginWithCredentials(email, password) {
  try {
    const existingToken = typeof window !== 'undefined'
      ? localStorage.getItem('access_token')
      : null;

    if (existingToken) {
      const isValid = await verifyToken(existingToken);
      if (isValid) {
        return { success: true, reused: true };
      }
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user');
      document.cookie = 'access_token=; path=/; max-age=0; SameSite=Lax';
    }

    const response = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      const { message, fieldErrors } = parseApiError(
        data,
        'Login failed. Please check your credentials.'
      );

      return {
        success: false,
        error: message,
        fieldErrors,
        status: response.status,
      };
    }

    const innerData = data.data || data;
    const access_token = innerData.token || innerData.access_token || innerData.accessToken;
    const refresh_token = innerData.refresh_token || innerData.refreshToken;
    const user = innerData.user || data.user;

    if (!access_token) {
      throw new Error(`No access token received. Response: ${JSON.stringify(data)}`);
    }

    saveTokens(access_token, refresh_token);

    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    }

    return { success: true, reused: false, data };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, error: error.message, fieldErrors: {} };
  }
}

export async function registerUser({
  name,
  executive_title,
  organization,
  address,
  email,
  phone_number,
  password,
  profile_image,
  organization_logo,
}) {
  try {
    // Validate inputs before sending
    if (!name || !executive_title || !organization || !email || !password || !phone_number) {
      return {
        success: false,
        error: 'All fields are required',
        fieldErrors: {
          ...(name ? {} : { name: 'Name is required' }),
          ...(executive_title ? {} : { executive_title: 'Executive title is required' }),
          ...(organization ? {} : { organization: 'Organization is required' }),
          ...(email ? {} : { email: 'Email is required' }),
          ...(phone_number ? {} : { phone_number: 'Phone number is required' }),
          ...(password ? {} : { password: 'Password is required' }),
        },
      };
    }

    // Format phone number - remove any spaces or dashes, ensure 10 digits
    const cleanPhoneNumber = phone_number.replace(/\D/g, '').slice(-10);
    
    if (cleanPhoneNumber.length !== 10) {
      return { 
        success: false, 
        error: 'Phone number must be 10 digits (e.g., 9856782641)',
        fieldErrors: {
          phone_number: 'Phone number must be 10 digits (e.g., 9856782641)',
        },
      };
    }

    // Validate password - minimum 8 characters
    if (password.length < 8) {
      return { 
        success: false, 
        error: 'Password must be at least 8 characters long',
        fieldErrors: {
          password: 'Password must be at least 8 characters long',
        },
      };
    }

    let profileImagePayload = null;
    if (profile_image instanceof File) {
      profileImagePayload = await toBase64(profile_image);
    }

    let organizationLogoPayload = null;
    if (organization_logo instanceof File) {
      organizationLogoPayload = await toBase64(organization_logo);
    }

    // Send registration request with cleaned data
    const payload = {
      name: name.trim(),
      executive_title: executive_title.trim(),
      organization: organization.trim(),
      address: address?.trim() || '',
      email: email.trim().toLowerCase(),
      phone_number: cleanPhoneNumber,
      password: password,
      ...(profileImagePayload ? { profile_image: profileImagePayload } : {}),
      ...(organizationLogoPayload ? { organization_logo: organizationLogoPayload } : {}),
    };

    

    const response = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    // Parse response
    let data;
    const contentType = response.headers.get('content-type');
    
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      // If response is not JSON, treat as text
      const text = await response.text();
      data = text ? { message: text } : {};
    }

    

    // Check if response is OK (2xx status)
    if (response.ok) {
      // SUCCESS - even if data is empty
      
      
      // Try to extract token from various possible locations
      const innerData = data.data || data;
      const access_token = 
        innerData.token || 
        innerData.access_token || 
        innerData.accessToken ||
        data.token ||
        data.access_token ||
        data.accessToken;
      
      const refresh_token = 
        innerData.refresh_token || 
        innerData.refreshToken ||
        data.refresh_token ||
        data.refreshToken;
      
      const user = 
        innerData.user || 
        data.user;

      // If we got a token, save it
      if (access_token) {
        saveTokens(access_token, refresh_token);
        if (user) {
          localStorage.setItem('user', JSON.stringify(user));
        }
      }

      return { success: true, data };
    } else {
      // FAILURE - status is not OK (4xx, 5xx)
      const { message, fieldErrors } = parseApiError(data, 'Registration failed');

      console.error('Registration error response:', {
        status: response.status,
        statusText: response.statusText,
        data,
        payload,
      });

      return { 
        success: false, 
        error: message,
        fieldErrors,
        details: data.errors || data.detail,
        status: response.status,
      };
    }
  } catch (error) {
    console.error('Register error:', error);
    return { success: false, error: error.message, fieldErrors: {} };
  }
}

export async function startGoogleLogin() {
  const redirectUri = encodeURIComponent(`${window.location.origin}/api/auth/google/callback`);
  const response = await fetch(
    `${API_BASE}/auth/google/redirect?redirect_uri=${redirectUri}`,
    {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
    }
  );

  let data = {};
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    data = await response.json();
  }

  if (!response.ok) {
    const message = data?.message || 'Failed to initialize Google login';
    throw new Error(message);
  }

  const googleAuthUrl = data?.data?.url || data?.url;
  if (!googleAuthUrl) {
    throw new Error('Google OAuth URL was not returned by the server');
  }

  window.location.assign(googleAuthUrl);
}

export async function exchangeGoogleToken({ token, code, state } = {}) {
  try {
    const redirectUri = `${window.location.origin}/api/auth/google/callback`;

    const payload = {
      ...(token ? {
        token,
        id_token: token,
        google_token: token,
        credential: token,
      } : {}),
      ...(code ? {
        code,
        auth_code: code,
      } : {}),
      ...(state ? { state } : {}),
      redirect_uri: redirectUri,
    };

    if (!token && !code) {
      return {
        success: false,
        error: 'Missing Google token or authorization code',
        fieldErrors: {},
      };
    }

    const response = await fetch(`${API_BASE}/auth/google/exchange`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    let data = {};
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    }

    if (!response.ok) {
      const { message, fieldErrors } = parseApiError(
        data,
        'Google login failed. Please try again.'
      );

      return {
        success: false,
        error: message,
        fieldErrors,
        status: response.status,
      };
    }

    const innerData = data.data || data;
    const access_token = innerData.token || innerData.access_token || innerData.accessToken;
    const refresh_token = innerData.refresh_token || innerData.refreshToken;
    const user = innerData.user || data.user;

    if (!access_token) {
      return {
        success: false,
        error: 'Google login succeeded but no access token was returned',
        fieldErrors: {},
      };
    }

    saveTokens(access_token, refresh_token);
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    }

    return { success: true, data };
  } catch (error) {
    console.error('Google exchange error:', error);
    return { success: false, error: error.message, fieldErrors: {} };
  }
}

export function isAuthenticated() {
  return !!localStorage.getItem('access_token');
}

export function getCurrentUser() {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
}