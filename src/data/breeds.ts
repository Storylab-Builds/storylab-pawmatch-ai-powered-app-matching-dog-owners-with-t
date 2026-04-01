// PawMatch - Dog Breed Database

export type BreedCategory =
  | 'Sporting'
  | 'Herding'
  | 'Toy'
  | 'Working'
  | 'Terrier'
  | 'Hound'
  | 'Non-Sporting';

export type BreedSize = 'small' | 'medium' | 'large' | 'giant';
export type BreedEnergy = 'low' | 'medium' | 'high';

export interface BreedInfo {
  name: string;
  category: BreedCategory;
  typicalEnergy: BreedEnergy;
  typicalSize: BreedSize;
}

export const breeds: BreedInfo[] = [
  // Sporting
  { name: 'Golden Retriever', category: 'Sporting', typicalEnergy: 'high', typicalSize: 'large' },
  { name: 'Labrador Retriever', category: 'Sporting', typicalEnergy: 'high', typicalSize: 'large' },
  { name: 'Cocker Spaniel', category: 'Sporting', typicalEnergy: 'medium', typicalSize: 'medium' },
  { name: 'English Springer Spaniel', category: 'Sporting', typicalEnergy: 'high', typicalSize: 'medium' },
  { name: 'German Shorthaired Pointer', category: 'Sporting', typicalEnergy: 'high', typicalSize: 'large' },
  { name: 'Vizsla', category: 'Sporting', typicalEnergy: 'high', typicalSize: 'medium' },
  { name: 'Weimaraner', category: 'Sporting', typicalEnergy: 'high', typicalSize: 'large' },
  { name: 'Irish Setter', category: 'Sporting', typicalEnergy: 'high', typicalSize: 'large' },
  { name: 'Brittany', category: 'Sporting', typicalEnergy: 'high', typicalSize: 'medium' },

  // Herding
  { name: 'Border Collie', category: 'Herding', typicalEnergy: 'high', typicalSize: 'medium' },
  { name: 'Australian Shepherd', category: 'Herding', typicalEnergy: 'high', typicalSize: 'medium' },
  { name: 'German Shepherd', category: 'Herding', typicalEnergy: 'high', typicalSize: 'large' },
  { name: 'Shetland Sheepdog', category: 'Herding', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'Pembroke Welsh Corgi', category: 'Herding', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'Australian Cattle Dog', category: 'Herding', typicalEnergy: 'high', typicalSize: 'medium' },
  { name: 'Belgian Malinois', category: 'Herding', typicalEnergy: 'high', typicalSize: 'large' },
  { name: 'Collie', category: 'Herding', typicalEnergy: 'medium', typicalSize: 'large' },

  // Toy
  { name: 'Chihuahua', category: 'Toy', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'Pomeranian', category: 'Toy', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'Yorkshire Terrier', category: 'Toy', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'Shih Tzu', category: 'Toy', typicalEnergy: 'low', typicalSize: 'small' },
  { name: 'Cavalier King Charles Spaniel', category: 'Toy', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'Maltese', category: 'Toy', typicalEnergy: 'low', typicalSize: 'small' },
  { name: 'Pug', category: 'Toy', typicalEnergy: 'low', typicalSize: 'small' },
  { name: 'Havanese', category: 'Toy', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'Papillon', category: 'Toy', typicalEnergy: 'medium', typicalSize: 'small' },

  // Working
  { name: 'Siberian Husky', category: 'Working', typicalEnergy: 'high', typicalSize: 'medium' },
  { name: 'Boxer', category: 'Working', typicalEnergy: 'high', typicalSize: 'large' },
  { name: 'Rottweiler', category: 'Working', typicalEnergy: 'medium', typicalSize: 'large' },
  { name: 'Doberman Pinscher', category: 'Working', typicalEnergy: 'high', typicalSize: 'large' },
  { name: 'Great Dane', category: 'Working', typicalEnergy: 'medium', typicalSize: 'giant' },
  { name: 'Bernese Mountain Dog', category: 'Working', typicalEnergy: 'medium', typicalSize: 'giant' },
  { name: 'Saint Bernard', category: 'Working', typicalEnergy: 'low', typicalSize: 'giant' },
  { name: 'Newfoundland', category: 'Working', typicalEnergy: 'medium', typicalSize: 'giant' },
  { name: 'Akita', category: 'Working', typicalEnergy: 'medium', typicalSize: 'large' },
  { name: 'Great Pyrenees', category: 'Working', typicalEnergy: 'low', typicalSize: 'giant' },
  { name: 'Alaskan Malamute', category: 'Working', typicalEnergy: 'high', typicalSize: 'large' },

  // Terrier
  { name: 'Bull Terrier', category: 'Terrier', typicalEnergy: 'high', typicalSize: 'medium' },
  { name: 'Jack Russell Terrier', category: 'Terrier', typicalEnergy: 'high', typicalSize: 'small' },
  { name: 'Scottish Terrier', category: 'Terrier', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'West Highland White Terrier', category: 'Terrier', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'Airedale Terrier', category: 'Terrier', typicalEnergy: 'high', typicalSize: 'medium' },
  { name: 'Miniature Schnauzer', category: 'Terrier', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'Staffordshire Bull Terrier', category: 'Terrier', typicalEnergy: 'high', typicalSize: 'medium' },
  { name: 'Cairn Terrier', category: 'Terrier', typicalEnergy: 'medium', typicalSize: 'small' },

  // Hound
  { name: 'Beagle', category: 'Hound', typicalEnergy: 'high', typicalSize: 'medium' },
  { name: 'Dachshund', category: 'Hound', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'Basset Hound', category: 'Hound', typicalEnergy: 'low', typicalSize: 'medium' },
  { name: 'Greyhound', category: 'Hound', typicalEnergy: 'medium', typicalSize: 'large' },
  { name: 'Rhodesian Ridgeback', category: 'Hound', typicalEnergy: 'high', typicalSize: 'large' },
  { name: 'Whippet', category: 'Hound', typicalEnergy: 'medium', typicalSize: 'medium' },
  { name: 'Bloodhound', category: 'Hound', typicalEnergy: 'medium', typicalSize: 'large' },

  // Non-Sporting
  { name: 'French Bulldog', category: 'Non-Sporting', typicalEnergy: 'low', typicalSize: 'small' },
  { name: 'Bulldog', category: 'Non-Sporting', typicalEnergy: 'low', typicalSize: 'medium' },
  { name: 'Poodle (Standard)', category: 'Non-Sporting', typicalEnergy: 'medium', typicalSize: 'large' },
  { name: 'Poodle (Miniature)', category: 'Non-Sporting', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'Boston Terrier', category: 'Non-Sporting', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'Dalmatian', category: 'Non-Sporting', typicalEnergy: 'high', typicalSize: 'large' },
  { name: 'Bichon Frise', category: 'Non-Sporting', typicalEnergy: 'medium', typicalSize: 'small' },
  { name: 'Chow Chow', category: 'Non-Sporting', typicalEnergy: 'low', typicalSize: 'medium' },
  { name: 'Shiba Inu', category: 'Non-Sporting', typicalEnergy: 'medium', typicalSize: 'medium' },
];

export const breedCategories: BreedCategory[] = [
  'Sporting',
  'Herding',
  'Toy',
  'Working',
  'Terrier',
  'Hound',
  'Non-Sporting',
];

export const breedNames: string[] = breeds.map((b) => b.name);

export function getBreedInfo(name: string): BreedInfo | undefined {
  return breeds.find(
    (b) => b.name.toLowerCase() === name.toLowerCase()
  );
}

export function getBreedsByCategory(category: BreedCategory): BreedInfo[] {
  return breeds.filter((b) => b.category === category);
}
