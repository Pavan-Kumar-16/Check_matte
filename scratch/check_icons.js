import * as Lucide from 'lucide-react';

const iconsToCheck = [
  'Mic', 'DoorOpen', 'Brain', 'Search', 'Swords', 'Trophy',
  'Crown', 'Instagram', 'Menu', 'X', 'Users', 'Ghost', 'Shield', 'Heart', 'Target', 'Sparkle'
];

iconsToCheck.forEach(icon => {
  if (Lucide[icon]) {
    console.log(`${icon}: OK`);
  } else {
    console.log(`${icon}: MISSING`);
  }
});
