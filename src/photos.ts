// Photos in the moving strip on the Hobbies page (left to right = first to last).
// Each image lives in public/photos/ and links to its Instagram post.
// To add one: save the image into public/photos/, then add a line here.
export type Photo = { file: string; href: string; label: string; w: number; h: number };

export const photos: Photo[] = [
  { file: "flowers.jpg", href: "https://www.instagram.com/p/Ddj6CtrFeJ0/", label: "Flowers", w: 896, h: 1200 },
  { file: "guitar.jpg", href: "https://www.instagram.com/p/DXSdQsEldc9/", label: "Guitar", w: 435, h: 598 },
  { file: "tea.jpg", href: "https://www.instagram.com/p/DZ1Z0ZoAfPs/", label: "Tea", w: 1200, h: 1200 },
  { file: "dusk.jpg", href: "https://www.instagram.com/p/DeqZR11Db2a/", label: "Dusk", w: 923, h: 1200 },
  { file: "omurice.jpg", href: "https://www.instagram.com/p/DUdlGGqjSQe/", label: "Omurice", w: 874, h: 1200 },
  { file: "ej.jpg", href: "https://www.instagram.com/p/DJxuJ32NnN5/", label: "EJ", w: 678, h: 887 },
  { file: "trumpet.jpg", href: "https://www.instagram.com/p/DKU5bAItjZ5/", label: "Trumpet", w: 1032, h: 1373 },
  { file: "warhol.jpg", href: "https://www.instagram.com/p/DcLeUcyB73N/", label: "Warhol", w: 909, h: 1200 },
  { file: "sculpture.jpg", href: "https://www.instagram.com/p/DMuJCmotNI5/", label: "Sculpture", w: 1200, h: 900 },
  { file: "lunch.jpg", href: "https://www.instagram.com/p/DLDIoGrsRZO/", label: "Lunch", w: 910, h: 1200 },
  { file: "303.jpg", href: "https://www.instagram.com/p/DJWfa6zNH9r/", label: "303", w: 783, h: 1044 },
  { file: "nails.jpg", href: "https://www.instagram.com/p/DLncHXkSmTr/", label: "Nails", w: 900, h: 1200 },
  { file: "park.jpg", href: "https://www.instagram.com/p/DJ0jhwKN4SJ/", label: "Park", w: 1200, h: 900 },
];
