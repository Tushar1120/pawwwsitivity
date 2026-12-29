export type Role = "parent" | "friend" | "care" | "business";
export type Species = "dog" | "cat" | "bird" | "rabbit" | "fish" | "other";
export type Area = { id: number; name: string };
export type Person = { id: string; name: string; role: Role; photo: string | null; area: string | null };
export type PetCard = { id: string; name: string; kind: "pet" | "street"; species: Species; breed: string | null; photo: string | null; mine: boolean; area: string | null };
export type Care = Record<string, string | number | boolean | null>;
export type Pet = PetCard & {
  bio: string | null; sex: string | null; born_on: string | null; size: string | null; temperament: string[]; good_with: string[];
  area_id: number | null; owner: Person | null; care: Care | null; friends: Person[]; posts: Thumb[];
};
export type Thumb = { id: string; photo: string };
export type Post = { id: string; caption: string | null; photos: string[]; at: string; author: Person; mine: boolean; pets: PetCard[]; likes: number; liked: boolean; comments: number };
export type Comment = { id: string; body: string; at: string; author: Person; can_delete: boolean };
export type Listing = {
  id: string; kind: "vet" | "shop" | "care"; name: string; about: string | null; services: string[]; hours: string | null; photo: string | null;
  area: string; area_id: number; status: "pending" | "approved" | "rejected"; checked_note: string | null; checked_at: string | null; mine: boolean;
  phone?: string; whatsapp?: boolean; address?: string | null; asked?: boolean; views?: number;
  enquiries?: { id: string; from: Person; message: string; phone: string; status: "new" | "answered"; at: string; pet: PetCard | null }[];
};
export type ActiveMe = {
  status: "active"; id: string; name: string; role: Role; bio: string | null; photo: string | null; area_id: number; area: string;
  is_admin: boolean; member_no: number; lifetime_free: boolean; nearby_visible: boolean; tour_done: boolean; has_location: boolean; unread: number;
  pets: (PetCard & { care: Care | null })[]; listings: { id: string; name: string; status: Listing["status"] }[];
};
export type Me = ActiveMe | { status: "new"; invite_required: boolean } | { status: "suspended" } | { status: "deleting"; until: string };
export type Spot = { id: string; landmark: string; note: string | null; filled_at: string | null; status: string };
export type Near = { area: string; area_id: number; has_location: boolean; around: Partial<Record<Species, number | null>> | null; counts: Partial<Record<Species, number>>; street_count: number; pets: PetCard[]; street: PetCard[]; people: Person[]; spots: Spot[] };
