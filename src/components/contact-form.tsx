"use client"

import { ArrowRightIcon } from "@phosphor-icons/react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Input, Label, Textarea } from "@/components/ui/input"
import { contact } from "@/content/site"

const fields = [
  { id: "name", label: "Name", type: "text", auto: "name", required: true },
  { id: "email", label: "Email", type: "email", auto: "email", required: true },
  { id: "company", label: "Company", type: "text", auto: "organization", required: false },
  { id: "phone", label: "Phone", type: "tel", auto: "tel", required: false },
]

/**
 * The enquiry form. There is no form backend yet, so sending opens the
 * visitor's own email app with the enquiry addressed to AXENZO. Swap the
 * submit handler for a form service or API route once one is chosen.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false)

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (k: string) => String(data.get(k) ?? "").trim()
    const lines = [
      get("message"),
      "",
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      get("company") && `Company: ${get("company")}`,
      get("phone") && `Phone: ${get("phone")}`,
    ].filter(Boolean)
    const subject = `Project enquiry from ${get("name")}${get("company") ? `, ${get("company")}` : ""}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`
    setSent(true)
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6 border border-hairline bg-surface p-6 shadow-lift md:p-10">
      <span className="ax-label text-muted-ink">Your project</span>
      <div className="grid gap-6 md:grid-cols-2">
        {fields.map((f) => (
          <div key={f.id} className="flex flex-col gap-2">
            <Label htmlFor={f.id}>
              {f.label}
              {!f.required && <span className="font-normal text-muted-ink"> (optional)</span>}
            </Label>
            <Input id={f.id} name={f.id} type={f.type} autoComplete={f.auto} required={f.required} />
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" rows={6} required />
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit">
          Send <ArrowRightIcon data-icon="inline-end" />
        </Button>
        <span role="status" className="ax-small text-muted-ink">
          {sent ? "Your email app should open with the message ready to send." : "Opens your email app, addressed to AXENZO."}
        </span>
      </div>
    </form>
  )
}
