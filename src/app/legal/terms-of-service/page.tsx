import type { Metadata } from "next"
import { LegalDoc } from "@/components/legal-doc"

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms for using the AXENZO website.",
}

const sections = [
  {
    "title": "About the site",
    "body": [
      "This website is operated by AXENZO, Pune, India. It describes our services and lets you get in touch. It is provided for general information."
    ]
  },
  {
    "title": "Using the site",
    "body": [
      "Please use the site lawfully. Do not try to disrupt it, gain unauthorised access to it, or copy it in order to pass it off as your own."
    ]
  },
  {
    "title": "Our services",
    "body": [
      "Nothing on this site is an offer that binds us. Scope, timelines and pricing for any project are agreed with you in writing, after we have understood your process. The site lists no fixed prices or packages."
    ]
  },
  {
    "title": "Intellectual property",
    "body": [
      "The content, design, text, logo and film on this site belong to AXENZO or are used with permission. You may share links to the site, but you may not reuse our content without our written consent."
    ]
  },
  {
    "title": "Examples and testimonials",
    "body": [
      "Workflow films and diagrams on this site illustrate a typical approach and are not case studies of a specific client unless we say so. Testimonials are shared with the permission of the people quoted."
    ]
  },
  {
    "title": "Third-party links",
    "body": [
      "We are not responsible for the content or practices of other websites that we link to."
    ]
  },
  {
    "title": "Liability",
    "body": [
      "We work to keep the information on this site accurate, but we provide it as is, without warranties. To the extent the law allows, AXENZO is not liable for losses arising from your use of the site."
    ]
  },
  {
    "title": "Governing law",
    "body": [
      "These terms are governed by the laws of India. Disputes fall under the courts at Pune, Maharashtra."
    ]
  },
  {
    "title": "Changes",
    "body": [
      "We may update these terms and will change the date at the top of this page when we do."
    ]
  },
  {
    "title": "Contact",
    "body": [
      "If you have any questions, write to business@axenzo.co.in or visit us at Off No 2, Audi Arcade, Opp Lake Town, Bibwewadi, Pune - 411037, India."
    ]
  }
]

export default function LegalTermsOfServicePage() {
  return <LegalDoc title="Terms of service" updated="27 December 2026" intro={"These terms apply to your use of www.axenzo.co.in. By using the site you agree to them. Work we do for clients is covered by a separate written agreement."} sections={sections} />
}
