export type UserRole = "admin" | "customer";
export type OrderStatus = "pending" | "process" | "shipped" | "done" | "cancel";

export type MenuItem = {
  id: number;
  name: string;
  price: number;
  img: string;
  desc: string;
};

export type CartItem = MenuItem & { qty: number };
export type User = {
  id?: number;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
};
export type Order = {
  id: string;
  userEmail: string;
  userName: string;
  phone: string;
  address: string;
  city: string;
  payment: string;
  items: Pick<CartItem, "id" | "name" | "price" | "qty">[];
  subtotal: number;
  ongkir: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  updatedAt?: string;
};
export type SiteTextField = {
  key: string;
  group: string;
  label: string;
  default: string;
  multiline?: boolean;
};
export type Notification = {
  id: number;
  title: string;
  body: string;
  read: boolean;
  time: string;
};
export type SiteTexts = Record<string, string>;

export type AppStore = {
  ready: boolean;
  menu: MenuItem[];
  cart: CartItem[];
  users: User[];
  orders: Order[];
  shipping: number;
  currentUser: User | null;
  siteTexts: SiteTexts;
  notifications: Notification[];
  setMenu: (menu: MenuItem[]) => boolean;
  setCart: (cart: CartItem[]) => boolean;
  setUsers: (users: User[]) => boolean;
  setOrders: (update: (orders: Order[]) => Order[]) => boolean;
  placeOrder: (order: Order) => boolean;
  setShipping: (shipping: number) => void;
  setCurrentUser: (user: User | null) => boolean;
  setSiteTexts: (texts: SiteTexts) => boolean;
  setNotifications: (items: Notification[]) => boolean;
};
