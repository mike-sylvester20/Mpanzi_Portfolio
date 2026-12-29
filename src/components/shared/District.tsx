import { locationData } from "@/config/site";
export default function District() {
  return (
    <figure>
      <svg
        className="district"
        viewBox="0 0 720 520"
        role="img"
        aria-label="Mkuranga District highlighted on the coast of Tanzania"
      >
        <image href={locationData.districtMap} width="720" height="520" />
        <g textAnchor="middle" fill="#cee1ce" fontSize="20">
          <text x="145" y="226">
            Kisarawe
          </text>
          <text x="250" y="465">
            Rufiji
          </text>
          <text x="370" y="93">
            Ilala
          </text>
          <text x="520" y="135">
            Temeke
          </text>
          <text x="608" y="319" fontStyle="italic">
            Indian Ocean
          </text>
          <text x="382" y="287" fontSize="25" fill="white" fontWeight="600">
            {locationData.district}
          </text>
        </g>
      </svg>
      <figcaption>
        Districts adapted from Tanzania NBS / UN OCHA ROSA via geoBoundaries ·{" "}
        <a href="https://creativecommons.org/licenses/by/3.0/igo/">
          CC BY 3.0 IGO
        </a>
      </figcaption>
    </figure>
  );
}
