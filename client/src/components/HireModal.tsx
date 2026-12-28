import { useState, type RefObject } from "react";
import { X } from "lucide-react";
import resume from "../assets/resume.pdf";
import { socialLinks } from "../data";

export default function HireModal({
  dialog,
}: {
  dialog: RefObject<HTMLDialogElement | null>;
}) {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (Object.values(data).some(v => !String(v).trim()))
      return setStatus("Please fill in each field.");
    setLoading(true);
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) {
        setStatus(result.message || "Message failed. Please try email.");
        return;
      }
      setStatus("Message sent. Thank you!");
      form.reset();
    } catch {
      setStatus("Could not send. Please try again or use email.");
    } finally {
      setLoading(false);
    }
  }
  return (
    <dialog
      ref={dialog}
      className="contact-dialog"
      aria-labelledby="hire-title"
      onClose={() => setStatus("")}
    >
      <div className="bar">
        <div>
          <small className="modal-kicker">A direct line to Ayan</small>
          <h3 id="hire-title">Tell me about your idea.</h3>
        </div>
        <button
          className="close"
          aria-label="Close contact"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
      </div>
      <p className="modal-intro">Whether it's an internship, a project or a question, I'd like to hear from you.</p>
      <form onSubmit={submit}>
        <fieldset disabled={loading}>
          <label>
            Name
            <input name="name" autoComplete="name" placeholder="Your name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
          </label>
          <label className="message-field">
            Message
            <textarea rows={4} name="message" placeholder="What are you working on?" required />
          </label>
          <button className="pill">
            {loading ? "Sending…" : "Send message ↗"}
          </button>
        </fieldset>
        <div role="status">{status}</div>
      </form>
      <div className="actions">
        {socialLinks.slice(1).map(s => (
          <a key={s.label} href={s.url}>
            {s.label} ↗
          </a>
        ))}
        <a href={resume} download>
          Download résumé
        </a>
      </div>
    </dialog>
  );
}
