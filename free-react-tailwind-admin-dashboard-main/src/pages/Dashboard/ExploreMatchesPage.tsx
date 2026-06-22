import { useEffect, useState, useRef, useCallback } from 'react';
import axios from 'axios';

interface MatchAttributes {
  content?: string;
  CONTENT?: string;
  title?: string;
  location?: string;
  date?: string;
  spots?: string | number;
  level?: string;
  price?: string | number;
  [key: string]: unknown;
}

interface MatchItem {
  id: number;
  content?: string;
  CONTENT?: string;
  title?: string;
  location?: string;
  date?: string;
  spots?: string;
  level?: string;
  price?: string;
  attributes?: MatchAttributes;
}

export default function ExploreMatchesPage() {
  const [matches, setMatches] = useState<MatchItem[]>([]);
  const onDataLogRef = useRef<(loadedMatches: MatchItem[]) => void>(() => {});

  onDataLogRef.current = (loadedMatches: MatchItem[]) => {
    console.log('onDataLog - matches loaded:', loadedMatches);
  };

  const onDataLog = useCallback((loadedMatches: MatchItem[]) => {
    onDataLogRef.current(loadedMatches);
  }, []);

  useEffect(() => {
    const fetchMatches = async () => {
      const url = `${import.meta.env.VITE_API_URL}/match-messages`;
      const token = import.meta.env.VITE_STRAPI_TOKEN;

      console.log('Before request - fetching matches from:', url);

      try {
        const response = await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const rawData = response.data?.data as unknown[] ?? [];
        const normalizedMatches = rawData.map((item) => {
          const rawItem = item as Record<string, unknown>;
          const attributes = rawItem.attributes as MatchAttributes | undefined;

          return {
            id: (rawItem.id as number) ?? 0,
            attributes: attributes ?? {},
            content: (rawItem.content as string) || attributes?.content || (rawItem.CONTENT as string) || 'Fără conținut',
            title: (rawItem.title as string) || attributes?.title || 'Fără titlu',
            location: (rawItem.location as string) || attributes?.location || 'Locație necunoscută',
            date: (rawItem.date as string) || attributes?.date || 'Data necunoscută',
            spots: String((rawItem.spots as string | number) || attributes?.spots || '0'),
            level: (rawItem.level as string) || attributes?.level || 'Nedefinit',
            price: String((rawItem.price as string | number) || attributes?.price || '0'),
          } as MatchItem;
        });

        console.log('Request successful - received matches:', normalizedMatches);
        setMatches(normalizedMatches);
        onDataLog(normalizedMatches);
      } catch (error) {
        console.log('Error fetching matches:', error);
      }
    };

    fetchMatches();
  }, [onDataLog]);

  return (
    <div className="p-8 bg-white min-h-screen">
      <h1 className="text-3xl font-black uppercase border-b-4 border-black inline-block mb-10">Anunțuri & Mesaje Meciuri</h1>
      <div className="space-y-6">
        {matches.map((m) => {
          console.log('[Debug Element] Atributele primite pentru mesaj sunt:', m.attributes);
          return (
            <div key={m.id} className="bg-white border-2 border-black p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
              <div className="border-2 border-black p-8 bg-white">
                <p className="text-2xl font-black uppercase leading-tight text-black">
                  {m.content || m.CONTENT || m.attributes?.content || 'Mesaj gol în bază'}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      {matches.length === 0 && (
        <p className="text-sm font-bold text-gray-500">Nu există anunțuri postate</p>
      )}
    </div>
  );
}