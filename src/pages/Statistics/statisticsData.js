import {
  FolderKanban,
  Handshake,
  Users,
  CalendarClock,
} from "lucide-react";

export const statistics = [
  {
    id: 1,
    icon: FolderKanban,

    value: "400+",

    title: "Projects Delivered",

    description:
      "Successfully delivered enterprise-grade digital solutions across multiple industries.",

    badge: "+32 This Year",

    type: "number",
  },

  {
    id: 2,
    icon: Handshake,

    value: "98%",

    title: "Client Retention",

    description:
      "Building long-term relationships through quality, trust and innovation.",

    progress: 98,

    type: "progress",
  },

  {
    id: 3,
    icon: Users,

    value: "200+",

    title: "Technology Experts",

    description:
      "Experienced engineers, designers and cloud specialists working together.",

    badge: "Growing Team",

    type: "number",
  },

  {
    id: 4,
    icon: CalendarClock,

    value: "14+",

    title: "Years of Experience",

    description:
      "Helping businesses transform digitally with reliable technology solutions.",

    badge: "Since 2011",

    type: "number",
  },
];