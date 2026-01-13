
import { Medicine, Pharmacy } from './types';

export const MEDICINES: Medicine[] = [
  { id: '1', name: 'Paracetamol 500mg', category: 'Painkiller', description: 'Used to treat fever and mild to moderate pain.', commonPrice: 2.50 },
  { id: '2', name: 'Amoxicillin 250mg', category: 'Antibiotic', description: 'Used to treat bacterial infections.', commonPrice: 12.00 },
  { id: '3', name: 'Metformin 500mg', category: 'Diabetes', description: 'Used to control high blood sugar.', commonPrice: 8.50 },
  { id: '4', name: 'Loratadine 10mg', category: 'Allergy', description: 'Used to treat symptoms of allergies.', commonPrice: 5.00 },
];

export const PHARMACIES: Pharmacy[] = [
  {
    id: 'p1',
    name: 'City Health Pharmacy',
    address: '123 Main St, Central District',
    city: 'Colombo',
    phone: '+94 11 234 5678',
    whatsapp: '+94 77 123 4567',
    rating: 4.8,
    distance: 0.8,
    isOpen: true,
    deliveryAvailable: true,
    hours: '8:00 AM - 10:00 PM',
    image: 'https://picsum.photos/seed/p1/800/600',
    medicines: [
      { medicineId: '1', price: 2.30, inStock: true },
      { medicineId: '2', price: 11.50, inStock: true },
      { medicineId: '3', price: 8.00, inStock: false },
    ]
  },
  {
    id: 'p2',
    name: 'Lanka Meds',
    address: '45 Lotus Rd, Sea View Area',
    city: 'Colombo',
    phone: '+94 11 987 6543',
    whatsapp: '+94 77 987 6543',
    rating: 4.5,
    distance: 2.4,
    isOpen: true,
    deliveryAvailable: false,
    hours: '24 Hours',
    image: 'https://picsum.photos/seed/p2/800/600',
    medicines: [
      { medicineId: '1', price: 2.60, inStock: true },
      { medicineId: '2', price: 12.00, inStock: true },
      { medicineId: '3', price: 8.50, inStock: true },
    ]
  },
  {
    id: 'p3',
    name: 'CarePlus Wellness',
    address: '88 High St, Suburbia',
    city: 'Colombo',
    phone: '+94 11 555 1234',
    whatsapp: '+94 77 555 1234',
    rating: 4.2,
    distance: 5.1,
    isOpen: false,
    deliveryAvailable: true,
    hours: '9:00 AM - 8:00 PM',
    image: 'https://picsum.photos/seed/p3/800/600',
    medicines: [
      { medicineId: '1', price: 2.45, inStock: true },
      { medicineId: '2', price: 13.00, inStock: false },
      { medicineId: '4', price: 4.80, inStock: true },
    ]
  }
];
