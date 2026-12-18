import about from "../../public/photos/about.jpg";
import adventure from "../../public/photos/adventure.jpg";
import africa from "../../public/photos/africa.jpg";
import americas from "../../public/photos/americas.jpg";
import asia from "../../public/photos/asia.jpg";
import band from "../../public/photos/band.jpg";
import culture from "../../public/photos/culture.jpg";
import europe from "../../public/photos/europe.jpg";
import flight from "../../public/photos/flight.jpg";
import footer from "../../public/photos/footer.jpg";
import hero from "../../public/photos/hero.jpg";
import hotel from "../../public/photos/hotel.jpg";
import islands from "../../public/photos/islands.jpg";
import luxury from "../../public/photos/luxury.jpg";
import middleEast from "../../public/photos/middle-east.jpg";
import planning from "../../public/photos/planning.jpg";
import visa from "../../public/photos/visa.jpg";
import wellness from "../../public/photos/wellness.jpg";

/**
 * Placeholder photos: free-licence Unsplash images (see public/photos/CREDITS.md), until
 * Terravana sends its own. Phase 8 moves photos to Cloudinary and Admin.
 */
export const PHOTOS = { hero, about, band, footer };

export const SERVICE_PHOTOS: Record<string, { src: typeof hero; alt: string }> = {
  "flight-booking": { src: flight, alt: "An aeroplane wing at sunset, seen through a cabin window" },
  "hotel-reservations": { src: hotel, alt: "An infinity pool at a seaside hotel" },
  "visa-processing": { src: visa, alt: "A passport and boarding pass ready for travel" },
  "travel-planning": { src: planning, alt: "Planning a trip over a map with a passport and camera" },
};

export const DESTINATION_PHOTOS: Record<string, { src: typeof hero; alt: string }> = {
  africa: { src: africa, alt: "A freestanding bath on a lodge deck overlooking the bush" },
  europe: { src: europe, alt: "White houses and blue domes above the sea in Santorini" },
  "middle-east": { src: middleEast, alt: "The Dubai skyline at sunset" },
  "island-destinations": { src: islands, alt: "Turquoise water and granite rocks on a tropical beach" },
  asia: { src: asia, alt: "A temple on a lake in Bali, with mountains behind" },
  "the-americas": { src: americas, alt: "Machu Picchu under its mountain peak" },
};

export const EXPERIENCE_PHOTOS: Record<string, { src: typeof hero; alt: string }> = {
  "luxury-getaways": { src: luxury, alt: "A villa terrace with an infinity pool over the sea" },
  "wellness-retreats": { src: wellness, alt: "A swimmer resting at the edge of an infinity pool facing the ocean" },
  "cultural-escapes": { src: culture, alt: "Colourful spices and textiles in a market" },
  "adventure-experiences": { src: adventure, alt: "Hot-air balloons over the valleys of Cappadocia" },
};
