"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import Link from "next/link";
import { Check, ArrowLeft, ArrowRight } from "lucide-react";
import { StepLine } from "@/components/brand/step-line";
import { services } from "@/content/services";
import { contactCopy } from "@/content/contact";
import { submitContact } from "./actions";
import {
  contactSchema,
  contactStepSchemas,
  fieldErrors,
  initialContactState,
  readContactForm,
  stepFieldNames,
} from "./schema";
import styles from "./contact.module.css";

const inputClass =
  "border-line bg-surface text-fg w-full rounded-2xl border px-5 py-4 outline-none transition-colors placeholder:text-muted/70 focus:border-accent focus-visible:outline-2";
const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export function ContactForm({
  initialService,
  initialTopic,
}: {
  initialService: string;
  initialTopic: string;
}) {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialContactState,
    "/contact",
  );
  const enhanced = useSyncExternalStore(
    subscribe,
    clientSnapshot,
    serverSnapshot,
  );
  const [step, setStep] = useState(0);
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.status !== "error" || !Object.keys(state.errors).length) return;
    const first = Object.keys(state.errors)[0]!;
    const targetStep = stepFieldNames.findIndex((fields) =>
      (fields as readonly string[]).includes(first),
    );
    const frame = requestAnimationFrame(() => {
      if (targetStep >= 0) setStep(targetStep);
      requestAnimationFrame(() =>
        formRef.current
          ?.querySelector<HTMLElement>(`[name="${first}"]`)
          ?.focus(),
      );
    });
    return () => cancelAnimationFrame(frame);
  }, [state]);

  const errors = { ...state.errors, ...localErrors };
  const fieldError = (name: string) => errors[name];
  const showErrors = (
    errorsToShow: Record<string, string>,
    targetStep: number,
  ) => {
    setLocalErrors(errorsToShow);
    setStep(targetStep);
    const first = Object.keys(errorsToShow)[0];
    if (first)
      requestAnimationFrame(() =>
        formRef.current
          ?.querySelector<HTMLElement>(`[name="${first}"]`)
          ?.focus(),
      );
  };
  const next = () => {
    if (!formRef.current) return;
    const result = contactStepSchemas[step]!.safeParse(
      readContactForm(new FormData(formRef.current)),
    );
    if (!result.success) {
      showErrors(fieldErrors(result.error), step);
      return;
    }
    setLocalErrors({});
    setStep((current) => Math.min(2, current + 1));
  };
  const submit = (event: FormEvent<HTMLFormElement>) => {
    if (!enhanced) return;
    const result = contactSchema.safeParse(
      readContactForm(new FormData(event.currentTarget)),
    );
    if (result.success) return;
    event.preventDefault();
    const nextErrors = fieldErrors(result.error);
    const first = Object.keys(nextErrors)[0]!;
    const targetStep = stepFieldNames.findIndex((fields) =>
      (fields as readonly string[]).includes(first),
    );
    showErrors(nextErrors, Math.max(0, targetStep));
  };
  const value = state.values;
  const selectedInterests =
    value?.interests ?? (initialService ? [initialService] : []);
  const topic = value?.topic || initialTopic;

  if (state.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`${styles.success} border-line bg-surface rounded-card border p-8 md:p-12`}
      >
        <span className="bg-accent text-accent-fg mb-8 grid size-16 place-items-center rounded-full">
          <Check aria-hidden="true" className="size-9" />
        </span>
        <h2 className="type-h2">{contactCopy.success.title}</h2>
        <p className="type-lead text-muted mt-5">{contactCopy.success.reply}</p>
        {state.delivery === "console" && (
          <p className="text-muted mt-4 text-sm">
            {contactCopy.success.preview}
          </p>
        )}
        <Link
          href="/work"
          className="text-accent mt-9 inline-flex items-center gap-2 font-semibold underline underline-offset-4"
        >
          {contactCopy.success.workLink}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div
        className="relative mb-10"
        role="progressbar"
        aria-valuenow={enhanced ? step + 1 : 3}
        aria-valuemin={1}
        aria-valuemax={3}
        aria-label={`${contactCopy.ui.step} ${enhanced ? step + 1 : 3} ${contactCopy.ui.of} 3`}
      >
        <StepLine className="text-line h-8 w-full" />
        <div
          className="absolute inset-0 transition-[clip-path] duration-500"
          style={{
            clipPath: `inset(0 ${enhanced ? 100 - ((step + 1) / 3) * 100 : 0}% 0 0)`,
          }}
        >
          <StepLine className="text-accent h-8 w-full" />
        </div>
        <ol className="mt-5 grid grid-cols-3 gap-2 text-xs font-semibold tracking-widest uppercase">
          {contactCopy.steps.map((label, index) => (
            <li
              key={label}
              className={
                index <= step || !enhanced ? "text-accent" : "text-muted"
              }
            >
              0{index + 1} {label}
            </li>
          ))}
        </ol>
      </div>
      <form
        ref={formRef}
        action={formAction}
        onSubmit={submit}
        noValidate
        className="space-y-10"
      >
        <input type="hidden" name="topic" defaultValue={topic} />
        <div
          aria-hidden="true"
          className="absolute top-auto -left-[10000px] size-px overflow-hidden"
        >
          <label>
            {contactCopy.ui.honeypot}
            <input
              name="website"
              autoComplete="off"
              tabIndex={-1}
              defaultValue={value?.website ?? ""}
            />
          </label>
        </div>
        <div
          role="alert"
          aria-live="assertive"
          className={
            state.message || Object.keys(localErrors).length
              ? "border-accent bg-surface-2 text-accent rounded-2xl border p-4"
              : "sr-only"
          }
        >
          {state.message ||
            (Object.keys(localErrors).length ? contactCopy.errors.summary : "")}
        </div>
        {topic && (
          <p className="border-line bg-surface-2 rounded-pill w-fit border px-4 py-2 text-sm">
            {contactCopy.ui.conversationTopic}{" "}
            <strong className="capitalize">{topic}</strong>
          </p>
        )}

        <fieldset hidden={enhanced && step !== 0} className="space-y-6">
          <legend className="type-h3 mb-7">{contactCopy.steps[0]}</legend>
          <div>
            <label htmlFor="contact-name" className="mb-2 block font-medium">
              {contactCopy.fields.name}
            </label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              defaultValue={value?.name ?? ""}
              aria-invalid={!!fieldError("name")}
              aria-describedby={
                fieldError("name") ? "contact-name-error" : undefined
              }
              className={inputClass}
            />
            {fieldError("name") && (
              <p id="contact-name-error" className="text-accent mt-2 text-sm">
                {fieldError("name")}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-2 block font-medium">
              {contactCopy.fields.email}
            </label>
            <input
              id="contact-email"
              type="email"
              name="email"
              autoComplete="email"
              required
              defaultValue={value?.email ?? ""}
              aria-invalid={!!fieldError("email")}
              aria-describedby={
                fieldError("email") ? "contact-email-error" : undefined
              }
              className={inputClass}
            />
            {fieldError("email") && (
              <p id="contact-email-error" className="text-accent mt-2 text-sm">
                {fieldError("email")}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="contact-company" className="mb-2 block font-medium">
              {contactCopy.fields.company}
            </label>
            <input
              id="contact-company"
              name="company"
              autoComplete="organization"
              defaultValue={value?.company ?? ""}
              aria-invalid={!!fieldError("company")}
              aria-describedby={
                fieldError("company") ? "contact-company-error" : undefined
              }
              className={inputClass}
            />
            {fieldError("company") && (
              <p
                id="contact-company-error"
                className="text-accent mt-2 text-sm"
              >
                {fieldError("company")}
              </p>
            )}
          </div>
        </fieldset>

        <fieldset hidden={enhanced && step !== 1} className="space-y-8">
          <legend className="type-h3 mb-7">{contactCopy.steps[1]}</legend>
          <div>
            <p id="interests-label" className="mb-3 font-medium">
              {contactCopy.fields.interests}
            </p>
            <div
              role="group"
              aria-labelledby="interests-label"
              aria-describedby={
                fieldError("interests") ? "contact-interests-error" : undefined
              }
              className="flex flex-wrap gap-2"
            >
              {services.map((service) => (
                <label key={service.slug} className="cursor-pointer">
                  <input
                    type="checkbox"
                    name="interests"
                    value={service.slug}
                    defaultChecked={selectedInterests.includes(service.slug)}
                    className="peer sr-only"
                  />
                  <span className="border-line bg-surface text-fg peer-checked:border-accent peer-checked:bg-accent peer-checked:text-accent-fg peer-focus-visible:outline-accent rounded-pill inline-block border px-4 py-3 text-sm transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
                    {service.title}
                  </span>
                </label>
              ))}
            </div>
            {fieldError("interests") && (
              <p
                id="contact-interests-error"
                className="text-accent mt-2 text-sm"
              >
                {fieldError("interests")}
              </p>
            )}
          </div>
          <div>
            <p id="budget-label" className="mb-3 font-medium">
              {contactCopy.fields.budget}
            </p>
            <div
              role="radiogroup"
              aria-labelledby="budget-label"
              aria-invalid={!!fieldError("budget")}
              aria-describedby={
                fieldError("budget") ? "contact-budget-error" : undefined
              }
              className="flex flex-wrap gap-2"
            >
              {contactCopy.budgets.map((budget) => (
                <label key={budget.value} className="cursor-pointer">
                  <input
                    type="radio"
                    name="budget"
                    value={budget.value}
                    defaultChecked={value?.budget === budget.value}
                    className="peer sr-only"
                  />
                  <span className="border-line bg-surface text-fg peer-checked:border-accent peer-checked:bg-accent peer-checked:text-accent-fg peer-focus-visible:outline-accent rounded-pill inline-block border px-4 py-3 text-sm transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
                    {budget.label}
                  </span>
                </label>
              ))}
            </div>
            {fieldError("budget") && (
              <p id="contact-budget-error" className="text-accent mt-2 text-sm">
                {fieldError("budget")}
              </p>
            )}
          </div>
        </fieldset>

        <fieldset hidden={enhanced && step !== 2} className="space-y-6">
          <legend className="type-h3 mb-7">{contactCopy.steps[2]}</legend>
          <div>
            <label htmlFor="contact-message" className="mb-2 block font-medium">
              {contactCopy.fields.message}
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={6}
              minLength={20}
              required
              defaultValue={value?.message ?? ""}
              aria-invalid={!!fieldError("message")}
              aria-describedby={
                fieldError("message") ? "contact-message-error" : undefined
              }
              className={inputClass}
            />
            {fieldError("message") && (
              <p
                id="contact-message-error"
                className="text-accent mt-2 text-sm"
              >
                {fieldError("message")}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="contact-timeline"
              className="mb-2 block font-medium"
            >
              {contactCopy.fields.timeline}
            </label>
            <select
              id="contact-timeline"
              name="timeline"
              required
              defaultValue={value?.timeline ?? ""}
              aria-invalid={!!fieldError("timeline")}
              aria-describedby={
                fieldError("timeline") ? "contact-timeline-error" : undefined
              }
              className={inputClass}
            >
              {contactCopy.timelines.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </select>
            {fieldError("timeline") && (
              <p
                id="contact-timeline-error"
                className="text-accent mt-2 text-sm"
              >
                {fieldError("timeline")}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="contact-source" className="mb-2 block font-medium">
              {contactCopy.fields.source}
            </label>
            <input
              id="contact-source"
              name="source"
              defaultValue={value?.source ?? ""}
              aria-invalid={!!fieldError("source")}
              aria-describedby={
                fieldError("source") ? "contact-source-error" : undefined
              }
              className={inputClass}
            />
            {fieldError("source") && (
              <p id="contact-source-error" className="text-accent mt-2 text-sm">
                {fieldError("source")}
              </p>
            )}
          </div>
        </fieldset>

        <div className="flex flex-wrap items-center justify-between gap-4">
          {enhanced && step > 0 ? (
            <button
              type="button"
              onClick={() => {
                setLocalErrors({});
                setStep((current) => current - 1);
              }}
              className="border-line rounded-pill inline-flex min-h-12 items-center gap-2 border px-5 font-medium"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />{" "}
              {contactCopy.ui.back}
            </button>
          ) : (
            <span />
          )}
          {enhanced && step < 2 ? (
            <button
              type="button"
              onClick={next}
              className="bg-accent text-accent-fg rounded-pill inline-flex min-h-12 items-center gap-2 px-6 font-semibold"
            >
              {contactCopy.ui.continue}{" "}
              <ArrowRight aria-hidden="true" className="size-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={pending}
              className="bg-accent text-accent-fg rounded-pill inline-flex min-h-12 items-center gap-2 px-6 font-semibold disabled:opacity-60"
            >
              {pending ? contactCopy.ui.sending : contactCopy.ui.send}{" "}
              <ArrowRight aria-hidden="true" className="size-4" />
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
