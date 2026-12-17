// Photos in the moving strip on the Hobbies page (left to right = first to last).
// Each image lives in public/photos/ and links to its Instagram post.
// To add one: save the image into public/photos/, then add a line here.
export type Photo = { file: string; href: string; label: string; w: number; h: number };

export const photos: Photo[] = [];
