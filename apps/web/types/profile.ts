export interface IProfile {
  id: string;
  avatar: string;
  status: 'filled' | 'created' | 'deleted';
  first_name: string;
  last_name: string;
  middle_name: string | null | undefined;
  phone: string;
  email: string;
  gender: 'female' | 'male';
  personal_data_consent: boolean;
  personal_data_consent_at: string;
  marketing_consent: boolean;
  marketing_consent_at: boolean;
  passport: {
    series: string;
    number: string;
    issued_at: string;
    issued_by: string;
  } | null;
  legal_entity: {
    inn: string;
    kpp: string;
    full_name: string;
    short_name: string;
    address_unstructured: string;
  } | null;
  affiliate: {
    code: string;
    url: string;
    fee: string;
  } | null;
}
