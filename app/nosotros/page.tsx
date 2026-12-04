import type { Metadata } from "next";
import NosotrosClient from "./NosotrosClient";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Scenius Lab A.C.: asociacion civil que construye comunidad a traves del deporte, las artes corporales y la cultura del movimiento en CDMX.",
};

export default function NosotrosPage() {
  return <NosotrosClient />;
}
