export type Dict<T = any> = Record<string, T>;

export type NavLink = {
  id: string;
  title: string;
  href: string;
  icon: React.ReactNode;
};
