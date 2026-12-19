import heroWorkshopImg from '../assets/images/hero_campus_workshop_1797609850798.jpg';
import solarDehydratorImg from '../assets/images/spotlight_solar_dehydrator_1797609851113.jpg';
import waterSensorImg from '../assets/images/project_water_sensor_1797609852917.jpg';
import brailleReaderImg from '../assets/images/project_braille_reader_1797609851159.jpg';
import campusSoftwareImg from '../assets/images/project_campus_software_1797610227425.jpg';
import ricePackagingImg from '../assets/images/project_rice_packaging_1797610227736.jpg';
import folkZinesImg from '../assets/images/project_folk_zines_1797610228619.jpg';

export const PROJECT_IMAGES = {
  heroWorkshop: heroWorkshopImg,
  solarDehydrator: solarDehydratorImg,
  waterSensor: waterSensorImg,
  brailleReader: brailleReaderImg,
  campusSoftware: campusSoftwareImg,
  ricePackaging: ricePackagingImg,
  folkZines: folkZinesImg,
};

export const CATEGORY_IMAGES: Record<string, string> = {
  Engineering: solarDehydratorImg,
  Health: waterSensorImg,
  Education: brailleReaderImg,
  Software: campusSoftwareImg,
  Startups: ricePackagingImg,
  Arts: folkZinesImg,
};

const LEGACY_PATH_MAP: Record<string, string> = {
  '/src/assets/images/hero_campus_workshop_1797609850798.jpg': heroWorkshopImg,
  '/src/assets/images/spotlight_solar_dehydrator_1797609851113.jpg': solarDehydratorImg,
  '/src/assets/images/project_water_sensor_1797609852917.jpg': waterSensorImg,
  '/src/assets/images/project_braille_reader_1797609851159.jpg': brailleReaderImg,
  '/src/assets/images/project_campus_software_1797610227425.jpg': campusSoftwareImg,
  '/src/assets/images/project_rice_packaging_1797610227736.jpg': ricePackagingImg,
  '/src/assets/images/project_folk_zines_1797610228619.jpg': folkZinesImg,
};

export function resolveBundledImage(src: string | undefined, category?: string): string {
  if (src && LEGACY_PATH_MAP[src]) {
    return LEGACY_PATH_MAP[src];
  }
  if (!src) {
    return (category && CATEGORY_IMAGES[category]) || heroWorkshopImg;
  }
  return src;
}
