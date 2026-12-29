export const locationData = {
  village: "Nyangunguti Village",
  district: "Mkuranga",
  region: "Coast Region",
  country: "Tanzania",
  countryId: "834",
  districtMap: "/geography/mkuranga.svg",
  farmCoordinates: null as { latitude: number; longitude: number } | null,
};
export const address = [
  locationData.village,
  locationData.district + " District",
  locationData.region,
  locationData.country,
].join(", ");
export const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Activities", "/#activities"],
  ["Careers", "/#careers"],
  ["Insights", "/#insights"],
  ["Get in Touch", "/contact"],
] as const;
