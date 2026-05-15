"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, CheckCircle2, AlertCircle, Send } from "lucide-react";
import { useTranslations } from "next-intl";
import { z } from "zod";
import { Field, Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const t = useTranslations("contact.form");
  const [status, setStatus] = useState<Status>("idle");

  // Locale-aware schema (uses translated error messages)
  const schema = z.object({
    name: z.string().min(2, t("errors.name")).max(120),
    email: z.string().email(t("errors.email")).max(160),
    phone: z.string().min(7, t("errors.phone")).max(40),
    subject: z.string().min(3, t("errors.subject")).max(200),
    message: z.string().min(10, t("errors.message")).max(2000),
    website: z.string().max(0).optional(),
  });

  type FormValues = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    mode: "onTouched",
  });

  async function onSubmit(data: FormValues) {
    if (data.website) return; // honeypot — bot detected, silently noop
    setStatus("submitting");
    try {
      // TODO: replace with actual API once backend is wired
      // const res = await fetch("/api/contact", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify(data),
      // });
      // if (!res.ok) throw new Error("submit_failed");
      await new Promise((r) => setTimeout(r, 900));
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-5"
    >
      {/* Honeypot — hidden from users, but bots fill it */}
      <div className="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label={t("name")}
          htmlFor="name"
          required
          error={errors.name?.message}
        >
          <Input
            id="name"
            type="text"
            autoComplete="name"
            placeholder={t("namePlaceholder")}
            aria-invalid={!!errors.name}
            {...register("name")}
          />
        </Field>
        <Field
          label={t("email")}
          htmlFor="email"
          required
          error={errors.email?.message}
        >
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder={t("emailPlaceholder")}
            aria-invalid={!!errors.email}
            {...register("email")}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label={t("phone")}
          htmlFor="phone"
          required
          error={errors.phone?.message}
        >
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder={t("phonePlaceholder")}
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
        </Field>
        <Field
          label={t("subject")}
          htmlFor="subject"
          required
          error={errors.subject?.message}
        >
          <Input
            id="subject"
            type="text"
            placeholder={t("subjectPlaceholder")}
            aria-invalid={!!errors.subject}
            {...register("subject")}
          />
        </Field>
      </div>

      <Field
        label={t("message")}
        htmlFor="message"
        required
        error={errors.message?.message}
      >
        <Textarea
          id="message"
          rows={6}
          placeholder={t("messagePlaceholder")}
          aria-invalid={!!errors.message}
          {...register("message")}
        />
      </Field>

      {status === "success" && (
        <div className="flex items-start gap-2.5 rounded-md border border-sindoro-300/40 bg-sindoro-50 p-4 text-sm text-sindoro-700">
          <CheckCircle2
            className="mt-0.5 h-4 w-4 flex-shrink-0"
            aria-hidden
          />
          <p>{t("success")}</p>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-start gap-2.5 rounded-md border border-terracotta-300/40 bg-terracotta-50 p-4 text-sm text-terracotta-700">
          <AlertCircle
            className="mt-0.5 h-4 w-4 flex-shrink-0"
            aria-hidden
          />
          <p>{t("error")}</p>
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        disabled={status === "submitting"}
        className="w-full sm:w-auto"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            {t("submitting")}
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden />
            {t("submit")}
          </>
        )}
      </Button>
    </form>
  );
}
