export const areas = [
  {
    id: "crop-production",
    title: "Crop Production",
    image: "agriculture/crops",
    detail: "agriculture/soil",
    summary:
      "Seasonal cultivation starts with healthy soil, careful irrigation and a plan for harvest.",
    body: "A crop’s season begins before the first seed goes into the ground. Soil condition and the timing of the rains guide decisions about planting and the work ahead.",
    themes: [
      "Preparing soil for healthy roots",
      "Matching planting to seasonal rainfall",
      "Planning labour and timing for harvest",
    ],
  },
  {
    id: "livestock-farming",
    title: "Livestock Farming",
    image: "livestock/cattle",
    detail: "home/meadow",
    summary:
      "Cattle need space to graze, clean water and close attention to the health of each animal.",
    body: "The needs of cattle change as the pasture changes. Watching grass cover and the condition of the herd helps guide decisions about grazing, water and daily care.",
    themes: [
      "Pasture condition and grazing space",
      "Reliable access to clean water",
      "Calm handling and close observation",
    ],
  },
  {
    id: "agricultural-operations",
    title: "Agricultural Operations",
    image: "agriculture/tractor",
    detail: "agriculture/drip",
    summary:
      "Planning water use, maintaining equipment and coordinating field work keep each growing cycle on track.",
    body: "Field work depends on timing. Irrigation needs, equipment availability and the people needed for each task all shape the order of work across the farm.",
    themes: [
      "Coordinating irrigation with crop needs",
      "Preparing equipment for field work",
      "Planning tasks across the team",
    ],
  },
] as const;
