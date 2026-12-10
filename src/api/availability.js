"use client";

import useSWR from "swr";
import useSWRMutation from "swr/mutation";
import { fetcher, axiosInstance } from "./axios";
import { endpoints } from "./endpoints";

const EMPTY_ARRAY = [];

const getClientAccessToken = () => {
  if (typeof window === "undefined") return null;
  const lsToken = localStorage.getItem("access_token");
  if (lsToken) return lsToken;

  const cookieMatch = document.cookie
    .split("; ")
    .find((row) => row.startsWith("access_token="));

  return cookieMatch ? decodeURIComponent(cookieMatch.split("=")[1]) : null;
};

const bookingsFetcher = async (url) => {
  const envToken = process.env.NEXT_PUBLIC_BOOKINGS_API_TOKEN;
  const token = envToken || getClientAccessToken();
  const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
  const response = await axiosInstance.get(url, { headers });
  return response.data;
};

// ─────────────────────────────────────────────
// GET AVAILABILITY
// ─────────────────────────────────────────────

export const useGetAvailability = () => {
  const { data, error, isLoading, mutate } = useSWR(
    endpoints.availability,
    fetcher,
    { revalidateOnFocus: false }
  );
  return {
    availabilities: data?.data || EMPTY_ARRAY,
    error,
    isLoading,
    mutate,
  };
};

export const useGetAvailabilityByUserId = (userId) => {
  const { data, error, isLoading, mutate } = useSWR(
    userId ? endpoints.availabilityByUserId(userId) : null,
    fetcher,
    { revalidateOnFocus: false }
  );
  return {
    availabilities: data?.data || EMPTY_ARRAY,
    error,
    isLoading,
    mutate,
  };
};

// ─────────────────────────────────────────────
// GET BOOKINGS
// ─────────────────────────────────────────────

export const useGetBookings = () => {
  const { data, error, isLoading, mutate } = useSWR(
    endpoints.bookings,
    bookingsFetcher,
    { revalidateOnFocus: false }
  );

  return {
    bookings:
      data?.data?.bookings ||
      data?.data ||
      data?.bookings ||
      data ||
      EMPTY_ARRAY,
    error,
    isLoading,
    mutate,
  };
};

// ─────────────────────────────────────────────
// CREATE AVAILABILITY
// ─────────────────────────────────────────────

const createAvailabilityRequest = async (url, { arg: data }) => {
  try {
    const allowedKeys = ["date", "google_meet_link", "start_time", "end_time", "status"];

    const payload = Object.fromEntries(
      allowedKeys
        .map((key) => {
          if (!Object.prototype.hasOwnProperty.call(data, key)) return [key, undefined];
          return [key, data[key]];
        })
        .filter(([, value]) => value !== undefined)
    );

    const response = await axiosInstance.post(url, payload);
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
      "Failed to create availability";
    throw new Error(message);
  }
};

export const useCreateAvailability = () => {
  const { trigger, isMutating, error, reset } = useSWRMutation(
    endpoints.availability,
    createAvailabilityRequest
  );
  return { createAvailability: trigger, isCreating: isMutating, error, reset };
};

// ─────────────────────────────────────────────
// UPDATE AVAILABILITY
// ─────────────────────────────────────────────

export const useUpdateAvailability = () => {
  const updateAvailabilityRequest = async (url, { arg: { id, data } }) => {
    try {
      const allowedKeys = ["date", "google_meet_link", "start_time", "end_time", "status"];

      const payload = Object.fromEntries(
        allowedKeys
          .map((key) => {
            if (!Object.prototype.hasOwnProperty.call(data, key)) return [key, undefined];
            return [key, data[key]];
          })
          .filter(([, value]) => value !== undefined)
      );

      const response = await axiosInstance.put(endpoints.availabilityById(id), payload);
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
        "Failed to update availability";
      throw new Error(message);
    }
  };

  const { trigger, isMutating, error, reset } = useSWRMutation(
    endpoints.availability,
    updateAvailabilityRequest
  );
  return { updateAvailability: trigger, isUpdating: isMutating, error, reset };
};

// ─────────────────────────────────────────────
// DELETE AVAILABILITY
// ─────────────────────────────────────────────

export const useDeleteAvailability = () => {
  const deleteAvailabilityRequest = async (url, { arg: id }) => {
    try {
      const response = await axiosInstance.delete(endpoints.availabilityById(id));
      return response.data;
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Failed to delete availability";
      throw new Error(message);
    }
  };

  const { trigger, isMutating, error, reset } = useSWRMutation(
    endpoints.availability,
    deleteAvailabilityRequest
  );
  return { deleteAvailability: trigger, isDeleting: isMutating, error, reset };
};

// ─────────────────────────────────────────────
// CREATE BOOKING
// ─────────────────────────────────────────────

const createBookingRequest = async (url, { arg: { id, data } }) => {
  try {
    const payload = {
      availability_id: data.availability_id,
      client_name: data.client_name,
      client_email: data.client_email,
    };

    const response = await axiosInstance.post(endpoints.booking(id), payload);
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
      "Failed to create booking";
    throw new Error(message);
  }
};

export const useCreateBooking = () => {
  const { trigger, isMutating, error, reset } = useSWRMutation(
    endpoints.availability,
    createBookingRequest
  );
  return { createBooking: trigger, isBooking: isMutating, error, reset };
};

// ─────────────────────────────────────────────
// UPDATE BOOKING STATUS
// ─────────────────────────────────────────────

const updateBookingStatusRequest = async (url, { arg: { id, status } }) => {
  try {
    const payload = { status };
    const response = await axiosInstance.patch(endpoints.bookingStatus(id), payload);
    return response.data;
  } catch (error) {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      "Failed to update booking status";
    throw new Error(message);
  }
};

export const useUpdateBookingStatus = () => {
  const { trigger, isMutating, error, reset } = useSWRMutation(
    endpoints.bookings,
    updateBookingStatusRequest
  );
  return { updateBookingStatus: trigger, isUpdating: isMutating, error, reset };
};
