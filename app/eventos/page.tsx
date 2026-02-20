import type { Metadata } from "next";
import { EVENTS } from "@/lib/constants";
import EventosClient from "./EventosClient";

export const metadata: Metadata = {
  title: "Eventos",
  description:
    "Jams, clases abiertas, talleres, noches de baile social y musica en vivo. Calendario de eventos de Scenius Lab en CDMX.",
};

export default function EventosPage() {
  return <EventosClient events={EVENTS} />;
}
