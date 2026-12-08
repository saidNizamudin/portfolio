export type Contact = {
  id: number;
  icon: "github" | "envelope" | "linkedin" | "whatsapp" | "twitter";
  text: string;
  link: string;
  label: string;
};

export const CONTACTS: Contact[] = [
  {
    id: 1,
    icon: "github",
    text: "saidNizamudin",
    label: "GitHub",
    link: "https://github.com/saidNizamudin",
  },
  {
    id: 2,
    icon: "envelope",
    text: "saidnizamudin@gmail.com",
    label: "Email",
    link: "mailto:saidnizamudin@gmail.com?subject=Let's%20Connect&body=I%20visited%20your%20web%20portfolio%20and%20I%20am%20interested%20in%20discussing%20%5Bspecific%20topic%20or%20opportunity%5D.%20I%20would%20appreciate%20the%20opportunity%20to%20connect%20with%20you%20further%20to%20explore%20potential%20collaboration%20or%20ask%20any%20questions%20I%20have.%0A%0ALooking%20forward%20to%20hearing%20from%20you.",
  },
  {
    id: 3,
    icon: "linkedin",
    text: "Said Nizamudin",
    label: "LinkedIn",
    link: "https://www.linkedin.com/in/said-nizamudin-4b34aa1b3/",
  },
  {
    id: 4,
    icon: "whatsapp",
    text: "+6282165201341",
    label: "WhatsApp",
    link: "https://wa.me/6282165201341",
  },
  {
    id: 5,
    icon: "twitter",
    text: "bingboonk",
    label: "X (Twitter)",
    link: "https://twitter.com/bingboonk",
  },
];
