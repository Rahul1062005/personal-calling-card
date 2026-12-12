'use client'

import { useState } from 'react'
import { CheckCircle2, CircleAlert, Loader2, Send } from 'lucide-react'

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const WEB3FORMS_ACCESS_KEY = '142c91ec-c0a6-4ef0-91d2-c2257f1724aa'

type Status =
  | { state: 'idle' }
  | { state: 'loading' }
  | { state: 'success' }
  | { state: 'error'; message: string }

const fieldClass =
  'w-full rounded-md border border-input bg-card px-3 py-2 text-[15px] leading-relaxed text-card-foreground placeholder:text-muted-foreground transition-colors focus-visible:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 disabled:opacity-60'

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const isLoading = status.state === 'loading'

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    if (data.get('botcheck')) return

    setStatus({ state: 'loading' })

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: 'New message from your calling card',
          from_name: 'Calling Card',
          name: String(data.get('name') ?? '').trim(),
          email: String(data.get('email') ?? '').trim(),
          message: String(data.get('message') ?? '').trim(),
        }),
      })
      const result = (await response.json().catch(() => null)) as {
        success?: boolean
        message?: string
      } | null

      if (response.ok && result?.success) {
        form.reset()
        setStatus({ state: 'success' })
      } else {
        setStatus({
          state: 'error',
          message:
            result?.message ?? 'Something went wrong. Please try again.',
        })
      }
    } catch {
      setStatus({
        state: 'error',
        message: 'Network error. Check your connection and try again.',
      })
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-3"
      aria-describedby="contact-status"
    >
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="flex flex-1 flex-col gap-1.5">
          <label htmlFor="contact-name" className="text-sm font-medium">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Your name"
            disabled={isLoading}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <label htmlFor="contact-email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={200}
            autoComplete="email"
            placeholder="you@example.com"
            disabled={isLoading}
            className={fieldClass}
          />
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className="text-sm font-medium">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          maxLength={2000}
          placeholder="What would you like to talk about?"
          disabled={isLoading}
          className={`${fieldClass} resize-y`}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center gap-2 self-start rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isLoading ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          {isLoading ? 'Sending...' : 'Send Message'}
        </button>

        <p
          id="contact-status"
          role="status"
          aria-live="polite"
          className="text-sm leading-relaxed"
        >
          {status.state === 'success' && (
            <span className="inline-flex items-center gap-1.5 text-primary">
              <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
              {"Thanks! Your message has been sent."}
            </span>
          )}
          {status.state === 'error' && (
            <span className="inline-flex items-center gap-1.5 text-destructive">
              <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
              {status.message}
            </span>
          )}
        </p>
      </div>
    </form>
  )
}
