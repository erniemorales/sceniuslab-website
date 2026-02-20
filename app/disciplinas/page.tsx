import type { Metadata } from "next";
import { DISCIPLINES, SITE } from "@/lib/constants";
import DisciplinasClient from "./DisciplinasClient";

export const metadata: Metadata = {
  title: "Disciplinas",
  description:
    "Parkour, danza aerea, trampolin, breaking, pilates, yoga, salsa y cumbia. Encuentra tu disciplina en Scenius Lab, CDMX.",
};

export default function DisciplinasPage() {
  return <DisciplinasClient disciplines={DISCIPLINES} moonspotUrl={SITE.moonspotUrl} />;
}
