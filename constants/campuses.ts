export type Campus = {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
};

// Coordinates come from OpenStreetMap (rectorate or main building of each university).
export const CAMPUSES: Campus[] = [
  { name: 'Politechnika Łódzka', address: 'ks. I. Skorupki 10/12', latitude: 51.74858, longitude: 19.45308 },
  { name: 'Uniwersytet Łódzki', address: 'Narutowicza 68', latitude: 51.77253, longitude: 19.47464 },
  { name: 'Uniwersytet Medyczny', address: 'al. Kościuszki 4', latitude: 51.76986, longitude: 19.45402 },
  { name: 'Akademia Sztuk Pięknych', address: 'Wojska Polskiego 121', latitude: 51.78862, longitude: 19.48276 },
  { name: 'Akademia Muzyczna', address: 'Gdańska 32', latitude: 51.77278, longitude: 19.44943 },
  { name: 'Szkoła Filmowa w Łodzi', address: 'Targowa 61/63', latitude: 51.75778, longitude: 19.47257 },
];
