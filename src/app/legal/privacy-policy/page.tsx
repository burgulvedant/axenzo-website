import type { Metadata } from "next"
import { LegalDoc } from "@/components/legal-doc"

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How AXENZO handles the information you share with us.",
}

const sections = [
  {
    "title": "Who we are",
    "body": [
      "AXENZO is an AI, software and automation studio based in Pune, India. You can reach us at business@axenzo.co.in or +91 86683 63694."
    ]
  },
  {
    "title": "What we collect",
    "body": [
      "Information you send us yourself. When you use the contact form, the form opens a pre-filled email in your own email app. Nothing is sent until you press send there. The email then reaches us with whatever you chose to write, such as your name, company, email address and a description of your project.",
      "Technical data. Like most websites, our hosting provider may record standard server logs, such as IP address, browser type and the pages requested, to keep the site secure and running."
    ]
  },
  {
    "title": "What we do not do",
    "body": [
      "We do not run advertising or tracking cookies, and we do not sell your information."
    ]
  },
  {
    "title": "How we use information",
    "body": [
      "We use what you send us only to reply to you, discuss a possible project and, if we work together, deliver and support it. We use server logs only for security and reliability."
    ]
  },
  {
    "title": "Sharing",
    "body": [
      "We share information only with service providers who help us run the website or our email, and when the law requires it. Links on this site to Instagram, LinkedIn and other sites lead to services with their own privacy policies."
    ]
  },
  {
    "title": "How long we keep it",
    "body": [
      "We keep enquiries for as long as needed to respond and to run any project that follows, and then delete or archive them. Ask us if you would like yours deleted sooner."
    ]
  },
  {
    "title": "Your choices",
    "body": [
      "You can ask us to tell you what we hold about you, to correct it, or to delete it, by writing to business@axenzo.co.in."
    ]
  },
  {
    "title": "Changes",
    "body": [
      "If we change this policy we will update the date at the top of this page."
    ]
  },
  {
    "title": "Contact",
    "body": [
      "If you have any questions, write to business@axenzo.co.in or visit us at Off No 2, Audi Arcade, Opp Lake Town, Bibwewadi, Pune - 411037, India."
    ]
  }
]

export default function LegalPrivacyPolicyPage() {
  return <LegalDoc title="Privacy policy" updated="27 December 2026" intro={"This policy explains what information AXENZO (\"we\", \"us\") collects through www.axenzo.co.in and how we use it. We keep it short because we collect very little."} sections={sections} />
}
