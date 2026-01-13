
export interface Medicine {
  id: string;
  name: string;
  category: string;
  description: string;
  commonPrice: number;
}

export interface Pharmacy {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string;
  whatsapp: string;
  rating: number;
  distance: number; // in km
  isOpen: boolean;
  deliveryAvailable: boolean;
  medicines: {
    medicineId: string;
    price: number;
    inStock: boolean;
  }[];
  hours: string;
  image: string;
}

export interface SearchFilters {
  distance: number;
  openNow: boolean;
  delivery: boolean;
}
