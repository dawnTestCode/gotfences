"use client";

import { useState } from "react";

export default function QuoteFormV2() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    const data = {
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      address: formData.get("address") as string,
      fenceType: formData.get("fence-type") as string,
      footage: formData.get("footage") as string,
      details: formData.get("details") as string,
    };

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.error || "Failed to submit");
      }

      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong");
    }
  }

  return (
    <section className="gf3-section gf3-quote" id="quote">
      <div className="gf3-wrap">
        <div className="gf3-center">
          <span className="gf3-eyebrow gf3-eyebrow-dark">Get Started</span>
          <h2>Request Your Free Estimate</h2>
          <p>Fill out the form below and we&apos;ll call to schedule a walk of the property.</p>
        </div>

        <div className="gf3-form-card">
          {status === "success" ? (
            <div className="gf3-form-success">
              <h3>Thank you!</h3>
              <p>We received your request and will call you soon to schedule a site visit.</p>
              <button type="button" className="gf3-pill gf3-pill-dark" onClick={() => setStatus("idle")}>
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="gf3-form-grid">
                <div className="gf3-field">
                  <label htmlFor="gf3-name">Full Name</label>
                  <input type="text" id="gf3-name" name="name" placeholder="Jane Rancher" required />
                </div>
                <div className="gf3-field">
                  <label htmlFor="gf3-phone">Phone Number</label>
                  <input type="tel" id="gf3-phone" name="phone" placeholder="(555) 555-0123" required />
                </div>
                <div className="gf3-field">
                  <label htmlFor="gf3-address">Property Address</label>
                  <input type="text" id="gf3-address" name="address" placeholder="Street address & city" />
                </div>
                <div className="gf3-field">
                  <label htmlFor="gf3-fence-type">Fence Type</label>
                  <select id="gf3-fence-type" name="fence-type" defaultValue="">
                    <option value="">Choose one...</option>
                    <option>Vinyl Fencing</option>
                    <option>Rail Fencing</option>
                    <option>Hog &amp; Livestock Wire</option>
                    <option>Livestock Containment</option>
                    <option>Electric / Hot Wire</option>
                    <option>Privacy Fencing</option>
                    <option>Repair &amp; Replace</option>
                    <option>Not Sure Yet</option>
                  </select>
                </div>
                <div className="gf3-field gf3-field-full">
                  <label htmlFor="gf3-footage">Approx. Linear Footage (if known)</label>
                  <input type="text" id="gf3-footage" name="footage" placeholder="e.g. 400 ft, or leave blank" />
                </div>
                <div className="gf3-field gf3-field-full">
                  <label htmlFor="gf3-details">Tell Us About The Job</label>
                  <textarea
                    id="gf3-details"
                    name="details"
                    placeholder="What animals (if any), terrain, gates needed, timeline..."
                  ></textarea>
                </div>
              </div>
              {status === "error" && <p className="gf3-form-error">{errorMessage}</p>}
              <div className="gf3-form-submit">
                <button type="submit" className="gf3-pill gf3-pill-gold" disabled={status === "submitting"}>
                  {status === "submitting" ? "Submitting..." : "Request My Free Estimate"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
