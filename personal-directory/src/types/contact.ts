export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  profilePicture: string; // base64 data URL or empty string
  birthday: string; // ISO date string YYYY-MM-DD or empty string
}

export type ContactFormData = Omit<Contact, 'id'>;
