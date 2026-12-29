"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { Arrow } from "@/components/shared/Editorial";
const categories = [
  "General enquiry",
  "Business and partnerships",
  "Products and services",
  "Careers",
  "Media and communications",
  "Other",
];
function Category() {
  const query = useSearchParams();
  const value =
    query.get("category") === "careers"
      ? "Careers"
      : query.get("category") === "business"
        ? categories[1]
        : categories[0];
  return (
    <select key={value} defaultValue={value} required>
      {categories.map((x) => (
        <option key={x}>{x}</option>
      ))}
    </select>
  );
}

export default function Enquiry() {
  const [status, setStatus] = useState("");
  return (
    <form
      className="enquiry"
      id="enquiry-form"
      autoComplete="off"
      onChange={() => setStatus("")}
      onSubmit={(e) => {
        e.preventDefault();
        const message = e.currentTarget.querySelector("textarea")!;
        if (!message.value.trim()) {
          message.focus();
          setStatus("Please enter a message.");
          return;
        }
        setStatus(
          "The required fields are complete. Nothing was sent or saved.",
        );
      }}
    >
      <h2>Send an enquiry</h2>
      <p className="note">
        Preview only. Sending is pending Resend configuration. Please use sample
        details.
      </p>
      <label>
        Full name *
        <input required pattern=".*\S.*" placeholder="Your full name" />
      </label>
      <label>
        Email address *
        <input
          type="email"
          required
          pattern="[^@ ]+@[^@ ]+[.][^@ ]+"
          placeholder="you@organisation.co.tz"
        />
      </label>
      <label>
        Telephone number
        <input type="tel" placeholder="+255" />
      </label>
      <label>
        Organisation (optional)
        <input placeholder="Company or institution" />
      </label>
      <label>
        Enquiry category *
        <Suspense
          fallback={
            <select disabled>
              <option>General enquiry</option>
            </select>
          }
        >
          <Category />
        </Suspense>
      </label>
      <label>
        Subject *
        <input
          required
          pattern=".*\S.*"
          placeholder="Brief topic of your message"
        />
      </label>
      <label className="wide">
        Message *
        <textarea
          required
          rows={4}
          placeholder="Share details about your enquiry…"
        />
      </label>

      <label className="consent wide">
        <input type="checkbox" required />I consent to Mpanzi Agrico processing
        my details to respond to this enquiry in accordance with the privacy
        policy.
      </label>
      <button className="btn">
        Check enquiry <Arrow />
      </button>
      <div className="wide" role="status">
        {status}
      </div>
    </form>
  );
}
