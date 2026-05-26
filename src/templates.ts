import { AdTemplate } from './types';

export const AD_TEMPLATES: AdTemplate[] = [
  {
    id: 'biz',
    title: 'Business Launch',
    subtitle: 'Draft pitches & strategies instantly',
    description: 'Ask Copilot to research and write executive briefs, emails, and pitch documents entirely over chat.',
    emoji: '💼',
    userPrompt: 'Draft an executive brief for "EcoPack Solutions", a startup manufacturing biodegradable packaging made from seaweed. Include target market and key value propositions.',
    copilotReply: 'Done! 🌿 I have researched biodegradable alternatives and compiled a comprehensive executive brief for *EcoPack Solutions*. Under the hood, I saved this draft to your Workspace Documents folder. \n\nClick the *📝 Open Pitch Deck* button below to inspect the draft directly on your connected tablet or laptop!',
    actions: ['📝 Open Pitch Deck', '💼 View Market Stats', '✉️ Draft Cold Email'],
    visualPanel: {
      type: 'document',
      title: 'Executive Brief - EcoPack',
      data: {
        title: 'EcoPack Solutions: Pitch Deck & Executive Brief',
        category: 'Business Strategy',
        content: `# Executive Brief: EcoPack Solutions™
### Seaweed-Based Biodegradable Packaging

## 1. Executive Summary
EcoPack Solutions is a next-generation material science startup that manufactures 100% home-compostable packaging using sustainably farmed marine kelp and seaweed. Our proprietary bio-polymer mimics the flexibility and tensile strength of low-density polyethylene (LDPE) but dissolves harmlessly in soil or water in less than 45 days.

## 2. Value Propositions
*   **True Zero-Waste:** Completely home-compostable without industrial heating. Marine-safe, edible, and nutrient-rich when breaking down.
*   **Carbon Negativity:** Seaweed grows up to 30x faster than land plants and sequesters nitrogen and carbon during cultivation, requiring zero arable land, fresh water, or fertilizers.
*   **Regulatory Compliance:** Out-of-the-box suitability for countries with active single-use plastic bans (EU, California, Canada).

## 3. Targeted Market Verticals
1.  **Direct-to-Consumer (D2C) E-commerce:** Custom poly-mailers, protective bubble wraps, and adhesive tapes.
2.  **Dry Food Subscriptions:** High-barrier inner liners for coffee bags, cereal boxes, and spices.
3.  **Fresh Farm Produce:** Ultra-thin breathable shrink wraps for premium organic groceries.

## 4. Key Financial Milestone Plans
*   **Phase 1 (Mo 1-6):** Secure $450k seed funding. Optimize modular ocean cultivation partnership contracts in Maine.
*   **Phase 2 (Mo 7-12):** Roll out pilot batches with 15 selected premium cosmetic brands. Integrate industrial extruder nozzles.
`
      }
    }
  },
  {
    id: 'fitness',
    title: 'Fitness Planner',
    subtitle: 'Sync training into your calendar',
    description: 'Structure complex workout routines and calendars over WhatsApp and let the Copilot schedule it natively.',
    emoji: '🏋️‍♂️',
    userPrompt: 'Design a high-intensity 4-day hybrid strength and conditioning schedule for next week. Group it logically by muscle groups.',
    copilotReply: 'Calendar synced! 🏋️‍♂️ I designed your *4-Day Hybrid Split* featuring dynamic strength progressions paired with zone-2 cardio offsets. \n\nI have successfully injected all 4 blocks into your standard Google Calendar. Tap *🗓️ View Calendar Panel* below to examine the timing, set breakdowns, and targeted heart-rates!',
    actions: ['🗓️ View Calendar Panel', '🥦 Get Meal Plan', '📊 Export PDF'],
    visualPanel: {
      type: 'calendar',
      title: 'Hybrid Athlete Training Split',
      data: {
        events: [
          {
            day: 'Monday',
            time: '07:30 AM - 08:45 AM',
            title: 'Push Progression + Zone 2 Cardio',
            desc: 'Focus: Barbell Bench Press (5x5 rpe 8), Incline Dumbbell flyes (3x10), Overhead Press (4x8). Finish with 20 min incline treadmill walk (HR 130).',
            iconType: 'push'
          },
          {
            day: 'Tuesday',
            time: '08:00 AM - 09:15 AM',
            title: 'Pull Mastery + HIIT Finisher',
            desc: 'Focus: Weighted Pull-ups (4x6), Barbell Rows (4x8), Face-pulls (3x15). Finisher: 10 mins Row Machine Sprint intervals (30s on, 30s off).',
            iconType: 'pull'
          },
          {
            day: 'Thursday',
            time: '07:30 AM - 09:00 AM',
            title: 'Lower Body Absolute Strength',
            desc: 'Focus: Barbell Back Squats (4x6 rpe 8.5), Romanian Deadlifts (4x10), Bulgarian Split Squats (3x12 per leg). Calves workout (4x20).',
            iconType: 'legs'
          },
          {
            day: 'Friday',
            time: '08:30 AM - 09:30 AM',
            title: 'Conditioning Engine & Core Focus',
            desc: 'Kettlebell Swings (100 reps total), 1500m row test, plank hold variants (4x75s), hanging leg raises (4x12). Focus on steady pace.',
            iconType: 'cardio'
          }
        ]
      }
    }
  },
  {
    id: 'code',
    title: 'Developer Assistant',
    subtitle: 'Create, test, & preview scripts',
    description: 'Write utilities and functions on the go. The Copilot compiles code directly in your server workspace.',
    emoji: '💻',
    userPrompt: 'Write a TypeScript custom hook named useLocalStorage that handles persistent state, JSON parsing, error safety, and window event checking.',
    copilotReply: 'Code compiled successfully! 💻 I\'ve written an production-grade, type-safe *useLocalStorage* custom hook in TypeScript. It handles server-side rendering boundaries gracefully and includes window storage sync listeners.\n\nTap *💻 View Compiled Code* to inspect the implementation in our workspace editor with interactive syntax highlights!',
    actions: ['💻 View Compiled Code', '🧪 Run Mock Tests', '💾 Deploy Hook'],
    visualPanel: {
      type: 'code',
      title: 'Hooks Folder / useLocalStorage.ts',
      data: {
        language: 'typescript',
        filename: 'useLocalStorage.ts',
        explanation: 'A fully robust React 18/19 Custom hook that syncs State to local storage. It handles parsing and stringification gracefully, supports lazy initializers (functions), is SSR-safe, and listens to storage updates from other tabs to keep state synchronized across pages.',
        code: `import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T | (() => T)): [T, (value: T | ((val: T) => T)) => void] {
  // Read value from local storage safely inside state initializer
  const readValue = useCallback((): T => {
    if (typeof window === 'undefined') {
      return typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue;
    }

    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : (typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue);
    } catch (error) {
      console.warn(\`Error reading localStorage key "\${key}":\`, error);
      return typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue;
    }
  }, [key, initialValue]);

  const [storedValue, setStoredValue] = useState<T>(readValue);

  // Return a memorized setter function that updates localStorage
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      // Support functional API updates
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);

      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
        // Force cross-tab updates matching standard STORAGE API events
        window.dispatchEvent(new Event('local-storage-sync'));
      }
    } catch (error) {
      console.warn(\`Error setting localStorage key "\${key}":\`, error);
    }
  }, [key, storedValue]);

  // Synchronize tabs or window changes
  useEffect(() => {
    const handleSync = () => {
      setStoredValue(readValue());
    };

    window.addEventListener('storage', handleSync);
    window.addEventListener('local-storage-sync', handleSync);
    return () => {
      window.removeEventListener('storage', handleSync);
      window.removeEventListener('local-storage-sync', handleSync);
    };
  }, [readValue]);

  return [storedValue, setValue];
}`
      }
    }
  },
  {
    id: 'travel',
    title: 'Food Guide Kyoto',
    subtitle: 'Plan curated culinary trips',
    description: 'Transform quick voice or text commands into full interactive travel guides with food stops & timeline coordinates.',
    emoji: '🍜',
    userPrompt: 'Map out a 3-day deep food tour itinerary in Kyoto, Japan, targeting hidden ramen, high-end matcha ceremonies, and fresh Gion tofu.',
    copilotReply: 'Kyoto food tour ready! 🍵 I drafted a *3-day curated culinary route* highlighting historic Gion tofu, classic back-alley ramen in Shijo, and premium tea ceremonies in Uji / Arashiyama.\n\nAll stops have been mapped to your mobile navigation interface. Tap *✈️ View Kyoto Itinerary* below to open the rich timeline!',
    actions: ['✈️ View Kyoto Itinerary', '🗺️ Show Food Map', '🏪 Save Venues'],
    visualPanel: {
      type: 'travel',
      title: 'Kyoto Culinary Chronicle (3 Days)',
      data: {
        destination: 'Kyoto, Japan',
        totalDays: 3,
        stops: [
          {
            day: 1,
            loc: 'Gion Toyouke-chaya Tofu',
            activity: 'Indulge in historically prepared silk tofu bowls. Try the signature tofu pudding and chilled sesame tofu.',
            hotel: 'Kyoto Royal Park Hotel',
            coordinateIndex: 0
          },
          {
            day: 1,
            loc: 'Shijo Nishiki Market Alleyways',
            activity: 'Evening food crawl: Fresh grilled baby octopus, takoyaki stalls, soybean donuts, and sake sampling in narrow corridors.',
            hotel: 'Kyoto Royal Park Hotel',
            coordinateIndex: 1
          },
          {
            day: 2,
            loc: 'Maiko Matcha Ceremony (Higashiyama)',
            activity: 'Attend an authentic match tea-whisking ceremony led by a master artisan. Taste curated wagashi sweet pairings.',
            hotel: 'Kyoto Royal Park Hotel',
            coordinateIndex: 2
          },
          {
            day: 2,
            loc: 'Gion Ramen "Mutekiya" Hidden Gem',
            activity: 'Rich, multi-boiled tonkotsu-shoyu broth paired with premium thick-cut roasted chashu inside a secret basement venue.',
            hotel: 'Kyoto Royal Park Hotel',
            coordinateIndex: 3
          },
          {
            day: 3,
            loc: 'Arashiyama Bamboo Forest Shojin Ryori',
            activity: 'Enjoy Tenryu-ji temple dining. Buddhist vegan multi-course meal focusing on mountain vegetables and pickled bamboo.',
            hotel: 'Kyoto Royal Park Hotel',
            coordinateIndex: 4
          }
        ]
      }
    }
  }
];
