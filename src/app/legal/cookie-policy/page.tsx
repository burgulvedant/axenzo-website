import type { Metadata } from "next"
import { LegalDoc } from "@/components/legal-doc"

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "How the AXENZO website uses cookies.",
}

const sections = [
  {
    "title": "What are cookies",
    "body": [
      "Cookies are small files that a website stores on your device. They are often used to remember settings or to measure how a site is used."
    ]
  },
  {
    "title": "Our use of cookies",
    "body": [
      "At the time of writing, this website does not set advertising, analytics or tracking cookies. We do not ask you to accept or reject cookies because there is nothing to choose."
    ]
  },
  {
    "title": "Third-party services",
    "body": [
      "Links to services such as Instagram or LinkedIn take you to their sites. Those sites may set their own cookies under their own policies."
    ]
  },
  {
    "title": "Your browser",
    "body": [
      "You can block or delete cookies in your browser settings at any time. The site works without them."
    ]
  },
  {
    "title": "If this changes",
    "body": [
      "If we add analytics or other cookies in future, we will update this page and ask for your consent where required."
    ]
  },
  {
    "title": "Contact",
    "body": [
      "If you have any questions, write to business@axenzo.co.in or visit us at Off No 2, Audi Arcade, Opp Lake Town, Bibwewadi, Pune - 411037, India."
    ]
  }
]

export default function LegalCookiePolicyPage() {
  return <LegalDoc title="Cookie policy" updated="27 December 2026" intro={"This page explains how www.axenzo.co.in uses cookies and similar technologies."} sections={sections} />
}
