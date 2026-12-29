import type { Business } from "@/data/businesses.type";
import {
  webDevelopment, fancyStore, xerox, restaurant, pharmacy,
  dentist, hospitals, hotels, homeServices, realEstate, electricians,
  education, banksAndFinance, beautyAndSalons, clothing, grocery,
  transport, fitness, agriculture, government, placesOfWorship
} from "@/data";

export const businesses: Business[] = [
    ...webDevelopment,
    ...fancyStore,
    ...xerox,
    ...restaurant,
    ...pharmacy,
    ...dentist,
    ...hospitals,
    ...hotels,
    ...homeServices,
    ...realEstate,
    ...electricians,
    ...education,
    ...banksAndFinance,
    ...beautyAndSalons,
    ...clothing,
    ...grocery,
    ...transport,
    ...fitness,
    ...agriculture,
    ...government,
    ...placesOfWorship,
];
