// Generated from the screenshots in /public/work. Every project lists the colour themes it
// was captured in; a project without "dark" has no dark mode of its own.
export type Device = "desktop" | "tablet" | "phone";
export type Theme = "light" | "dark";
export const devices: Device[] = ["desktop", "tablet", "phone"];

export type Shot = { themes: Theme[]; size: Record<Device, [number, number]> };

export const shots: Record<string, Shot> = {
  bilozerka: {
    themes: ["light"],
    size: { desktop: [1440, 900], tablet: [820, 1180], phone: [640, 1385] },
  },
  cv: {
    themes: ["light"],
    size: { desktop: [1440, 900], tablet: [820, 1180], phone: [640, 1385] },
  },
  fitplan: {
    themes: ["light", "dark"],
    size: { desktop: [1440, 900], tablet: [820, 1180], phone: [640, 1385] },
  },
  foodies: {
    themes: ["light"],
    size: { desktop: [1440, 900], tablet: [820, 1180], phone: [640, 1385] },
  },
  frekwencjomat: {
    themes: ["light", "dark"],
    size: { desktop: [1440, 900], tablet: [820, 1180], phone: [640, 1385] },
  },
  genichesk: {
    themes: ["light"],
    size: { desktop: [1440, 900], tablet: [820, 1180], phone: [640, 1385] },
  },
  hourflow: {
    themes: ["light", "dark"],
    size: { desktop: [1440, 900], tablet: [820, 1180], phone: [640, 1385] },
  },
  repair: {
    themes: ["light"],
    size: { desktop: [1440, 900], tablet: [820, 1180], phone: [640, 1385] },
  },
  vitadent: {
    themes: ["light"],
    size: { desktop: [1440, 900], tablet: [820, 1180], phone: [640, 1385] },
  },
  yachtjet: {
    themes: ["light"],
    size: { desktop: [1440, 900], tablet: [820, 1180], phone: [640, 1385] },
  },
};

export const shotSrc = (id: string, device: Device, theme: Theme) => `/work/${id}-${device}-${theme}.webp`;
