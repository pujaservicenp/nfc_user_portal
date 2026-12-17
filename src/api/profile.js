"use client";

import React from "react";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import { mutate } from "swr";
import { fetcher, axiosInstance, publicFetcher, publicProfileFetcher } from "./axios";
import { endpoints } from "./endpoints";

const PUBLIC_PROFILE_CACHE_PREFIX = "growsnap-public-profile-cache:";

const normalizeProfileThemeFields = (profile) => {
  if (!profile || typeof profile !== "object") return profile;

  const settingsThemeId =
    profile?.settings?.themes_id ??
    profile?.settings?.theme_id ??
    profile?.settings?.theme?.id ??
    profile?.settings?.theme?.theme_id ??
    profile?.settings?.theme?.profile_design_id ??
    null;

  const topLevelThemeId =
    profile?.themes_id ??
    profile?.theme_id ??
    profile?.theme?.id ??
    profile?.theme?.theme_id ??
    profile?.theme?.profile_design_id ??
    settingsThemeId ??
    null;

  return {
    ...profile,
    theme_id: topLevelThemeId,
    themes_id: topLevelThemeId,
    settings: profile?.settings
      ? {
          ...profile.settings,
          theme_id: profile.settings.theme_id ?? settingsThemeId,
          themes_id: profile.settings.themes_id ?? settingsThemeId,
        }
      : profile.settings,
  };
};

const getPublicProfileCacheKey = (id) =>
  id ? `${PUBLIC_PROFILE_CACHE_PREFIX}${id}` : null;

const clearCachedPublicProfile = (id) => {
  if (typeof window === "undefined") return;

  const cacheKey = getPublicProfileCacheKey(id);
  if (!cacheKey) return;

  try {
    window.localStorage.removeItem(cacheKey);
  } catch {
    // Ignore storage failures.
  }
};

// ─────────────────────────────────────────────
// PROFILE
// ─────────────────────────────────────────────

export const useGetProfileData = () => {
  const { data, error, isLoading, mutate } = useSWR(endpoints.profile, fetcher);
  return {
    profileData: data?.data,
    error,
    isLoading,
    mutate,
  };
};

export const useGetProfileDataBySlug = (slug) => {
  const { data, error, isLoading } = useSWR(
    slug ? endpoints.profileBySlug(slug) : null,
    publicFetcher,
    { revalidateOnFocus: false, dedupingInterval: 60000 }
  );
  return {
    profileData: normalizeProfileThemeFields(data?.data || data),
    error,
    isLoading,
  };
};

export const useGetProfileDataById = (id) => {
  const { data, error, isLoading } = useSWR(
    id ? endpoints.profileById(id) : null,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 60000 }
  );
  return {
    profileData: normalizeProfileThemeFields(data?.data || data),
    error,
    isLoading,
  };
};

const profileUpdater = async (url, { arg: data }) => {
  try {
    const allowedKeys = [
      "name",
      "email",
      "executive_title",
      "organization",
      "organization_slogan",
      "phone_number",
      "address",
      "professional_narrative",
      "profile_image",
      "cover_image",
      "show_cover_photo",
      "organization_logo",
      "company_logo",
      "whatsapp_number",
      "website_url",
      "location_url",
    ];

    const normalizeProfileValue = (value) => {
      if (typeof value !== "string") return value;
      const trimmed = value.trim();
      return trimmed === "" ? null : trimmed;
    };

    const payload = Object.fromEntries(
      allowedKeys
        .map((key) => {
          if (!Object.prototype.hasOwnProperty.call(data, key)) return [key, undefined];
          return [key, normalizeProfileValue(data[key])];
        })
        .filter(([, value]) => value !== undefined)
    );

    

    const response = await axiosInstance.put(url, payload);

    

    return response.data;
  } catch (error) {
    const fieldErrors =
      error.response?.data?.errors ||
      error.response?.data?.validation_errors ||
      error.response?.data?.fieldErrors;

    const fieldMessage = fieldErrors && typeof fieldErrors === "object"
      ? Object.values(fieldErrors).flat().find(Boolean)
      : null;

    const message =
      fieldMessage ||
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Failed to update profile";
    throw new Error(message);
  }
};

export const useUpdateProfile = () => {
  const { trigger, isMutating, error, reset } = useSWRMutation(
    endpoints.profile,
    profileUpdater,
    {
      throwOnError: true,
      onSuccess: (data) => {
        const updatedProfile = data?.data || data || null;

        // Revalidate the profile data cache after successful update
        mutate(endpoints.profile);
        // Clear all public profile caches by using a matcher function
        // This clears keys like: profile/{id}, profile/{slug}, users/{id}, etc.
        mutate((key) => {
          if (typeof key !== 'string') return false;
          return key.startsWith('profile/') || key.startsWith('users/');
        }, undefined, false);

        if (updatedProfile && typeof updatedProfile === "object") {
          const publicProfileKeys = new Set(
            [updatedProfile.id, updatedProfile.slug, updatedProfile.username].filter(Boolean)
          );

          publicProfileKeys.forEach((cacheId) => {
            clearCachedPublicProfile(cacheId);
            mutate(endpoints.publicProfile(cacheId), updatedProfile, false);
          });
        }
      }
    }
  );
  return {
    updateProfile: trigger,
    isMutating,
    error,
    reset,
  };
};



export const useGetPublicProfile = (id) => {
  const { data, error, isLoading } = useSWR(
    id ? endpoints.publicProfile(id) : null,
    publicProfileFetcher,
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      refreshInterval: 0,
      dedupingInterval: 60000,
      errorRetryInterval: 10000,
      errorRetryCount: 1,
      onErrorRetry: (error, key, config, revalidate, { retryCount }) => {
        if ((error.status >= 400 && error.status < 500) || retryCount > 1) return;
        setTimeout(() => revalidate({ retryCount }), config.errorRetryInterval);
      },
    }
  );
  
  const normalizedData = error ? null : normalizeProfileThemeFields(data?.data || data || null);

  React.useEffect(() => {
    if (id && error) clearCachedPublicProfile(id);
  }, [id, error]);
  
  return {
    // Normalize backend responses that may be either { ...profile } or { data: { ...profile } }
    profileData: normalizedData,
    error: error && !normalizedData ? error : null,
    isLoading,
  };
};
// ─────────────────────────────────────────────
// PROFILE LOGS
// ─────────────────────────────────────────────

export const useGetProfileLogs = (profileId) => {
  const { data, error, isLoading, mutate } = useSWR(
    profileId ? endpoints.profileLogs(profileId) : null,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 30000, shouldRetryOnError: false }
  );

  return {
    logs: data?.data?.logs || data?.logs || [],
    total: data?.data?.total || data?.total || 0,
    isLoading,
    error,
    mutate,
  };
};

// ─────────────────────────────────────────────
// PROFILE METRICS
// ─────────────────────────────────────────────

export const useGetProfileMetrics = (profileId) => {
  const { data, error, isLoading, mutate } = useSWR(
    profileId ? endpoints.profileMetrics(profileId) : null,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 30000, shouldRetryOnError: false }
  );
  return {
    metrics: data?.data || data || null,
    isLoading,
    error,
    mutate,
  };
};

// ─────────────────────────────────────────────
// PROFILE ANALYTICS
// ─────────────────────────────────────────────

export const useGetProfileAnalytics = (profileId, options = {}) => {
  const { enabled = false } = options;

  const { data, error, isLoading, mutate } = useSWR(
    enabled && profileId ? endpoints.profileAnalytics(profileId) : null,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 60000, shouldRetryOnError: false }
  );

  return {
    analyticsData: data?.data || data || null,
    isLoading,
    error,
    mutate,
  };
};

// ─────────────────────────────────────────────
// SOCIAL MEDIA
// ─────────────────────────────────────────────

export const useGetSocialPlatforms = () => {
  const { data, error, isLoading } = useSWR(endpoints.socialMedia, fetcher);
  return {
    platforms: data?.data || [],
    isLoading,
    isError: !!error,
    error,
  };
};

export const useGetActiveSocialPlatforms = () => {
  const { data, error, isLoading } = useSWR(endpoints.socialMediaActive, fetcher);
  return {
    activePlatforms: data?.data || [],
    isLoading,
    isError: !!error,
    error,
  };
};

export const useGetSocialPlatformById = (id) => {
  const { data, error, isLoading } = useSWR(
    id ? endpoints.socialMediaById(id) : null,
    fetcher
  );
  return {
    platform: data?.data || null,
    isLoading,
    isError: !!error,
    error,
  };
};

// ─────────────────────────────────────────────
// PHONE NUMBERS
// ─────────────────────────────────────────────

export const useGetPhones = () => {
  const { data, error, isLoading, mutate } = useSWR(
    endpoints.phones,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 60000 }
  );
  return {
    phones: data?.data || data || [],
    isLoading,
    error,
    mutate,
  };
};

const createPhoneFn = async (url, { arg }) => {
  try {
    const response = await axiosInstance.post(url, arg);
    return response.data;
  } catch (err) {
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Failed to add phone number";
    throw new Error(message);
  }
};

export const useCreatePhone = () => {
  const { trigger, isMutating, error } = useSWRMutation(
    endpoints.phones,
    createPhoneFn,
    {
      onSuccess: (newPhone) => {
        mutate(endpoints.phones, (current) => {
          const list = current?.data || current || [];
          return { ...current, data: [...list, newPhone] };
        }, false);
      },
    }
  );
  return {
    createPhone: trigger,
    isCreating: isMutating,
    createError: error,
  };
};

const updatePhoneFn = async (url, { arg }) => {
  const { id, ...data } = arg;
  try {
    const response = await axiosInstance.put(`${url}/${id}`, data);
    return response.data;
  } catch (err) {
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Failed to update phone number";
    throw new Error(message);
  }
};

export const useUpdatePhone = () => {
  const { trigger, isMutating, error } = useSWRMutation(
    endpoints.phones,
    updatePhoneFn,
    {
      onSuccess: (updatedPhone) => {
        mutate(endpoints.phones, (current) => {
          const list = current?.data || current || [];
          return { ...current, data: list.map((p) => (p.id === updatedPhone.id ? updatedPhone : p)) };
        }, false);
      },
    }
  );
  return {
    updatePhone: trigger,
    isUpdating: isMutating,
    updateError: error,
  };
};

const deletePhoneFn = async (url, { arg: phoneId }) => {
  try {
    await axiosInstance.delete(`${url}/${phoneId}`);
    return phoneId;
  } catch (err) {
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Failed to delete phone number";
    throw new Error(message);
  }
};

export const useDeletePhone = () => {
  const { trigger, isMutating, error } = useSWRMutation(
    endpoints.phones,
    deletePhoneFn,
    {
      onSuccess: (deletedId) => {
        mutate(endpoints.phones, (current) => {
          const list = current?.data || current || [];
          return { ...current, data: list.filter((p) => p.id !== deletedId) };
        }, false);
      },
    }
  );
  return {
    deletePhone: trigger,
    isDeleting: isMutating,
    deleteError: error,
  };
};

// ─────────────────────────────────────────────
// ECOSYSTEM NODES
// ─────────────────────────────────────────────

export const useGetEcosystemNodes = () => {
  const { data, error, isLoading, mutate } = useSWR(
    endpoints.ecosystemNodes,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 60000 }
  );
  return {
    nodes: data?.data || data || [],
    isLoading,
    error,
    mutate,
  };
};

const createNodeFn = async (url, { arg }) => {
  try {
    const response = await axiosInstance.post(url, arg);
    return response.data;
  } catch (err) {
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Failed to add ecosystem node";
    throw new Error(message);
  }
};

export const useCreateEcosystemNode = () => {
  const { trigger, isMutating, error } = useSWRMutation(
    endpoints.ecosystemNodes,
    createNodeFn,
    {
      onSuccess: (newNode) => {
        mutate(endpoints.ecosystemNodes, (current) => {
          const list = current?.data || current || [];
          return { ...current, data: [...list, newNode] };
        }, false);
      },
    }
  );
  return {
    createNode: trigger,
    isCreating: isMutating,
    createError: error,
  };
};

const updateNodeFn = async (url, { arg }) => {
  const { id, ...data } = arg;
  try {
    const response = await axiosInstance.put(`${url}/${id}`, data);
    return response.data;
  } catch (err) {
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Failed to update ecosystem node";
    throw new Error(message);
  }
};

export const useUpdateEcosystemNode = () => {
  const { trigger, isMutating, error } = useSWRMutation(
    endpoints.ecosystemNodes,
    updateNodeFn,
    {
      onSuccess: (updatedNode) => {
        mutate(endpoints.ecosystemNodes, (current) => {
          const list = current?.data || current || [];
          return { ...current, data: list.map((n) => (n.id === updatedNode.id ? updatedNode : n)) };
        }, false);
      },
    }
  );
  return {
    updateNode: trigger,
    isUpdating: isMutating,
    updateError: error,
  };
};

const deleteNodeFn = async (url, { arg: nodeId }) => {
  try {
    await axiosInstance.delete(`${url}/${nodeId}`);
    return nodeId;
  } catch (err) {
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Failed to delete ecosystem node";
    throw new Error(message);
  }
};

export const useDeleteEcosystemNode = () => {
  const { trigger, isMutating, error } = useSWRMutation(
    endpoints.ecosystemNodes,
    deleteNodeFn,
    {
      onSuccess: (deletedId) => {
        mutate(endpoints.ecosystemNodes, (current) => {
          const list = current?.data || current || [];
          return { ...current, data: list.filter((n) => n.id !== deletedId) };
        }, false);
      },
    }
  );
  return {
    deleteNode: trigger,
    isDeleting: isMutating,
    deleteError: error,
  };
};

// ─────────────────────────────────────────────
// USER SETTINGS
// ─────────────────────────────────────────────

export const useGetUserSettings = () => {
  const { data, error, isLoading, mutate: mutateSettings } = useSWR(
    endpoints.settings,
    fetcher,
    { revalidateOnFocus: false, dedupingInterval: 30000 }
  );
  return {
    settings: data?.data ?? null,
    isLoading,
    isError: !!error,
    error,
    mutate: mutateSettings,
  };
};

const updateSettingsFn = async (url, { arg }) => {
  try {
    const response = await axiosInstance.put(url, arg);
    return response.data;
  } catch (err) {
    const hasThemesId = Object.prototype.hasOwnProperty.call(arg || {}, "themes_id");
    const canRetryWithThemeId = hasThemesId && !Object.prototype.hasOwnProperty.call(arg || {}, "theme_id");

    if (canRetryWithThemeId) {
      try {
        const fallbackPayload = {
          ...arg,
          theme_id: arg.themes_id,
        };
        delete fallbackPayload.themes_id;

        const fallbackResponse = await axiosInstance.put(url, fallbackPayload);
        return fallbackResponse.data;
      } catch (fallbackErr) {
        err = fallbackErr;
      }
    }

    const fieldErrors =
      err?.response?.data?.errors ||
      err?.response?.data?.validation_errors ||
      err?.response?.data?.fieldErrors;

    const firstFieldMessage = fieldErrors && typeof fieldErrors === "object"
      ? Object.values(fieldErrors).flat().find(Boolean)
      : null;

    const message =
      firstFieldMessage ||
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Failed to update settings";

    throw new Error(message);
  }
};

export const useUpdateUserSettings = () => {
  const { trigger, isMutating, error } = useSWRMutation(
    endpoints.settings,
    updateSettingsFn,
    { onSuccess: () => mutate(endpoints.settings) }
  );
  return {
    updateSettings: trigger,
    isUpdating: isMutating,
    updateError: error,
  };
};

// ─────────────────────────────────────────────
// AUTH
// ─────────────────────────────────────────────

const changePasswordFn = async (url, { arg }) => {
  try {
    const response = await axiosInstance.post(url, arg);
    return response.data;
  } catch (err) {
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Failed to change password";
    throw new Error(message);
  }
};

export const useChangePassword = () => {
  const { trigger, isMutating, error } = useSWRMutation(
    endpoints.changePassword,
    changePasswordFn,
    { throwOnError: false }
  );
  return {
    changePassword: trigger,
    isChanging: isMutating,
    changeError: error,
  };
};

// ─────────────────────────────────────────────
// USERNAME
// ─────────────────────────────────────────────

const changeUsernameFn = async (url, { arg }) => {
  try {
    const response = await axiosInstance.post(url, { username: arg.username });
    return response.data;
  } catch (err) {
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Failed to change username";
    throw new Error(message);
  }
};

export const useChangeUsername = () => {
  const { trigger, isMutating, error } = useSWRMutation(
    endpoints.changeUsername,
    changeUsernameFn,
    { 
      throwOnError: false,
      onSuccess: () => mutate(endpoints.profile)
    }
  );
  return {
    changeUsername: trigger,
    isChanging: isMutating,
    changeError: error,
  };
};

// ─────────────────────────────────────────────
// AESTHETICS
// ─────────────────────────────────────────────

export const useGetActiveAestheticConfigurations = () => {
  const { data, error, isLoading } = useSWR(endpoints.aestheticsActive, fetcher);
  return {
    activeConfigurations: data?.data || [],
    isLoading,
    isError: !!error,
    error,
  };
};

export const useGetThemes = () => {
  const { data, error, isLoading } = useSWR(endpoints.themes, fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 60000,
  });

  const themes = Array.isArray(data?.data)
    ? data.data
    : Array.isArray(data)
      ? data
      : [];

  return {
    themes,
    isLoading,
    isError: !!error,
    error,
  };
};

export const useGetThemeById = (id) => {
  const { data, error, isLoading } = useSWR(
    id ? endpoints.themeById(id) : null,
    publicFetcher,
    { revalidateOnFocus: false, dedupingInterval: 60000 }
  );

  return {
    theme: data || null,
    isLoading,
    isError: !!error,
    error,
  };
};

// ─────────────────────────────────────────────
// WEBSITE (public landing page)
// ─────────────────────────────────────────────

export const useGetWebsiteHero = () => {
  const { data, error, isLoading } = useSWR(endpoints.websiteHero, fetcher, {
    revalidateOnFocus: true,
    dedupingInterval: 5000,
  });
  return {
    hero: data?.data || null,
    isLoading,
    isError: !!error,
    error,
  };
};

export const useGetWebsiteFeatures = () => {
  const { data, error, isLoading } = useSWR(endpoints.websiteFeatures, fetcher, {
    revalidateOnFocus: true,
    dedupingInterval: 5000,
  });
  return {
    features: data?.data || [],
    isLoading,
    isError: !!error,
    error,
  };
};

export const useGetWebsiteHowItWorks = () => {
  const { data, error, isLoading } = useSWR(endpoints.websiteHowItWorks, fetcher, {
    revalidateOnFocus: true,
    dedupingInterval: 5000,
  });
  return {
    steps: data?.data || [],
    isLoading,
    isError: !!error,
    error,
  };
};

export const useGetWebsitePricingPlans = () => {
  const { data, error, isLoading } = useSWR(endpoints.websitePricingPlans, fetcher, {
    revalidateOnFocus: true,
    dedupingInterval: 5000,
  });
  return {
    pricingPlans: data?.data || [],
    isLoading,
    isError: !!error,
    error,
  };
};

export const useGetWebsiteSiteSettings = (enabled = true) => {
  const { data, error, isLoading } = useSWR(
    enabled ? endpoints.websiteSiteSettings : null,
    fetcher,
    {
      revalidateOnFocus: true,
      dedupingInterval: 5000,
    }
  );
  return {
    siteSettings: data?.data || null,
    isLoading,
    isError: !!error,
    error,
  };
};

export const useGetWebsitePrivacyPolicy = () => {
  const { data, error, isLoading } = useSWR(endpoints.websitePrivacyPolicy, fetcher, {
    revalidateOnFocus: true,
    dedupingInterval: 5000,
  });
  return {
    privacyPolicy: Array.isArray(data?.data) ? data.data[0] || null : data?.data || null,
    isLoading,
    isError: !!error,
    error,
  };
};

export const useGetWebsiteTermsAndConditions = () => {
  const { data, error, isLoading } = useSWR(endpoints.websiteTermsAndConditions, fetcher, {
    revalidateOnFocus: true,
    dedupingInterval: 5000,
  });
  return {
    termsAndConditions: Array.isArray(data?.data) ? data.data[0] || null : data?.data || null,
    isLoading,
    isError: !!error,
    error,
  };
};

const stripHtml = (value) => {
  if (!value || typeof value !== "string") return "";
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
};

const formatDateLabel = (value) => {
  if (!value) return "Recent";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

const estimateReadTime = (value, fallbackText = "") => {
  if (typeof value === "string" && value.trim()) return value;
  if (typeof value === "number" && Number.isFinite(value)) return `${value} min read`;

  const words = fallbackText.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 220));
  return `${minutes} min read`;
};

const normalizeWebsiteBlog = (blog, index = 0) => {
  if (!blog || typeof blog !== "object") return null;

  const htmlDescription =
    typeof blog.description === "string"
      ? blog.description
      : typeof blog.content === "string"
        ? blog.content
        : "";

  const plainDescription = stripHtml(htmlDescription);

  return {
    id: blog.id || index + 1,
    slug: blog.slug || blog.blog_slug || blog.url_slug || null,
    title: blog.title || blog.name || `Blog Post ${index + 1}`,
    excerpt:
      plainDescription ||
      stripHtml(blog.excerpt || blog.summary || blog.short_description || "").slice(0, 180),
    category: blog.category || blog.type || "Insights",
    readTime: estimateReadTime(blog.read_time || blog.reading_time, plainDescription),
    publishedAt: formatDateLabel(blog.published_at || blog.created_at || blog.createdAt),
    author: blog.author || blog.author_name || blog.created_by || "GrowSnap Team",
    coverImage:
      blog.featured_image ||
      blog.cover_image ||
      blog.coverImage ||
      blog.feature_image ||
      blog.image ||
      blog.thumbnail ||
      null,
    htmlDescription,
    content: plainDescription
      ? [
          {
            heading: "Overview",
            body: plainDescription,
          },
        ]
      : [],
  };
};

export const useGetWebsiteBlogs = () => {
  const { data, error, isLoading, mutate } = useSWR(endpoints.websiteBlogs, publicFetcher, {
    revalidateOnFocus: true,
    dedupingInterval: 5000,
  });

  const rawBlogs = Array.isArray(data?.data) ? data.data : Array.isArray(data) ? data : [];
  const blogs = rawBlogs
    .map((blog, index) => normalizeWebsiteBlog(blog, index))
    .filter(Boolean)
    .filter((blog) => !!blog.slug);

  return {
    blogs,
    isLoading,
    isError: !!error,
    error,
    mutate,
  };
};

export const useGetWebsiteBlogBySlug = (slug) => {
  const { data, error, isLoading } = useSWR(
    slug ? endpoints.websiteBlogBySlug(slug) : null,
    publicFetcher,
    {
      revalidateOnFocus: true,
      dedupingInterval: 5000,
    }
  );

  const rawBlog = data?.data || data || null;
  const blog = normalizeWebsiteBlog(rawBlog, 0);

  return {
    blog,
    isLoading,
    isError: !!error,
    error,
  };
};

const sendContactMessageFn = async (url, { arg }) => {
  try {
    const response = await axiosInstance.post(url, arg);
    return response.data;
  } catch (err) {
    const message =
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      err?.message ||
      "Failed to send message";
    throw new Error(message);
  }
};

export const useSendContactMessage = () => {
  const { trigger, isMutating, error } = useSWRMutation(
    endpoints.websiteContact,
    sendContactMessageFn,
    { throwOnError: false }
  );
  return {
    sendMessage: trigger,
    isSending: isMutating,
    sendError: error,
  };
};
