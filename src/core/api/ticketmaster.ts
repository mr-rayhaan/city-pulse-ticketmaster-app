const BASE_URL = "https://app.ticketmaster.com/discovery/v2";

const API_KEY =
  process.env.EXPO_PUBLIC_TM_API_KEY || "";

export type EventItem = {
  id: string;
  name: string;
  images?: { url: string; width: number; height: number }[];
  dates?: { start?: { localDate?: string; localTime?: string } };
  _embedded?: {
    venues?: {
      name?: string;
      city?: { name?: string };
      country?: { name?: string };
      location?: { latitude?: string; longitude?: string };
    }[];
  };
};

export async function searchEvents(
  keyword: string,
  city: string
): Promise<EventItem[]> {
  const params = new URLSearchParams({
    apikey: API_KEY,
    size: "50",
    sort: "date,asc",
  });
  if (keyword) params.append("keyword", keyword);
  if (city) params.append("city", city);

  const url = `${BASE_URL}/events.json?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`API error ${res.status}`);
  const data = await res.json();
  return data?._embedded?.events ?? [];
}

export async function getEventById(id: string): Promise<EventItem | null> {
  const params = new URLSearchParams({ apikey: API_KEY });
  const url = `${BASE_URL}/events/${id}.json?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) return null;
  return await res.json();
}
