// Photos for the floating gallery on the Hobbies page.
// Save images from Instagram (@catraisonne) into public/photos/ and list them here.
// They float around the section; each one links to the Instagram post (or the profile).
export type GalleryPhoto = { src: string; alt: string; post?: string; place?: string; date?: string };

export const gallery: GalleryPhoto[] = [];
