import type { TeamSectionProps } from "../types";

const shapes = {
  yellow: { src: "/images/Team/hexagon-shape.svg", scale: 0.19 },
  red: { src: "/images/Team/kite-shape.svg", scale: 0.24 },
  blue: { src: "/images/Team/kite-blue-shape.svg", scale: 0.24 },
} as const;

const date = "16/11/2026";
const dateTime = "2026-11-16";

export const teamData = {
  title: "Meet The team",
  subtitle: "The brains behind the community",
  neckTagSrc: "/images/Team/neck-tag.svg",
  logoSrc: "/images/Team/gdg-logo.svg",
  members: [
    {
      id: "omoyeni-taiwo",
      name: "Omoyeni Taiwo",
      role: "GDGOC Lead",
      signature: "Taiwo",
      date,
      dateTime,
      photo: {
        src: "/images/Team/Taiwo.svg",
        alt: "Omoyeni Taiwo, GDGOC Lead",
      },
      shape: shapes.yellow,
    },
    {
      id: "esther-adewoye",
      name: "Esther Adewoye",
      role: "GDGOC Co-lead",
      signature: "Esther",
      date,
      dateTime,
      photo: {
        src: "/images/Team/Esther.svg",
        alt: "Esther Adewoye, GDGOC Co-lead",
      },
      shape: shapes.yellow,
    },
    {
      id: "samuel-ajibade",
      name: "Samuel Ajibade",
      role: "Design Lead",
      signature: "Samuel",
      date,
      dateTime,
      photo: {
        src: "/images/Team/Samuel.svg",
        alt: "Samuel Ajibade, Design Lead",
      },
      shape: shapes.red,
    },
    {
      id: "ogundele-david",
      name: "Ogundele David",
      role: "Media Lead",
      signature: "David",
      date,
      dateTime,
      photo: {
        src: "/images/Team/David.svg",
        alt: "Ogundele David, Media Lead",
        objectPosition: "center",
      },
      shape: shapes.blue,
    },
    {
      id: "ummulkhayr-yusuf",
      name: "Ummulkhayr Yusuf",
      role: "Programs Lead",
      signature: "Ummulkhayr",
      date,
      dateTime,
      photo: {
        src: "/images/Team/Ummulkayhr.svg",
        alt: "Ummulkhayr Yusuf, Programs Lead",
      },
      shape: shapes.yellow,
    },
    {
      id: "daniel-gabriel",
      name: "Daniel Gabriel",
      role: "Community Management Lead",
      signature: "Daniel",
      date,
      dateTime,
      photo: {
        src: "/images/Team/Daniel.svg",
        alt: "Daniel Gabriel, Community Management Lead",
      },
      shape: shapes.red,
    },
    {
      id: "oluwatimileyin-oyinloye",
      name: "Oluwatimileyin Oyinloye",
      role: "Technical Lead",
      signature: "Oluwatimileyin",
      date,
      dateTime,
      photo: {
        src: "/images/Team/Oluwatimileyin.svg",
        alt: "Oluwatimileyin Oyinloye, Technical Lead",
      },
      shape: shapes.blue,
    },
    {
      id: "grace-durosawo",
      name: "Grace Durosawo",
      role: "TODO: role", // TODO: fill in Grace's role.
      signature: "Grace",
      date,
      dateTime,
      photo: {
        src: "/images/Team/Grace.svg",
        alt: "Grace Durosawo",
      },
      shape: shapes.yellow,
    },
    {
      id: "damilola-adewale",
      name: "Damilola Adewale",
      role: "TODO: role", // TODO: fill in Damilola's role.
      signature: "Damilola",
      date,
      dateTime,
      photo: {
        src: "/images/Team/Dammie.svg",
        alt: "Damilola Adewale",
        objectPosition: "center",
      },
      shape: shapes.red,
    },
  ],
} satisfies TeamSectionProps;
