// Photos on the Hobbies page, newest first.
// Put the image in public/photos/ and set "image" to "/photos/<file>".
// "href" is the Instagram post it links to.
// An entry without an image shows Instagram's own preview of the post instead.
export type Photo = { href: string; date: string; image?: string };

export const photos: Photo[] = [
  { href: "https://www.instagram.com/p/Dgl0OgGjZpx/", date: "Dec 5, 2026" },
  { href: "https://www.instagram.com/p/DfKx6bklTrF/", date: "Oct 31, 2026" },
  { href: "https://www.instagram.com/p/DfITO-2FdQQ/", date: "Oct 30, 2026" },
];
