"use client";
import { useState } from "react";
export default function Newsletter() {
  const [checked, setChecked] = useState(false);
  return (
    <form
      id="newsletter"
      onSubmit={(e) => {
        e.preventDefault();
        setChecked(true);
      }}
      autoComplete="off"
    >
      <small>Newsletter</small>
      <h2>
        Fresh from <em>the fields</em>.
      </h2>
      <p>
        Seasonal notes, farm announcements and perspectives on Tanzanian
        agriculture.
      </p>
      <label htmlFor="subscriber">Email address</label>
      <div className="actions">
        <input
          id="subscriber"
          type="email"
          pattern="[^@ ]+@[^@ ]+[.][^@ ]+"
          required
          placeholder="you@organisation.co.tz"
          onChange={() => setChecked(false)}
        />
        <button className="btn">Check email</button>
      </div>
      <p className="note" role="status">
        {checked
          ? "Valid format. No subscription was created."
          : "Preview only. Sending is pending Resend configuration."}
      </p>
    </form>
  );
}
