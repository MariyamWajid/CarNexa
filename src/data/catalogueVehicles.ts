import type { ImageSourcePropType } from 'react-native';

export type CatalogueVehicle = {
  id: string;
  name: string;
  year: number;
  body: 'Sedan' | 'Hatchback' | 'SUV';
  fuel: 'Petrol' | 'Hybrid';
  transmission: 'Automatic' | 'Manual';
  price: number;
  image: ImageSourcePropType;
  note?: string;
};

export const catalogueVehicles: CatalogueVehicle[] = [
  {
    id: 'toyota-corolla-altis-16-x',
    name: 'Toyota Corolla Altis 1.6 X',
    year: 2026,
    body: 'Sedan',
    fuel: 'Petrol',
    transmission: 'Automatic',
    price: 5969000,
    image: require('../../assets/images/Toyota Corolla Altis11.png'),
  },
  {
    id: 'honda-civic-rs-15l',
    name: 'Honda Civic RS 1.5L',
    year: 2026,
    body: 'Sedan',
    fuel: 'Petrol',
    transmission: 'Automatic',
    price: 9899000,
    image: require('../../assets/images/Honda Civic RS11.png'),
  },
  {
    id: 'suzuki-alto-vxl-ags',
    name: 'Suzuki Alto VXL AGS',
    year: 2026,
    body: 'Hatchback',
    fuel: 'Petrol',
    transmission: 'Automatic',
    price: 3045000,
    image: require('../../assets/images/Suzuki Alto11.png'),
  },
  {
    id: 'corolla-cross-18-hev',
    name: 'Corolla Cross 1.8 HEV',
    year: 2026,
    body: 'SUV',
    fuel: 'Hybrid',
    transmission: 'Automatic',
    price: 9399000,
    image: require('../../assets/images/Corolla Cross11.png'),
    note: 'Safety Data: Partial',
  },
];