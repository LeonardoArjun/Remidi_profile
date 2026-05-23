export type NodeId = "biodata" | "hobi" | "kemampuan" | "akademik";

export interface ProfileNode {
  id: NodeId;
  label: string;

  items: { label: string; detail: string }[];
}

export const profileData = {
  name: "Arjuna",
  title: "Beginner Frontend Developer",
};

export const nodes: ProfileNode[] = [
  {
    id: "biodata",
    label: "Biodata",

    items: [
      {
        label: "Nama Lengkap",
        detail: "Vincent clause JR II leonardo momang arjuna",
      },
      { label: "Tempat Lahir", detail: "Malang, Jawa Timur" },
      { label: "Tanggal Lahir", detail: "27 April 2009" },
      { label: "Domisili", detail: "Malang, Jawa Timur" },
      { label: "Email", detail: "Leonardoarjun27@email.com" },
    ],
  },
  {
    id: "hobi",
    label: "Hobi",

    items: [
      {
        label: "Art & Desain",
        detail: "ilustrasi digital",
      },

      { label: "Gaming", detail: "Souls-like, Hack and Slash" },

      { label: "Membaca", detail: "Manga dan novel" },
    ],
  },
  {
    id: "kemampuan",
    label: "Kemampuan",

    items: [
      { label: "Frontend", detail: "React, Next.js, TypeScript, Tailwind CSS" },
      { label: "Bahasa", detail: "Indonesia (Native), Inggris (Profesional)" },
    ],
  },
  {
    id: "akademik",
    label: "Akademik",

    items: [
      {
        label: "SD Santa Maria 1 Malang",
        detail: "2015–2021",
      },
      { label: "SMP Santa Maria 1 Malang", detail: "2021-2024" },
      {
        label: "SMK Telkom Malang",
        detail: "RPL (Rekayasa Perangkat Lunak), 2024 –",
      },
    ],
  },
];
