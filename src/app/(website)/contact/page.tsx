import { SectionNumber } from "@/components/animations/Counter";
import Link from "next/link";
import Enquiry from "@/features/contact/components/Enquiry";
import Location from "@/features/contact/components/Location";
import { Accordion } from "@/components/shared/Editorial";
import { address } from "@/config/site";
export const metadata = { title: "Contact Us — Mpanzi Agrico" };
const faq = [
  [
    "How to contact Mpanzi Agrico",
    "Our physical address is " +
      address +
      ". The enquiry form is available for local preview only.",
  ],
  [
    "Business partnerships",
    "Choose “Business and partnerships” and describe your organisation and the proposed collaboration.",
  ],
  [
    "Farm visits",
    "Please arrange a visit in advance so that the team can plan for availability and farm biosecurity. This preview cannot book visits.",
  ],
  [
    "Employment opportunities",
    "Select “Careers” to preview a career enquiry. Applications and CV uploads are unavailable.",
  ],
  [
    "Newsletter subscriptions",
    "The homepage includes a preview of Fresh from the fields. Subscriptions are not yet open.",
  ],
];
export default function ContactPage() {
  return (
    <>
      <section className="contact-hero" data-landscape>
        <div className="wrap">
          <small>Contact • Mkuranga, Tanzania</small>
          <h1>
            Let’s start
            <br />
            <em>
              a <span className="conversation">conversation</span>
            </em>
            .
          </h1>
        </div>
      </section>
      <section className="paper pad">
        <div className="wrap split contact-grid">
          <div>
            <small>01 / Reach us directly</small>
            <p>
              Whether you are exploring agricultural partnerships, farm visits
              or career opportunities, our team in Mkuranga welcomes your
              interest.
            </p>
            <address>
              <b>Physical location</b>
              {address}
            </address>
            <Link className="text-link" href="#location">
              Find us on the map ↓
            </Link>
          </div>
          <Enquiry />
        </div>
      </section>
      <div data-landscape className="opening" />
      <Location />
      <section className="pad paper">
        <div className="wrap faq">
          <small>
            <SectionNumber value={3} /> / FAQ
          </small>
          <h2>
            Common <em>questions</em>.
          </h2>
          <Accordion items={faq} />
        </div>
      </section>
    </>
  );
}
