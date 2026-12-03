import { Kalam, Montserrat } from "next/font/google";

export const montserrat = Montserrat({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const kalam = Kalam({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-kalam",
  weight: "700",
});
