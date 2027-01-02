import partition from "@/assets/homepage-story/partition.webp.asset.json";
import fitout from "@/assets/homepage-story/fitout.webp.asset.json";
import balustrade from "@/assets/homepage-story/balustrade.webp.asset.json";
import facade from "@/assets/homepage-story/facade.webp.asset.json";
import precisionFacade from "@/assets/homepage-story/uae-precision-facade.webp.asset.json";
import workshop from "@/assets/homepage-story/uae-workshop.webp.asset.json";
import glassDoorReference from "@/assets/blog/glass-door-reference.webp.asset.json";
import premiumArchitecturalGlass from "@/assets/blog/premium-architectural-glass-dubai.webp.asset.json";
import showerBathroom from "@/assets/service-gallery/shower-bathroom.webp.asset.json";
import showerEnclosure from "@/assets/service-gallery/shower-enclosure.webp.asset.json";
import balconyRailing from "@/assets/service-gallery/balcony-glass-railing.webp.asset.json";
import framelessGlassDoor from "@/assets/service-gallery/frameless-glass-door.webp.asset.json";
import restaurantFrontage from "@/assets/service-gallery/restaurant-glass-frontage.webp.asset.json";
import commercialFrontage from "@/assets/service-gallery/commercial-glass-frontage.webp.asset.json";
import officeRoofLight from "@/assets/service-gallery/office-roof-light.webp.asset.json";
import glazedAtrium from "@/assets/service-gallery/glazed-atrium.webp.asset.json";
import aluminiumFramedGlazing from "@/assets/service-gallery/aluminium-framed-glazing.webp.asset.json";
import aluminiumCladding from "@/assets/service-gallery/aluminium-cladding.webp.asset.json";
import glazingWorkshop from "@/assets/service-gallery/glazing-workshop.webp.asset.json";
import aluminiumSlidingDoors from "@/assets/service-gallery/aluminium-sliding-doors.webp.asset.json";
import waterfrontGlazing from "@/assets/service-gallery/waterfront-floor-to-ceiling-glazing.webp.asset.json";
import backlitMirror from "@/assets/service-gallery/backlit-bathroom-mirror.webp.asset.json";
import gymMirrors from "@/assets/service-gallery/gym-wall-mirrors.webp.asset.json";
import alQusaisPartition from "@/assets/service-gallery/alqusais-office-partition.webp.asset.json";
import dubaiMarinaRailing from "@/assets/service-gallery/dubai-marina-glass-railing.webp.asset.json";
import jvcBathroomGlass from "@/assets/service-gallery/jvc-bathroom-glass.webp.asset.json";
import sharjahGlazing from "@/assets/service-gallery/sharjah-commercial-glazing.webp.asset.json";

export interface PageGalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

function image(asset: { url: string }, alt: string, width: number, height: number): PageGalleryImage {
  return { src: asset.url, alt, width, height };
}

export const SERVICE_GALLERIES: Record<string, PageGalleryImage[]> = {
  "glass-partition-dubai": [
    image(partition, "Frameless glass meeting-room partition with black-framed doors", 1376, 768),
    image(fitout, "Full-height glass office partitions in a contemporary workplace", 1376, 768),
  ],
  "shower-glass-dubai": [
    image(showerBathroom, "Frameless glass shower enclosure beside a freestanding bath", 1024, 768),
    image(showerEnclosure, "Corner shower enclosure with clear glass and chrome fittings", 1200, 1600),
  ],
  "glass-railing-dubai": [
    image(balustrade, "Glass balustrade and handrail beside a modern staircase", 733, 488),
    image(balconyRailing, "Balcony glass railing with a stainless steel handrail", 1536, 1024),
  ],
  "glass-facade-dubai": [
    image(facade, "Blue reflective glass facade with aluminium curtain-wall framing", 1200, 1000),
    image(precisionFacade, "High-rise glass facade with vertical aluminium mullions", 2048, 2048),
  ],
  "glass-door-installation-dubai": [
    image(glassDoorReference, "Frameless commercial glass entrance with UAE flag manifestation", 1824, 1368),
    image(framelessGlassDoor, "Tall frameless glass door within a glazed interior wall", 1200, 1600),
  ],
  "glass-shopfront-dubai": [
    image(restaurantFrontage, "Glass-fronted restaurant enclosure with black aluminium framing", 1280, 960),
    image(commercialFrontage, "Commercial glass frontage with UAE flag manifestation", 1824, 1368),
  ],
  "skylight-installation-dubai": [
    image(officeRoofLight, "Glazed roof light above an office meeting room", 1280, 960),
    image(glazedAtrium, "Multi-storey glazed atrium with overhead daylight", 1280, 960),
  ],
  "aluminium-works-dubai": [
    image(aluminiumFramedGlazing, "Modern villa with aluminium-framed glazing and cladding", 1600, 912),
    image(aluminiumCladding, "Aluminium composite cladding being installed on a building facade", 1368, 1824),
  ],
  "aluminium-fabrication-dubai": [
    image(workshop, "Glass and aluminium workshop with fabrication benches", 2048, 2048),
    image(glazingWorkshop, "Glazing team assembling panels inside a workshop", 680, 514),
  ],
  "aluminium-doors-dubai": [
    image(aluminiumSlidingDoors, "Aluminium-framed sliding doors on a modern villa", 1024, 1024),
    image(premiumArchitecturalGlass, "Floor-to-ceiling sliding glass doors opening to a pool terrace", 1672, 941),
  ],
  "aluminium-windows-dubai": [
    image(aluminiumFramedGlazing, "Aluminium-framed floor-to-ceiling windows in a modern villa", 1600, 912),
    image(waterfrontGlazing, "Floor-to-ceiling glazing with waterfront views", 1080, 1080),
  ],
  "custom-mirrors-dubai": [
    image(backlitMirror, "Backlit bathroom mirror above a vanity", 900, 760),
    image(gymMirrors, "Full-wall gym mirrors behind exercise equipment", 1824, 1026),
  ],
};

export const LOCATION_GALLERIES: Record<string, PageGalleryImage[]> = {
  "glass-partition-al-qusais": [image(alQusaisPartition, "Glasser office glass partition project in Al Qusais", 1080, 1080)],
  "glass-partition-al-nahda": [image(partition, "Frameless glass meeting-room partition with black-framed doors", 1376, 768)],
  "glass-partition-deira": [image(glassDoorReference, "Frameless commercial glass entrance with UAE flag manifestation", 1824, 1368)],
  "glass-partition-business-bay": [image(fitout, "Full-height glass office partitions in a contemporary workplace", 1376, 768)],
  "glass-partition-dubai-marina": [image(dubaiMarinaRailing, "Glasser glass railing project in Dubai Marina beside a staircase", 1024, 768)],
  "glass-partition-jvc": [image(jvcBathroomGlass, "Glasser bathroom glass and mirror project in JVC", 1080, 1080)],
  "glass-partition-sharjah": [image(sharjahGlazing, "Glasser commercial glazing project in Sharjah", 1080, 1080)],
  "glass-partition-ajman": [image(fitout, "Full-height glass office partitions in a contemporary workplace", 1376, 768)],
};
