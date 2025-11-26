import { useCallback, useMemo, useState } from 'react';

import { events as staticEvents, type EventItem } from '@/data/events';

export type EventFilter = 'All' | EventItem['category'];

export function useEventCatalogue(initialFilter: EventFilter = 'All') {
  const [filter, setFilter] = useState<EventFilter>(initialFilter);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const toggleFavorite = useCallback((eventId: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(eventId)) {
        next.delete(eventId);
      } else {
        next.add(eventId);
      }
      return next;
    });
  }, []);

  const filteredEvents = useMemo(() => {
    const base = staticEvents.map((event) => ({
      ...event,
      isFavorite: favorites.has(event.id),
    }));

    if (filter === 'All') {
      return base;
    }

    return base.filter((event) => event.category === filter);
  }, [filter, favorites]);

  const summary = useMemo(() => {
    const total = filteredEvents.length;
    const trending = staticEvents.filter((event) => event.category === 'Trending').length;
    return {
      total,
      trending,
      favorites: favorites.size,
    };
  }, [filteredEvents, favorites]);

  return {
    filter,
    setFilter,
    filteredEvents,
    summary,
    favorites: Array.from(favorites),
    toggleFavorite,
  };
}

