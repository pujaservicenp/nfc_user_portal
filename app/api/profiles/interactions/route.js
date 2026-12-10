import { API_BASE } from "@/src/config/api";

export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  try {
    const { profileId, interactionType } = payload || {};

    if (!profileId || !interactionType) {
      return Response.json(
        { error: "Missing profileId or interactionType" },
        { status: 400 }
      );
    }

    const headerToken = request.headers.get("authorization")?.replace("Bearer ", "").trim();
    const cookieToken = request.cookies?.get("access_token")?.value?.trim();
    const token = headerToken || cookieToken;

    const apiUrl = `${API_BASE}/profiles/${profileId}/interactions/${interactionType}`;

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        ...(token ? { "Authorization": `Bearer ${token}` } : {}),
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(5000),
      cache: "no-store",
    });

    if (!response.ok) {
      const error = await response.text();
      console.error(`Interaction tracking failed: ${error}`);
      return Response.json(
        { error: error || "Failed to track interaction" },
        { status: response.status }
      );
    }

    return new Response(null, { status: 204 });
  } catch (error) {
    console.error("Interaction API error:", error);
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
