"use client";
import District from "@/components/shared/District";
import { useState } from "react";
import { address, locationData } from "@/config/site";
import { Arrow } from "@/components/shared/Editorial";
export default function Location() {
  const [message, setMessage] = useState("");
  return (
    <section id="location" className="forest pad">
      <div className="wrap split">
        <div>
          <small>02 / Find us</small>
          <h2>
            {locationData.village}, <em>{locationData.district}.</em>
          </h2>
          <p>
            {locationData.region}, {locationData.country}. The map shows the
            district. Location search is approximate until the exact coordinates
            are confirmed.
          </p>
          <div className="actions">
            <a
              className="btn"
              href={
                "https://www.google.com/maps/search/?api=1&query=" +
                encodeURIComponent(address)
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              Search Google Maps <Arrow />
            </a>
            <button
              className="btn glass"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(address);
                  setMessage("Address copied.");
                } catch {
                  setMessage("Copy manually — " + address);
                }
              }}
            >
              Copy address
            </button>
          </div>
          <p role="status">{message}</p>
        </div>
        <District />
      </div>
    </section>
  );
}
