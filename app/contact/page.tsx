import type { Metadata } from "next";
import ContactClient from "./ContactClient";
import { contactContent } from "@/data/siteContent";

export const metadata: Metadata = {
  title: contactContent.metadata.title,
  description: contactContent.metadata.description,
};

export default function ContactPage() {
  return <ContactClient />;
}
