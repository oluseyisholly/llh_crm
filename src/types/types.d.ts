type Trigger<H> = H extends (...a: any) => readonly [infer T, any] ? T : never;
type Result<H>  = H extends (...a: any) => readonly [any, infer R] ? R : never;

export type Dict<T = any> = Record<string, T>;

export type NavLink = {
  id: string;
  title: string;
  href: string;
  icon: React.ReactNode;
};
