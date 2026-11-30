"use client";
import { type FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Loader2, Mail, MapPin, Clock } from "lucide-react";
import { SiGithub, SiLinkedin } from "@icons-pack/react-simple-icons";
import { validateContact } from "@/lib/contact";
import SectionHeader from "../reusables/section-header";
import SectionWrapper from "../wrappers/section-wrapper";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../ui/card";
import { useLocale } from "@/provider/LocaleProvider";

const initial = { name: "", email: "", subject: "", message: "", website: "" };
export default function ContactSection() {
  const { locale, t } = useLocale();
  const [data, setData] = useState(initial);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/contact", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject()))
      .then((body) => setAvailable(Boolean(body.available)))
      .catch(() => {
        if (!controller.signal.aborted) setAvailable(false);
      });
    return () => controller.abort();
  }, []);

  const change = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setData((value) => ({ ...value, [event.target.name]: event.target.value }));
    setErrors((value) => {
      const next = { ...value };
      delete next[event.target.name];
      return next;
    });
  };
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    if (pending) return;
    const validation = validateContact(data, locale);
    if (!validation.ok) {
      setErrors(validation.errors);
      const first = Object.keys(validation.errors)[0];
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setPending(true);
    setStatus(null);
    setErrors({});
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale }),
      });
      const body = await response.json();
      if (!response.ok) {
        setErrors(body.fields || {});
        throw new Error(
          body.error || t.contact.genericError,
        );
      }
      setStatus({ type: "success", message: body.message });
      setData(initial);
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error ? error.message : t.contact.genericError,
      });
    } finally {
      setPending(false);
    }
  };
  const fieldError = (name: string) =>
    errors[name] ? (
      <p
        id={`${name}-error`}
        className="mt-2 text-sm text-red-600 dark:text-red-400"
      >
        {errors[name]}
      </p>
    ) : null;
  return (
    <SectionWrapper>
      <SectionHeader title={t.contact.title} />
      <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
        <Card className="min-w-0 dark:bg-transparent">
          <CardContent className="flex h-full flex-col p-6 md:p-8">
            <Badge className="mb-6 w-fit border-green-300 bg-green-100 text-green-800 dark:border-green-700 dark:bg-green-900 dark:text-green-200">
              <span className="mr-2 size-2 rounded-full bg-green-500" />
              {t.contact.badge}
            </Badge>
            <h3 className="mb-2 text-lg font-semibold leading-snug md:text-xl">
              {t.contact.introHeading}
            </h3>
            <p className="max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">
              {t.contact.introBody}
            </p>
            <div className="mt-7 space-y-5">
            <div className="flex items-center gap-4">
              <div className="size-12 shrink-0 rounded-full bg-accent-red/10 flex items-center justify-center">
                <Mail className="size-5 text-accent-red" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-semibold">{t.contact.emailLabel}</p>
                <a
                  href="mailto:sulavbaral58@gmail.com"
                  className="break-all text-sm leading-relaxed hover:text-accent-red"
                >
                  sulavbaral58@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="size-12 shrink-0 rounded-full bg-accent-red/10 flex items-center justify-center">
                <MapPin className="size-5 text-accent-red" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[13px] font-semibold">{t.contact.locationLabel}</p>
                <p className="text-sm leading-relaxed">{t.contact.locationCity}</p>
                <p className="text-xs text-muted-foreground">
                  {t.contact.locationOrigin}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="size-12 shrink-0 rounded-full bg-accent-red/10 flex items-center justify-center">
                <Clock className="size-5 text-accent-red" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[13px] font-semibold">{t.contact.responseLabel}</p>
                <p className="text-sm leading-relaxed">{t.contact.responseValue}</p>
              </div>
            </div>
          </div>
            <div className="mt-auto flex flex-wrap gap-5 pt-8 text-sm text-muted-foreground">
            <a
              href="https://github.com/tyzrex"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex gap-2 items-center hover:text-foreground"
            >
              <SiGithub size={16} aria-hidden="true" /> GitHub
              <span className="sr-only"> {t.common.opensInNewTab}</span>
            </a>
            <a
              href="https://www.linkedin.com/in/sulav-baral/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex gap-2 items-center hover:text-foreground"
            >
              <SiLinkedin size={16} aria-hidden="true" /> LinkedIn
              <span className="sr-only"> {t.common.opensInNewTab}</span>
            </a>
            </div>
          </CardContent>
        </Card>
        <Card className="min-w-0 dark:bg-transparent">
          <CardHeader>
            <CardTitle className="text-lg leading-snug md:text-xl">{t.contact.formTitle}</CardTitle>
            <CardDescription className="text-sm leading-relaxed md:text-base">
              {t.contact.formDescription}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {available === false && (
              <p
                role="status"
                className="mb-6 rounded-lg border p-4 text-sm text-muted-foreground"
              >
                {t.contact.unavailableNotice}
              </p>
            )}
            <form ref={form} onSubmit={submit} className="space-y-5" noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm mb-2">
                    {t.contact.nameLabel}{" "}
                    <span className="text-muted-foreground">{t.contact.required}</span>
                  </label>
                  <Input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    value={data.name}
                    onChange={change}
                    maxLength={80}
                    required
                    disabled={pending}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {fieldError("name")}
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm mb-2">
                    {t.contact.emailFieldLabel}{" "}
                    <span className="text-muted-foreground">{t.contact.required}</span>
                  </label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={data.email}
                    onChange={change}
                    maxLength={254}
                    required
                    disabled={pending}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                  />
                  {fieldError("email")}
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-sm mb-2">
                  {t.contact.subjectLabel}{" "}
                  <span className="text-muted-foreground">{t.contact.required}</span>
                </label>
                <Input
                  id="contact-subject"
                  name="subject"
                  value={data.subject}
                  onChange={change}
                  maxLength={160}
                  required
                  disabled={pending}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? "subject-error" : undefined
                  }
                />
                {fieldError("subject")}
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm mb-2">
                  {t.contact.messageLabel}{" "}
                  <span className="text-muted-foreground">{t.contact.required}</span>
                </label>
                <Textarea
                  id="contact-message"
                  name="message"
                  value={data.message}
                  onChange={change}
                  minLength={20}
                  maxLength={5000}
                  rows={5}
                  required
                  disabled={pending}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? "message-error" : "message-hint"
                  }
                />
                <p
                  id="message-hint"
                  className="mt-2 text-xs text-muted-foreground"
                >
                  {t.contact.messageHint}
                </p>
                {fieldError("message")}
              </div>
              <div hidden aria-hidden="true">
                <label htmlFor="contact-website">{t.contact.honeypotLabel}</label>
                <input
                  id="contact-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={data.website}
                  onChange={change}
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {t.contact.privacyNoteBeforeLink}
                <Link
                  href="/privacy"
                  className="underline underline-offset-4 hover:text-accent-red"
                >
                  {t.contact.privacyLinkLabel}
                </Link>
                {t.contact.privacyNoteAfterLink}
              </p>
              {status && (
                <p
                  role={status.type === "error" ? "alert" : "status"}
                  className={`text-sm ${status.type === "error" ? "text-red-600 dark:text-red-400" : "text-green-700 dark:text-green-400"}`}
                >
                  {status.message}
                </p>
              )}
              <Button
                className="w-full bg-accent-red text-white hover:bg-accent-red/90"
                type="submit"
                disabled={pending || available !== true}
              >
                {pending ? (
                  <>
                    <Loader2
                      className="mr-2 size-4 animate-spin"
                      aria-hidden="true"
                    />
                    {t.contact.sending}
                  </>
                ) : available === null ? (
                  t.contact.checking
                ) : (
                  t.contact.submit
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </SectionWrapper>
  );
}
