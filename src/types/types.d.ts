type Trigger<H> = H extends (...a: any) => readonly [infer T, any] ? T : never;
type Result<H>  = H extends (...a: any) => readonly [any, infer R] ? R : never;

export type Dict<T = any> = Record<string, T>;

export type NavLink = {
  id: string;
  title: string;
  href: string;
  icon: React.ReactNode;
};

type CountryOption = { label: string; value: string };
type StateOption = { label: string; value: string };
type CityOption = { label: string; value: string };

export type StatProp = {
    id: string;
    title: string;
    total: string;
};

export type PropertyOption = {
    district: string[];
    phase: string[];
    landuse: string[];
    density: string[];
    preference: string[];
    squaremeter: string[];
};