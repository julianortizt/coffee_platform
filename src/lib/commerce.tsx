"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { BagTone } from "@/data/types";

export type SubscriptionFrequency = "none" | "monthly" | "biweekly";

export type CartItem = {
  key: string;
  slug: string;
  name: string;
  tone: BagTone;
  weight: string;
  grams: number;
  grind: string;
  unitPriceCOP: number;
  qty: number;
  subscription: SubscriptionFrequency;
};

export type OrderCustomer = {
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  notes?: string;
};

export type Order = {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotalCOP: number;
  shippingCOP: number;
  totalCOP: number;
  status: "Confirmado" | "En preparación" | "En camino" | "Entregado";
  customer: OrderCustomer;
  payment: string;
  shippingMethod: string;
};

export type Account = {
  name: string;
  email: string;
  phone?: string;
  type: "b2c" | "b2b";
  company?: string;
};

export type QuoteRequest = {
  id: string;
  createdAt: string;
  company: string;
  contact: string;
  email: string;
  country: string;
  product: string;
  volume: string;
  incoterm: string;
  port: string;
  status: "Recibida";
};

type CommerceContextValue = {
  hydrated: boolean;
  cart: CartItem[];
  cartCount: number;
  subtotalCOP: number;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addItem: (item: Omit<CartItem, "key">, options?: { silent?: boolean }) => void;
  removeItem: (key: string) => void;
  updateQty: (key: string, qty: number) => void;
  updateSubscription: (key: string, frequency: SubscriptionFrequency) => void;
  clearCart: () => void;
  account: Account | null;
  login: (account: Account) => void;
  logout: () => void;
  orders: Order[];
  placeOrder: (input: {
    customer: OrderCustomer;
    payment: string;
    shippingMethod: string;
    shippingCOP: number;
  }) => Order;
  quotes: QuoteRequest[];
  addQuote: (quote: Omit<QuoteRequest, "id" | "createdAt" | "status">) => QuoteRequest;
};

const CommerceContext = createContext<CommerceContextValue | null>(null);

const CART_KEY = "444-cart-v1";
const ORDER_KEY = "444-orders-v1";
const ACCOUNT_KEY = "444-account-v1";
const QUOTE_KEY = "444-quotes-v1";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function CommerceProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [account, setAccount] = useState<Account | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);

  useEffect(() => {
    setCart(read<CartItem[]>(CART_KEY, []));
    setOrders(read<Order[]>(ORDER_KEY, []));
    setAccount(read<Account | null>(ACCOUNT_KEY, null));
    setQuotes(read<QuoteRequest[]>(QUOTE_KEY, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(ACCOUNT_KEY, JSON.stringify(account));
  }, [account, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(QUOTE_KEY, JSON.stringify(quotes));
  }, [quotes, hydrated]);

  useEffect(() => {
    document.body.style.overflow = cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen]);

  const addItem = useCallback((item: Omit<CartItem, "key">, options?: { silent?: boolean }) => {
    const key = `${item.slug}__${item.grams}__${item.grind}__${item.subscription}`;
    setCart((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key ? { ...entry, qty: entry.qty + item.qty } : entry,
        );
      }
      return [...prev, { ...item, key }];
    });
    if (!options?.silent) setCartOpen(true);
  }, []);

  const removeItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((entry) => entry.key !== key));
  }, []);

  const updateQty = useCallback((key: string, qty: number) => {
    setCart((prev) =>
      prev
        .map((entry) => (entry.key === key ? { ...entry, qty: Math.max(0, qty) } : entry))
        .filter((entry) => entry.qty > 0),
    );
  }, []);

  const updateSubscription = useCallback((key: string, frequency: SubscriptionFrequency) => {
    setCart((prev) => prev.map((entry) => (entry.key === key ? { ...entry, subscription: frequency } : entry)));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const login = useCallback((next: Account) => setAccount(next), []);
  const logout = useCallback(() => setAccount(null), []);

  const placeOrder = useCallback<CommerceContextValue["placeOrder"]>(
    ({ customer, payment, shippingMethod, shippingCOP }) => {
      const subtotalCOP = cart.reduce((sum, item) => sum + item.unitPriceCOP * item.qty, 0);
      const order: Order = {
        id: `444-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString(),
        items: cart,
        subtotalCOP,
        shippingCOP,
        totalCOP: subtotalCOP + shippingCOP,
        status: "Confirmado",
        customer,
        payment,
        shippingMethod,
      };
      setOrders((prev) => [order, ...prev]);
      setCart([]);
      if (!account) {
        setAccount({
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          type: "b2c",
        });
      }
      return order;
    },
    [cart, account],
  );

  const addQuote = useCallback<CommerceContextValue["addQuote"]>((quote) => {
    const record: QuoteRequest = {
      ...quote,
      id: `RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      status: "Recibida",
    };
    setQuotes((prev) => [record, ...prev]);
    return record;
  }, []);

  const subtotalCOP = useMemo(
    () => cart.reduce((sum, item) => sum + item.unitPriceCOP * item.qty, 0),
    [cart],
  );
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  const value: CommerceContextValue = {
    hydrated,
    cart,
    cartCount,
    subtotalCOP,
    cartOpen,
    setCartOpen,
    addItem,
    removeItem,
    updateQty,
    updateSubscription,
    clearCart,
    account,
    login,
    logout,
    orders,
    placeOrder,
    quotes,
    addQuote,
  };

  return <CommerceContext.Provider value={value}>{children}</CommerceContext.Provider>;
}

export function useCommerce() {
  const ctx = useContext(CommerceContext);
  if (!ctx) throw new Error("useCommerce must be used inside CommerceProvider");
  return ctx;
}
