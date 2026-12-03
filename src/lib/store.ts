import { useEffect, useState } from "react";
import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";
import type { PlanId } from "@/lib/content";

export type Trip = {
  id: string;
  title: string;
  destinationId: string;
  start: string;
  time: string;
  days: number;
  notes: string;
  demo?: boolean;
};

export type Review = {
  id: string;
  destinationId: string;
  author: string;
  rating: number;
  text: string;
  textEn?: string;
  createdAt: string;
  demo?: boolean;
};

export type Account = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  termsAt: string;
};

export type CartItem = { productId: string; qty: number };
export type Order = { id: string; at: string; items: CartItem[] };
export type CartBag = { cart: CartItem[]; orders: Order[] };

const GUEST_BAG = "guest";

function bagKey(email: string | null) {
  return email ?? GUEST_BAG;
}

function cleanItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as { productId?: unknown; qty?: unknown };
    const productId = typeof row.productId === "string" ? row.productId : "";
    const qty = typeof row.qty === "number" ? Math.floor(row.qty) : 0;
    return productId && qty > 0 ? [{ productId, qty }] : [];
  });
}

function cleanOrders(value: unknown): Order[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as { id?: unknown; at?: unknown; items?: unknown };
    if (typeof row.id !== "string" || typeof row.at !== "string") return [];
    return [{ id: row.id, at: row.at, items: cleanItems(row.items) }];
  });
}

function mergeCart(base: CartItem[], extra: CartItem[]) {
  const map = new Map(base.map((item) => [item.productId, item.qty]));
  for (const item of extra) map.set(item.productId, (map.get(item.productId) ?? 0) + item.qty);
  return [...map.entries()].map(([productId, qty]) => ({ productId, qty }));
}

const memoryStore = new Map<string, string>();

const browserStorage: StateStorage = {
  getItem: (name) => {
    if (typeof window === "undefined") return memoryStore.get(name) ?? null;
    try {
      return window.localStorage.getItem(name);
    } catch {
      return memoryStore.get(name) ?? null;
    }
  },
  setItem: (name, value) => {
    memoryStore.set(name, value);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(name, value);
    } catch {
      /* The cart still lives in memory if the browser blocks storage. */
    }
  },
  removeItem: (name) => {
    memoryStore.delete(name);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(name);
    } catch {
      /* Ignore private-mode storage failures. */
    }
  },
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  at: string;
};

export type ContactNote = {
  id: string;
  name: string;
  email: string;
  message: string;
  at: string;
};

export const seedTrips: Trip[] = [
  {
    id: "seed-paris",
    title: "Europa · París",
    destinationId: "paris",
    start: "2027-06-10",
    time: "16:30",
    days: 4,
    notes: "Subir a la Torre Eiffel al atardecer.",
    demo: true,
  },
  {
    id: "seed-roma",
    title: "Europa · Roma",
    destinationId: "roma",
    start: "2027-06-14",
    time: "09:00",
    days: 3,
    notes: "Visitar el Coliseo temprano.",
    demo: true,
  },
  {
    id: "seed-cancun",
    title: "Viaje a Cancún",
    destinationId: "cancun",
    start: "2026-12-12",
    time: "11:00",
    days: 5,
    notes: "Dejar un día libre para Isla Mujeres.",
    demo: true,
  },
];

export const seedReviews: Review[] = [
  {
    id: "seed-r1",
    destinationId: "paris",
    author: "María G. · Guadalajara",
    rating: 5,
    text: "Mi asesora me ayudó a ordenar un viaje por Europa que parecía imposible. Todo quedó en una sola agenda.",
    textEn: "My advisor helped me organize a trip through Europe that seemed impossible. Everything ended up in a single agenda.",
    createdAt: "2026-10-02T15:00:00.000Z",
    demo: true,
  },
  {
    id: "seed-r2",
    destinationId: "machu-picchu",
    author: "Jorge R. · Tijuana",
    rating: 5,
    text: "Ver los destinos en el planeta con su información me ayudó a decidir adónde ir primero.",
    textEn: "Seeing the destinations on the planet with their info helped me decide where to go first.",
    createdAt: "2026-10-18T18:30:00.000Z",
    demo: true,
  },
  {
    id: "seed-r3",
    destinationId: "santorini",
    author: "Lucía P. · Monterrey",
    rating: 4,
    text: "Muy fácil de usar. Guardé mis lugares favoritos y el calendario me dejó ver la semana completa.",
    textEn: "Very easy to use. I saved my favorite places and the calendar let me see the whole week.",
    createdAt: "2026-11-03T12:10:00.000Z",
    demo: true,
  },
];

type State = {
  trips: Trip[];
  reviews: Review[];
  cart: CartItem[];
  orders: Order[];
  bags: Record<string, CartBag>;
  plan: PlanId;
  profileName: string;
  threads: Record<string, ChatMessage[]>;
  contacts: ContactNote[];
  lastOrderAt: string | null;
  favorites: string[];
  chatOpen: boolean;
  activeAdvisorId: string | null;
  toast: string | null;
  mapFocus: string | null;
  planDraft: string | null;
  users: Account[];
  sessionEmail: string | null;
  setProfileName: (name: string) => void;
  setPlan: (plan: PlanId) => void;
  addTrip: (trip: Trip) => boolean;
  updateTrip: (trip: Trip) => void;
  removeTrip: (id: string) => void;
  addReview: (review: Review) => void;
  removeReview: (id: string) => void;
  addToCart: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  saveOrder: () => Order | null;
  openChat: (advisorId: string) => void;
  closeChat: () => void;
  pushMessage: (advisorId: string, message: ChatMessage) => void;
  addContact: (note: ContactNote) => void;
  notify: (toast: string) => void;
  clearToast: () => void;
  toggleFavorite: (id: string) => void;
  setMapFocus: (id: string | null) => void;
  setPlanDraft: (id: string | null) => void;
  registerAccount: (input: { name: string; email: string; passwordHash: string }) => boolean;
  loginAccount: (email: string, passwordHash: string) => boolean;
  logoutAccount: () => void;
};

export const useStore = create<State>()(
  persist(
    (set, get) => ({
      trips: seedTrips,
      reviews: seedReviews,
      cart: [],
      orders: [],
      bags: {},
      plan: "free",
      profileName: "",
      threads: {},
      contacts: [],
      lastOrderAt: null,
      favorites: [],
      chatOpen: false,
      activeAdvisorId: null,
      toast: null,
      mapFocus: null,
      planDraft: null,
      users: [],
      sessionEmail: null,
      setProfileName: (profileName) => set({ profileName }),
      setPlan: (plan) => set({ plan }),
      addTrip: (trip) => {
        const { trips, plan } = get();
        if (plan === "free" && trips.length >= 3) return false;
        set({ trips: [trip, ...trips] });
        return true;
      },
      updateTrip: (trip) => set({ trips: get().trips.map((t) => (t.id === trip.id ? trip : t)) }),
      removeTrip: (id) => set({ trips: get().trips.filter((t) => t.id !== id) }),
      addReview: (review) => set({ reviews: [review, ...get().reviews] }),
      removeReview: (id) => set({ reviews: get().reviews.filter((r) => r.id !== id) }),
      addToCart: (productId) => {
        const cart = get().cart;
        const found = cart.find((c) => c.productId === productId);
        const next = found
          ? cart.map((c) => (c.productId === productId ? { ...c, qty: c.qty + 1 } : c))
          : [...cart, { productId, qty: 1 }];
        const key = bagKey(get().sessionEmail);
        set({ cart: next, bags: { ...get().bags, [key]: { cart: next, orders: get().orders } } });
      },
      setQty: (productId, qty) => {
        const next = qty < 1 ? get().cart.filter((c) => c.productId !== productId) : get().cart.map((c) => (c.productId === productId ? { ...c, qty } : c));
        const key = bagKey(get().sessionEmail);
        set({ cart: next, bags: { ...get().bags, [key]: { cart: next, orders: get().orders } } });
      },
      removeFromCart: (productId) => {
        const next = get().cart.filter((c) => c.productId !== productId);
        const key = bagKey(get().sessionEmail);
        set({ cart: next, bags: { ...get().bags, [key]: { cart: next, orders: get().orders } } });
      },
      clearCart: () => {
        const key = bagKey(get().sessionEmail);
        set({ cart: [], bags: { ...get().bags, [key]: { cart: [], orders: get().orders } } });
      },
      saveOrder: () => {
        const items = get().cart;
        if (!items.length) return null;
        const order: Order = { id: crypto.randomUUID(), at: new Date().toISOString(), items };
        const orders = [order, ...get().orders];
        const key = bagKey(get().sessionEmail);
        set({
          orders,
          lastOrderAt: order.at,
          cart: [],
          bags: { ...get().bags, [key]: { cart: [], orders } },
        });
        return order;
      },
      openChat: (advisorId) => set({ chatOpen: true, activeAdvisorId: advisorId }),
      closeChat: () => set({ chatOpen: false }),
      pushMessage: (advisorId, message) => {
        const prev = get().threads[advisorId] ?? [];
        set({ threads: { ...get().threads, [advisorId]: [...prev, message] } });
      },
      addContact: (note) => set({ contacts: [note, ...get().contacts] }),
      notify: (toast) => set({ toast }),
      clearToast: () => set({ toast: null }),
      toggleFavorite: (id) => {
        const favorites = get().favorites;
        set({
          favorites: favorites.includes(id) ? favorites.filter((item) => item !== id) : [id, ...favorites],
        });
      },
      setMapFocus: (mapFocus) => set({ mapFocus }),
      setPlanDraft: (planDraft) => set({ planDraft }),
      registerAccount: ({ name, email, passwordHash }) => {
        const emailKey = email.trim().toLowerCase();
        if (!emailKey || get().users.some((user) => user.email === emailKey)) return false;
        const account: Account = {
          id: crypto.randomUUID(),
          name: name.trim(),
          email: emailKey,
          passwordHash,
          termsAt: new Date().toISOString(),
        };
        const key = bagKey(get().sessionEmail);
        const bags = { ...get().bags, [key]: { cart: get().cart, orders: get().orders }, [emailKey]: { cart: get().cart, orders: get().orders } };
        if (key === GUEST_BAG) bags[GUEST_BAG] = { cart: [], orders: [] };
        set({ users: [...get().users, account], sessionEmail: emailKey, profileName: account.name, bags, cart: get().cart, orders: get().orders });
        return true;
      },
      loginAccount: (email, passwordHash) => {
        const emailKey = email.trim().toLowerCase();
        const account = get().users.find((user) => user.email === emailKey && user.passwordHash === passwordHash);
        if (!account) return false;
        const key = bagKey(get().sessionEmail);
        const saved = get().bags[emailKey] ?? { cart: [], orders: [] };
        const cart = key === GUEST_BAG ? mergeCart(cleanItems(saved.cart), get().cart) : cleanItems(saved.cart);
        const orders = cleanOrders(saved.orders);
        const bags = {
          ...get().bags,
          [key]: { cart: get().cart, orders: get().orders },
          [emailKey]: { cart, orders },
        };
        if (key === GUEST_BAG) bags[GUEST_BAG] = { cart: [], orders: [] };
        set({ sessionEmail: emailKey, profileName: account.name, cart, orders, bags });
        return true;
      },
      logoutAccount: () => {
        const email = get().sessionEmail;
        if (!email) return;
        const guest = get().bags[GUEST_BAG] ?? { cart: [], orders: [] };
        set({
          sessionEmail: null,
          bags: { ...get().bags, [email]: { cart: get().cart, orders: get().orders } },
          cart: cleanItems(guest.cart),
          orders: cleanOrders(guest.orders),
        });
      },
    }),
    {
      name: "gw-state",
      version: 1,
      storage: createJSONStorage(() => browserStorage),
      partialize: (s) => ({
        trips: s.trips,
        reviews: s.reviews,
        cart: s.cart,
        orders: s.orders,
        bags: s.bags,
        plan: s.plan,
        profileName: s.profileName,
        threads: s.threads,
        contacts: s.contacts,
        lastOrderAt: s.lastOrderAt,
        favorites: s.favorites,
        users: s.users,
        sessionEmail: s.sessionEmail,
      }),
      migrate: (persisted) => {
        const saved = (persisted ?? {}) as {
          cart?: unknown;
          orders?: unknown;
          bags?: Record<string, { cart?: unknown; orders?: unknown }>;
          sessionEmail?: string | null;
        };
        const cart = cleanItems(saved.cart);
        const orders = cleanOrders(saved.orders);
        const bags: Record<string, CartBag> = {};
        if (saved.bags && typeof saved.bags === "object") {
          for (const [key, bag] of Object.entries(saved.bags)) {
            bags[key] = { cart: cleanItems(bag?.cart), orders: cleanOrders(bag?.orders) };
          }
        }
        const owner = saved.sessionEmail || GUEST_BAG;
        if (!bags[owner]) bags[owner] = { cart, orders };
        return { ...saved, cart: bags[owner].cart, orders: bags[owner].orders, bags };
      },
    },
  ),
);

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const finish = () => setHydrated(true);
    if (useStore.persist.hasHydrated()) finish();
    return useStore.persist.onFinishHydration(finish);
  }, []);
  return hydrated;
}
