import { StreetModel } from '@/types/street';
import { TownModel } from '@/types/town';

/**
 * Prefills the form from the link, e.g. for landing pages of hotels:
 * ?adresse=Arsenalstraße&hausnummer=10&plz=1100&auto=van&notiz=ARCOTEL Wimberger
 */
export type AddressPrefill = {
  town: string;
  postal_code: string;
  address: string;
  number: string;
};

const NOTE_MAX_LENGTH = 300;

const vehicleTypes: Record<string, string> = {
  limousine: 'sm',
  kombi: 'md',
  van: 'lg',
  sm: 'sm',
  md: 'md',
  lg: 'lg',
};

const getParam = (search: string, name: string) =>
  new URLSearchParams(search).get(name)?.trim() ?? '';

const normalize = (value: string) =>
  value.trim().toLowerCase().replace(/ß/g, 'ss');

/** The postal code is required: it determines the town and the price. */
export const getAddressPrefill = (
  search: string,
  towns: TownModel
): AddressPrefill | null => {
  const postalCode = getParam(search, 'plz');
  const town = Object.keys(towns).find((name) =>
    towns[name].some((district) => district.postal_code === postalCode)
  );
  if (!town) return null;

  return {
    town,
    postal_code: postalCode,
    address: getParam(search, 'adresse'),
    number: getParam(search, 'hausnummer'),
  };
};

/** `vehicle` is the older name of `auto` and stays valid for existing links. */
export const getVehiclePrefill = (search: string) => {
  const value = getParam(search, 'auto') || getParam(search, 'vehicle');
  return vehicleTypes[value.toLowerCase()] ?? 'sm';
};

export const getNotePrefill = (search: string) =>
  getParam(search, 'notiz').slice(0, NOTE_MAX_LENGTH);

export const findStreet = (streets: StreetModel[] | undefined, name: string) =>
  streets?.find((street) => normalize(street.name) === normalize(name));
