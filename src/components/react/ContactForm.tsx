import { useId, useState, type SubmitEvent } from "react";

type Labels = {
  name: string;
  email: string;
  message: string;
  submit: string;
  sending: string;
  requiredError: string;
  emailInvalidError: string;
  success: string;
  error: string;
};

interface Props {
  accessKey: string;
  toEmail: string;
  labels: Labels;
}

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;
type Status = "idle" | "sending" | "success" | "error";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Contact form posting to Web3Forms. Styling lives in ContactShell.astro (.cf-*). */
export default function ContactForm({ accessKey, toEmail, labels }: Props) {
  const uid = useId();
  const [values, setValues] = useState<Record<Field, string>>({ name: "", email: "", message: "" });
  const [botcheck, setBotcheck] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const update = (field: Field) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [field]: e.target.value }));

  const validate = () => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = labels.requiredError;
    if (!values.email.trim()) next.email = labels.requiredError;
    else if (!emailRegex.test(values.email.trim())) next.email = labels.emailInvalidError;
    if (!values.message.trim()) next.message = labels.requiredError;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("idle");
    if (!validate()) return;
    if (botcheck) return;
    if (!accessKey.trim()) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    const name = values.name.trim();
    const email = values.email.trim();

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          message: values.message.trim(),
          subject: `Portfolio contact from ${name}`,
          from_name: name,
          replyto: email,
          to: toEmail,
          botcheck: "",
        }),
      });
      const result = (await response.json()) as { success?: boolean };
      if (!response.ok || !result.success) {
        setStatus("error");
        return;
      }
      setStatus("success");
      window.setTimeout(() => setStatus((s) => (s === "success" ? "idle" : s)), 6000);
      setValues({ name: "", email: "", message: "" });
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  const field = (key: Field, label: string, type: "text" | "email" | "textarea", autoComplete?: string) => {
    const id = `${uid}-${key}`;
    const errorId = `${id}-error`;
    const common = {
      id,
      name: key,
      value: values[key],
      onChange: update(key),
      "aria-invalid": Boolean(errors[key]),
      "aria-describedby": errors[key] ? errorId : undefined,
      className: "cf-input",
      autoComplete,
    };
    return (
      <div className="cf-field">
        <label htmlFor={id} className="cf-label">
          {label}
        </label>
        {type === "textarea" ? <textarea rows={5} {...common} /> : <input type={type} {...common} />}
        {errors[key] && (
          <p id={errorId} className="cf-error">
            {errors[key]}
          </p>
        )}
      </div>
    );
  };

  return (
    <form className="cf" onSubmit={handleSubmit} noValidate>
      <input
        type="checkbox"
        name="botcheck"
        className="cf-honeypot"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
      />
      <div className="cf-row">
        {field("name", labels.name, "text", "name")}
        {field("email", labels.email, "email", "email")}
      </div>
      {field("message", labels.message, "textarea")}

      <div className="cf-actions">
        <button type="submit" className="btn btn--primary cf-submit" disabled={status === "sending"} data-status={status}>
          {status === "sending" ? labels.sending : labels.submit}
          {status === "sending" ? (
            <span className="cf-spinner" aria-hidden="true" />
          ) : status === "success" ? (
            <span className="cf-check" aria-hidden="true">
              ✓
            </span>
          ) : (
            <span className="arrow" aria-hidden="true">
              →
            </span>
          )}
        </button>
        <p className="cf-status" role="status" aria-live="polite" data-status={status}>
          {status === "success" ? labels.success : status === "error" ? labels.error : ""}
        </p>
      </div>
    </form>
  );
}
