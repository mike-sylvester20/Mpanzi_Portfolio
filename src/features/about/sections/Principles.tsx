import { Accordion, Photo } from "@/components/shared/Editorial";
const values = [
  [
    "Stewardship of the land",
    "Conserve soil, rotate crops and measure water use to protect the fertility of the land for future generations.",
  ],
  [
    "Respectful animal care",
    "Give cattle access to open pasture and clean water, with calm handling and attentive care.",
  ],
  [
    "Practical innovation",
    "Choose reliable field equipment, plan irrigation and keep clear farm records.",
  ],
  [
    "Shared community growth",
    "Support fair local employment, skills transfer and transparent relationships in Mkuranga.",
  ],
];
export default function Principles() {
  return (
    <>
      <section className="mission forest">
        <div>
          <small>02 / Our mission</small>
          <h2>
            To cultivate <em>resilient</em> crops and healthy livestock through
            responsible Tanzanian agriculture.
          </h2>
          <p>
            Combine hands-on field care with practical planning to serve local
            markets reliably.
          </p>
        </div>
        <div>
          <small>03 / Our vision</small>
          <h2>
            A benchmark for <em>thoughtful</em>, progressive agribusiness in
            East Africa.
          </h2>
          <p>
            A future where care for the environment, modern agronomy and
            community opportunity grow side by side.
          </p>
        </div>
      </section>
      <section className="paper pad">
        <div className="wrap split values">
          <div>
            <small>04 / Our values</small>
            <h2>
              Our <em>principles</em>.
            </h2>

            <div className="photo">
              <Photo
                name="agriculture/crops"
                alt="Young crops in cultivated rows"
              />
            </div>
          </div>
          <Accordion items={values} />
        </div>
      </section>
    </>
  );
}
