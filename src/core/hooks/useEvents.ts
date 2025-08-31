import { useEffect, useState } from "react";
import { searchEvents, EventItem, getEventById } from "../api/ticketmaster";

export function useEvents(keyword: string, city: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [events, setEvents] = useState<EventItem[]>([]);

  async function run() {
    setLoading(true);
    setError(null);
    try {
      const evs = await searchEvents(keyword, city);
      setEvents(evs);
    } catch (e: any) {
      setError(e?.message ?? "Unknown error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    run();
   
  }, []);

  return { events, loading, error, refetch: run };
}

export function useEventDetails(id?: string) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [event, setEvent] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    (async () => {
      setLoading(true);
      setError(null);
      try {
        const e = await getEventById(id);
        setEvent(e);
      } catch (er: any) {
        setError(er?.message ?? "Unknown error");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  return { event, loading, error };
}
