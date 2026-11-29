"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import Swal from "sweetalert2";
import {
  isCartItem,
  isMenuItem,
  isNotification,
  isNumber,
  isOrder,
  isRecord,
  isUser,
  normalizeImage,
  persist,
  readList,
  readValue,
} from "./browser-storage";
import { DEFAULT_MENU } from "./defaults";
import type {
  AppStore,
  CartItem,
  MenuItem,
  Notification,
  Order,
  SiteTexts,
  User,
} from "./types";

const StoreContext = createContext<AppStore | null>(null);

function save<T>(key: string, value: T, setState: Dispatch<SetStateAction<T>>) {
  if (!persist(key, value)) {
    void Swal.fire({
      icon: "error",
      title: "Perubahan belum tersimpan",
      text: "Penyimpanan browser penuh atau tidak tersedia. Periksa pengaturan penyimpanan lalu coba lagi.",
    });
    return false;
  }
  setState(value);
  return true;
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [menu, setMenuState] = useState<MenuItem[]>(DEFAULT_MENU);
  const [cart, setCartState] = useState<CartItem[]>([]);
  const [users, setUsersState] = useState<User[]>([]);
  const [orders, setOrdersState] = useState<Order[]>([]);
  const [shipping, setShippingState] = useState(0);
  const [currentUser, setCurrentUserState] = useState<User | null>(null);
  const [siteTexts, setSiteTextsState] = useState<SiteTexts>({});
  const [notifications, setNotificationsState] = useState<Notification[]>([]);

  useEffect(() => {
    const readers = new Map<string, () => void>([
      [
        "menuData",
        () =>
          setMenuState(
            readList("menuData", isMenuItem, DEFAULT_MENU).map(normalizeImage),
          ),
      ],
      [
        "cartData",
        () =>
          setCartState(readList("cartData", isCartItem).map(normalizeImage)),
      ],
      ["usersData", () => setUsersState(readList("usersData", isUser))],
      ["ordersData", () => setOrdersState(readList("ordersData", isOrder))],
      [
        "loggedInUser",
        () => {
          const user = readValue("loggedInUser");
          setCurrentUserState(isUser(user) ? user : null);
        },
      ],
      [
        "siteTexts",
        () => {
          const texts = readValue("siteTexts");
          setSiteTextsState(
            isRecord(texts)
              ? Object.fromEntries(
                  Object.entries(texts).filter(
                    (entry): entry is [string, string] =>
                      typeof entry[1] === "string",
                  ),
                )
              : {},
          );
        },
      ],
      [
        "adminNotifs",
        () => setNotificationsState(readList("adminNotifs", isNotification)),
      ],
      [
        "lastOngkir",
        () => {
          const value = readValue("lastOngkir");
          setShippingState(isNumber(value) && value > 0 ? value : 0);
        },
      ],
    ]);
    const sync = (event: StorageEvent) => {
      if (event.key === null) readers.forEach((read) => read());
      else readers.get(event.key)?.();
    };

    readers.forEach((read) => read());
    setReady(true);
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const value = useMemo<AppStore>(
    () => ({
      ready,
      menu,
      cart,
      users,
      orders,
      shipping,
      currentUser,
      siteTexts,
      notifications,
      setMenu: (next) => save("menuData", next, setMenuState),
      setCart: (next) => save("cartData", next, setCartState),
      setUsers: (next) => save("usersData", next, setUsersState),
      setOrders: (update) =>
        save(
          "ordersData",
          update(readList("ordersData", isOrder, orders)),
          setOrdersState,
        ),
      placeOrder: (order) => {
        const latestOrders = readList("ordersData", isOrder, orders);
        if (!save("ordersData", [...latestOrders, order], setOrdersState))
          return false;

        persist("cartData", null);
        setCartState([]);
        const notification = {
          id: Date.now() + Math.random(),
          title: `Pesanan Baru: ${order.id}`,
          body: `${order.userName} - ${order.items.length} item - Rp ${order.total.toLocaleString("id-ID")}`,
          read: false,
          time: order.createdAt,
        };
        const nextNotifications = [
          notification,
          ...readList("adminNotifs", isNotification, notifications),
        ];
        if (persist("adminNotifs", nextNotifications))
          setNotificationsState(nextNotifications);
        return true;
      },
      setShipping: (next) => {
        setShippingState(next);
        persist("lastOngkir", next);
      },
      setCurrentUser: (next) => {
        const session = next
          ? { name: next.name, email: next.email, role: next.role }
          : null;
        return save("loggedInUser", session, setCurrentUserState);
      },
      setSiteTexts: (next) => save("siteTexts", next, setSiteTextsState),
      setNotifications: (next) =>
        save("adminNotifs", next, setNotificationsState),
    }),
    [
      ready,
      menu,
      cart,
      users,
      orders,
      shipping,
      currentUser,
      siteTexts,
      notifications,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("useStore must be used inside StoreProvider");
  return store;
}
