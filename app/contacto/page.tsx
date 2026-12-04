import type { Metadata } from "next";
import ContactoClient from "./ContactoClient";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contacta a Scenius Lab A.C. Visitanos en General Manuel Rincon 103, Benito Juarez, CDMX. WhatsApp, email y redes sociales.",
};

export default function ContactoPage() {
  return <ContactoClient />;
}
