export type PicnicScene = {
  id: string;
  name: string;
  nav: string;
  sx: number;
  sy: number;
  zoom: number;
  rot: number;
};

export const WORLD = { width: 3200, height: 7600 };

export const SCENES: PicnicScene[] = [
  {
    id: "hello",
    name: "the invitation",
    nav: "start",
    sx: 1150,
    sy: 760,
    zoom: 0.98,
    rot: -1.2,
  },
  {
    id: "about",
    name: "a little about me",
    nav: "about",
    sx: 2130,
    sy: 1810,
    zoom: 0.96,
    rot: 1,
  },
  {
    id: "school",
    name: "where i'm learning",
    nav: "school",
    sx: 960,
    sy: 2820,
    zoom: 1,
    rot: -0.7,
  },
  {
    id: "toolbox",
    name: "the toolbox",
    nav: "toolbox",
    sx: 2140,
    sy: 3820,
    zoom: 0.94,
    rot: 1.4,
  },
  {
    id: "work",
    name: "selected work",
    nav: "work",
    sx: 1210,
    sy: 4960,
    zoom: 0.93,
    rot: -0.4,
  },
  {
    id: "notes",
    name: "field notes",
    nav: "notes",
    sx: 2200,
    sy: 5960,
    zoom: 0.96,
    rot: 1.2,
  },
  {
    id: "contact",
    name: "say hello",
    nav: "say hi",
    sx: 1170,
    sy: 6910,
    zoom: 0.98,
    rot: 0,
  },
];
