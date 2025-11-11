export interface IAddress {
  id: string;
  zip_code: string;
  location: string;
  region: string;
  city: string;
  street: string;
  building: string;
  apartment: string | null;
}
