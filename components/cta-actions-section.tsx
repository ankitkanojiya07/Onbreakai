'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'
import type { Dictionary } from '@/lib/i18n'
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Mail,
  MessageSquare,
  Phone,
  Sparkles,
  User,
} from 'lucide-react'

const WEB3FORMS_URL = 'https://api.web3forms.com/submit'
const WEB3FORMS_ACCESS_KEY = '6a397980-e329-4c09-b64f-33c8d31dd519'

type ContactForm = {
  name: string
  email: string
  phone: string
  message: string
}

const emptyForm: ContactForm = {
  name: '',
  email: '',
  phone: '',
  message: '',
}

const highlightIcons = [CalendarDays, Sparkles, Clock3] as const

interface CtaActionsSectionProps {
  copy: Dictionary['cta']
  pageCopy?: Dictionary['contactPage']
  variant?: 'section' | 'page'
}

function FormField({
  id,
  label,
  optionalLabel,
  optional,
  children,
}: {
  id: string
  label: string
  optionalLabel?: string
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
        {optional && optionalLabel ? (
          <span className="ml-1.5 font-normal text-muted-foreground">
            ({optionalLabel})
          </span>
        ) : null}
      </Label>
      {children}
    </div>
  )
}

function IconInput({
  icon: Icon,
  className,
  ...props
}: React.ComponentProps<typeof Input> & {
  icon: React.ComponentType<{ className?: string }>
}) {
  return (
    <div className="relative">
      <Icon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        className={cn(
          'h-11 rounded-xl border-border/80 bg-background pl-10 shadow-sm transition-colors focus-visible:bg-background',
          className,
        )}
        {...props}
      />
    </div>
  )
}

function DemoContactForm({
  copy,
  submitted,
  submitError,
  isValid,
  isSubmitting,
  form,
  updateField,
  onSubmit,
}: {
  copy: Dictionary['cta']
  submitted: boolean
  submitError: string | null
  isValid: boolean
  isSubmitting: boolean
  form: ContactForm
  updateField: (
    field: keyof ContactForm,
  ) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onSubmit: (e: React.FormEvent) => void
}) {
  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-green-200/80 bg-gradient-to-b from-green-50 to-emerald-50/50 px-6 py-14 text-center">
        <div className="mb-5 flex size-16 items-center justify-center rounded-full bg-green-100 ring-8 ring-green-50">
          <CheckCircle2 className="size-8 text-green-600" strokeWidth={2} />
        </div>
        <h3 className="mb-2 text-xl font-semibold text-green-950">
          {copy.submittedTitle}
        </h3>
        <p className="max-w-sm text-sm leading-relaxed text-green-800/90">
          {copy.submitted}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField id="demo-name" label={copy.nameLabel}>
          <IconInput
            id="demo-name"
            icon={User}
            type="text"
            placeholder={copy.namePlaceholder}
            value={form.name}
            onChange={updateField('name')}
            required
            autoComplete="name"
          />
        </FormField>
        <FormField id="demo-email" label={copy.emailLabel}>
          <IconInput
            id="demo-email"
            icon={Mail}
            type="email"
            placeholder={copy.emailPlaceholder}
            value={form.email}
            onChange={updateField('email')}
            required
            autoComplete="email"
          />
        </FormField>
      </div>

      <FormField
        id="demo-phone"
        label={copy.phoneLabel}
        optional
        optionalLabel={copy.optional}
      >
        <IconInput
          id="demo-phone"
          icon={Phone}
          type="tel"
          placeholder={copy.phonePlaceholder}
          value={form.phone}
          onChange={updateField('phone')}
          autoComplete="tel"
        />
      </FormField>

      <FormField id="demo-message" label={copy.messageLabel}>
        <div className="relative">
          <MessageSquare className="pointer-events-none absolute left-3.5 top-3.5 size-4 text-muted-foreground" />
          <Textarea
            id="demo-message"
            placeholder={copy.messagePlaceholder}
            value={form.message}
            onChange={updateField('message')}
            required
            rows={5}
            className="min-h-[132px] resize-none rounded-xl border-border/80 bg-background py-3 pl-10 shadow-sm transition-colors focus-visible:bg-background"
          />
        </div>
      </FormField>

      {submitError ? (
        <p className="rounded-xl border border-red-200/80 bg-red-50 px-4 py-3 text-sm text-red-800">
          {submitError}
        </p>
      ) : null}

      <Button
        type="submit"
        size="lg"
        disabled={!isValid || isSubmitting}
        className="h-12 w-full rounded-xl bg-primary text-base font-semibold shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 disabled:opacity-60"
      >
        {isSubmitting ? copy.submitting : copy.submit}
        <ArrowRight className="size-4" />
      </Button>
    </form>
  )
}

export function CtaActionsSection({
  copy,
  pageCopy,
  variant = 'section',
}: CtaActionsSectionProps) {
  const [form, setForm] = useState<ContactForm>(emptyForm)
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const isValid =
    form.name.trim() !== '' &&
    form.email.trim() !== '' &&
    form.message.trim() !== ''

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!isValid || isSubmitting) return

    setIsSubmitting(true)
    setSubmitError(null)

    const formData = new FormData()
    formData.append('access_key', WEB3FORMS_ACCESS_KEY)
    formData.append('name', form.name.trim())
    formData.append('email', form.email.trim())
    formData.append('phone', form.phone.trim())
    formData.append('message', form.message.trim())
    formData.append('subject', 'Demo request — onbreak.ai')

    try {
      const response = await fetch(WEB3FORMS_URL, {
        method: 'POST',
        body: formData,
      })

      const data = (await response.json()) as { success?: boolean }

      if (data.success) {
        setSubmitted(true)
        setForm(emptyForm)
        setTimeout(() => {
          setSubmitted(false)
        }, 5000)
      } else {
        setSubmitError(copy.submitError)
      }
    } catch (error) {
      console.error('Error submitting contact form:', error)
      setSubmitError(copy.submitError)
    } finally {
      setIsSubmitting(false)
    }
  }

  const updateField =
    (field: keyof ContactForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
      if (submitError) setSubmitError(null)
    }

  const formProps = {
    copy,
    submitted,
    submitError,
    isValid,
    isSubmitting,
    form,
    updateField,
    onSubmit: handleContactSubmit,
  }

  if (variant === 'page' && pageCopy) {
    return (
      <section className="relative flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,oklch(0.98_0.001_247.839)_0%,oklch(0.965_0.025_218)_45%,oklch(0.985_0.008_88)_100%)]" />
        <div className="pointer-events-none absolute -top-24 right-0 -z-10 size-[28rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-0 -z-10 size-80 rounded-full bg-[#3fc1c9]/15 blur-3xl" />

        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div className="lg:sticky lg:top-24">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-background/90 px-4 py-1.5 text-sm font-medium text-primary shadow-sm backdrop-blur">
              <Sparkles className="size-4" />
              {pageCopy.badge}
            </div>
            <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground text-pretty sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              {copy.contactTitle}
            </h1>
            <p className="mb-8 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {copy.contactDescription}
            </p>

            <ul className="space-y-4">
              {pageCopy.highlights.map(([title, description], index) => {
                const Icon = highlightIcons[index] ?? Sparkles
                return (
                  <li
                    key={title}
                    className="flex gap-4 rounded-2xl border border-border/70 bg-background/80 p-4 shadow-sm backdrop-blur-sm"
                  >
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{title}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                        {description}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>

          <div
            id="contact"
            className="scroll-mt-24 rounded-3xl border border-border/80 bg-card p-6 shadow-2xl shadow-primary/10 sm:p-8 lg:p-10"
          >
            <DemoContactForm {...formProps} />
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-xl overflow-hidden rounded-2xl border border-border bg-[linear-gradient(135deg,oklch(0.31_0.22_247.839)_0%,oklch(0.26_0.08_190)_58%,oklch(0.42_0.12_82)_100%)] p-5 shadow-2xl shadow-primary/20 sm:p-8">
        <div
          id="contact"
          className="scroll-mt-20 rounded-2xl border border-white/15 bg-card p-6 text-foreground shadow-xl shadow-black/10 sm:p-8"
        >
          <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-[#3fc1c9]/15">
            <MessageSquare className="size-6 text-[#087980]" />
          </div>
          <h3 className="mb-2 text-2xl font-semibold tracking-tight">
            {copy.contactTitle}
          </h3>
          <p className="mb-6 text-muted-foreground">{copy.contactDescription}</p>
          <DemoContactForm {...formProps} />
        </div>
      </div>
    </section>
  )
}
