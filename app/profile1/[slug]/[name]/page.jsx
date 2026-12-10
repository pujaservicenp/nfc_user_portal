import { redirect } from "next/navigation";

export default function LegacyProfileRoute({ params, searchParams }) {
  const username = params?.name || params?.slug;

  if (!username) {
    redirect("/");
  }

  const query = new URLSearchParams(searchParams || {}).toString();
  const target = `/${encodeURIComponent(username)}${query ? `?${query}` : ""}`;

  redirect(target);
}
