import { useRef, useState, useId } from "react";
import { z } from "zod";
import { toast } from "sonner";

const schema = z
  .object({
    name: z.string().trim().min(2, "Please enter your full name").max(80),
    email: z.string().trim().email("Enter a valid email").max(160),
    phone: z
      .string()
      .trim()
      .min(6, "Enter a valid phone number")
      .max(20)
      .regex(/^[0-9+\-() ]+$/, "Digits and + - ( ) only"),
    purpose: z.enum(["stay", "celebration", "day-visit", "corporate"]),
    guests: z.coerce.number().int().min(1, "At least 1 guest").max(500, "Max 500 guests"),
    checkIn: z.string().min(1, "Choose a date"),
    checkOut: z.string().optional().or(z.literal("")),
    message: z.string().trim().max(1000).optional().or(z.literal("")),
  })
  .refine(
    (d) => !d.checkOut || d.checkOut >= d.checkIn,
    { path: ["checkOut"], message: "Check-out must be after check-in" },
  );

type FieldName = keyof z.infer<typeof schema>;
type FormErrors = Partial<Record<FieldName, string>>;

const fieldLabels: Record<FieldName, string> = {
  name: "Full Name",
  email: "Email",
  phone: "Phone",
  purpose: "Purpose",
  guests: "Guests",
  checkIn: "Check-in",
  checkOut: "Check-out",
  message: "Message",
};

export function BookingForm({ compact = false }: { compact?: boolean }) {
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const uid = useId();
  const fid = (name: FieldName) => `${uid}-${name}`;

  const focusField = (name: FieldName) => {
    const el = document.getElementById(fid(name)) as HTMLElement | null;
    if (el) {
      el.focus();
      el.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const fieldErrors: FormErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as FieldName;
        if (!fieldErrors[key]) fieldErrors[key] = issue.message;
      }
      setErrors(fieldErrors);
      toast.error("Please fix the highlighted fields");
      // Focus the error summary on next paint
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrors({});
    setSubmitting(true);
    // Static site: no backend. Simulate a graceful acknowledgement.
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      toast.success("Enquiry received. We'll be in touch within a day.");
      requestAnimationFrame(() => successRef.current?.focus());
    }, 700);
  };

  if (submitted) {
    return (
      <div className="border border-gold/40 bg-ivory/60 p-8 md:p-12 text-center">
        <span className="eyebrow eyebrow-line justify-center">Thank you</span>
        <h3
          ref={successRef}
          tabIndex={-1}
          className="mt-6 font-serif text-3xl md:text-4xl outline-none"
        >
          Your enquiry is with us.
        </h3>
        <p className="mt-4 text-muted-foreground max-w-md mx-auto">
          A member of our hospitality team will write back within one working day
          with availability, tariffs and a tailored proposal.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-8 text-[0.7rem] uppercase tracking-[0.3em] border-b border-forest-deep/40 pb-1 hover:text-gold hover:border-gold transition-colors"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const errorEntries = Object.entries(errors) as [FieldName, string][];

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      aria-label="Booking enquiry"
      className={`border border-border bg-card ${compact ? "p-6 md:p-8" : "p-6 md:p-10"} space-y-5`}
    >
      {errorEntries.length > 0 && (
        <div
          ref={summaryRef}
          role="alert"
          tabIndex={-1}
          aria-labelledby={`${uid}-summary-title`}
          className="border border-destructive/40 bg-destructive/5 p-4 outline-none focus:ring-2 focus:ring-gold"
        >
          <p
            id={`${uid}-summary-title`}
            className="text-[0.62rem] uppercase tracking-[0.28em] text-destructive font-medium"
          >
            Please fix the following {errorEntries.length}{" "}
            {errorEntries.length === 1 ? "field" : "fields"}
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            {errorEntries.map(([name, msg]) => (
              <li key={name}>
                <button
                  type="button"
                  onClick={() => focusField(name)}
                  className="text-destructive underline underline-offset-4 hover:text-destructive/80"
                >
                  {fieldLabels[name]}: {msg}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={fid("name")} label="Full Name" name="name" required error={errors.name} />
        <Field id={fid("email")} label="Email" name="email" type="email" required error={errors.email} />
        <Field id={fid("phone")} label="Phone" name="phone" type="tel" required error={errors.phone} />
        <SelectField
          id={fid("purpose")}
          label="Purpose"
          name="purpose"
          required
          error={errors.purpose}
          options={[
            { value: "stay", label: "Overnight Stay" },
            { value: "celebration", label: "Celebration / Wedding" },
            { value: "day-visit", label: "Day Visit" },
            { value: "corporate", label: "Corporate Offsite" },
          ]}
        />
        <Field
          id={fid("checkIn")}
          label="Check-in"
          name="checkIn"
          type="date"
          required
          error={errors.checkIn}
        />
        <Field
          id={fid("checkOut")}
          label="Check-out"
          name="checkOut"
          type="date"
          error={errors.checkOut}
        />
        <Field
          id={fid("guests")}
          label="Guests"
          name="guests"
          type="number"
          defaultValue="2"
          min={1}
          max={500}
          required
          error={errors.guests}
        />
      </div>
      <TextareaField
        id={fid("message")}
        label="Anything else we should know?"
        name="message"
        error={errors.message}
      />
      <button
        type="submit"
        disabled={submitting}
        className="btn-luxe-solid w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed"
        style={{ background: "var(--gold)", color: "var(--forest-deep)", borderColor: "var(--gold)" }}
      >
        {submitting ? "Sending…" : "Send Enquiry"}
      </button>
      <p className="text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground">
        We reply within one working day.
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  name,
  type = "text",
  required,
  error,
  defaultValue,
  min,
  max,
}: {
  id: string;
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  defaultValue?: string;
  min?: number;
  max?: number;
}) {
  const errId = `${id}-error`;
  return (
    <div className="flex flex-col gap-2 min-w-0">
      <label
        htmlFor={id}
        className="text-[0.62rem] uppercase tracking-[0.28em] text-forest-deep/80"
      >
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        defaultValue={defaultValue}
        min={min}
        max={max}
        aria-invalid={!!error}
        aria-required={required}
        aria-describedby={error ? errId : undefined}
        className={`w-full border-b bg-transparent py-3 px-1 text-sm font-sans outline-none transition-colors focus:border-gold focus-visible:ring-1 focus-visible:ring-gold/40 ${
          error ? "border-destructive" : "border-forest-deep/25"
        }`}
      />
      {error && (
        <span id={errId} className="text-xs text-destructive">
          {error}
        </span>
      )}
    </div>
  );
}

function SelectField({
  id,
  label,
  name,
  required,
  error,
  options,
}: {
  id: string;
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  options: { value: string; label: string }[];
}) {
  const errId = `${id}-error`;
  return (
    <div className="flex flex-col gap-2 min-w-0">
      <label
        htmlFor={id}
        className="text-[0.62rem] uppercase tracking-[0.28em] text-forest-deep/80"
      >
        {label}
        {required && <span className="text-gold"> *</span>}
      </label>
      <select
        id={id}
        name={name}
        defaultValue=""
        aria-invalid={!!error}
        aria-required={required}
        aria-describedby={error ? errId : undefined}
        className={`w-full border-b bg-transparent py-3 px-1 text-sm font-sans outline-none transition-colors focus:border-gold focus-visible:ring-1 focus-visible:ring-gold/40 ${
          error ? "border-destructive" : "border-forest-deep/25"
        }`}
      >
        <option value="" disabled>
          Select…
        </option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {error && (
        <span id={errId} className="text-xs text-destructive">
          {error}
        </span>
      )}
    </div>
  );
}

function TextareaField({
  id,
  label,
  name,
  error,
}: {
  id: string;
  label: string;
  name: string;
  error?: string;
}) {
  const errId = `${id}-error`;
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="text-[0.62rem] uppercase tracking-[0.28em] text-forest-deep/80"
      >
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        rows={4}
        maxLength={1000}
        aria-invalid={!!error}
        aria-describedby={error ? errId : undefined}
        className={`w-full border bg-transparent py-3 px-3 text-sm font-sans outline-none transition-colors focus:border-gold focus-visible:ring-1 focus-visible:ring-gold/40 ${
          error ? "border-destructive" : "border-forest-deep/25"
        }`}
      />
      {error && (
        <span id={errId} className="text-xs text-destructive">
          {error}
        </span>
      )}
    </div>
  );
}
