import type { CityKey } from "@/config/city-service-paths";

type Place = readonly [name: string, kind: "district" | "residential" | "settlement"];
type Municipality = readonly [code: string, name: string, places: readonly Place[]];

// Municipal INE codes distinguish homonyms. Names are shared across all locales.
// Sources: IGN population/toponym layers and INE Nomenclátor (2025).
export const territoryDirectory: readonly Municipality[] = [
  ["03133", "Torrevieja", [["Urbanización Calas Blancas", "residential"], ["San Roque", "district"], ["Urbanización Nueva Torrevieja", "residential"], ["La Rosaleda", "district"], ["Torreta Florida", "district"], ["La Veleta", "district"], ["Mar Azul", "district"], ["Urbanización Aguas Nuevas", "residential"], ["El Limonar", "district"], ["Rocío del Mar", "district"], ["Los Altos", "district"], ["Urbanización Los Balcones", "residential"], ["Urbanización La Siesta", "residential"], ["Urbanización El Chaparral", "residential"], ["Cabo Cervera-Playa la Mata", "settlement"], ["Urbanización Molino Blanco", "residential"], ["Urbanización Los Leandros", "residential"]]],
  ["03903", "Los Montesinos", []],
  ["03120", "San Miguel de Salinas", []],
  ["03034", "Benijófar", []],
  ["03113", "Rojales", [["Urbanización Lo Marabú", "residential"], ["Urbanización Doña Pepa", "residential"], ["Urbanización Pueblo Bravo", "residential"], ["Urbanización Lo Pepín", "residential"], ["Las Heredades", "settlement"]]],
  ["03076", "Guardamar del Segura", [["Lomas de Polo-Pinomar", "settlement"], ["Urbanització El Montcaio", "residential"], ["Los Secanos", "settlement"], ["Urbanització Els Estanys", "residential"]]],
  ["03070", "Formentera del Segura", [["Los Palacios", "settlement"], ["Fincas la Vega", "settlement"]]],
  ["03062", "Daya Vieja", []],
  ["03118", "San Fulgencio", [["Urbanización La Marina-El Oasis", "residential"], ["Urbanización La Escuera", "residential"], ["Los Martínez", "settlement"], ["El Molar", "district"]]],
  ["03012", "Algorfa", [["Montebello", "settlement"], ["La Rellana", "settlement"]]],
  ["03902", "Pilar de la Horadada", [["Pueblo Latino", "district"], ["El Mojón", "settlement"], ["Cañada de Práez", "settlement"], ["Los Sáez", "settlement"], ["Residencial Mar Azul", "residential"], ["Urbanización Pinada del Mar", "residential"]]],
  ["03061", "Daya Nueva", []],
  ["03015", "Almoradí", [["Las Heredades", "settlement"], ["El Raiguero", "settlement"]]],
  ["03024", "Benejúzar", []],
  ["30036", "San Pedro del Pinatar", [["Lo Pagán", "settlement"], ["El Mojón", "settlement"], ["Barrio del Carmen", "district"], ["Barrio San Juan", "district"]]],
  ["03080", "Jacarilla", [["Vistabella", "settlement"]]],
  ["03064", "Dolores", []],
  ["03109", "Rafal", []],
  ["03044", "Bigastro", []],
  ["03055", "Catral", [["Barrio de los Dolores", "district"]]],
  ["30035", "San Javier", [["Santiago de la Ribera", "settlement"], ["Roda", "settlement"], ["Pozo Aledo", "settlement"], ["El Mirador", "settlement"], ["La Manga del Mar Menor", "settlement"]]],
  ["03049", "Callosa de Segura", [["La Yesera", "settlement"], ["San Roque", "settlement"]]],
  ["03111", "Redován", [["San Carlos", "settlement"]]],
  ["03904", "San Isidro", []],
  ["03058", "Cox", []],
  ["03121", "Santa Pola", [["Urbanització El Gran Alacant", "residential"], ["Santa Pola del Este", "district"]]],
  ["03099", "Orihuela", [["Urbanización Horizonte", "residential"], ["Urbanización la Florida", "residential"], ["Urbanización las Mimosas-La Chismosa", "residential"], ["Urbanización Panorama Golf", "residential"], ["Urbanización la Regia", "residential"], ["Urbanización Verdemar", "residential"], ["Hurchillo", "settlement"], ["La Murada", "settlement"], ["Arneva", "settlement"]]],
  ["03074", "Granja de Rocamora", []],
  ["03005", "Albatera", []],
  ["30010", "Beniel", [["El Mojón", "settlement"], ["El Raiguero-La Villa", "settlement"]]],
  ["30902", "Los Alcázares", [["Los Narejos", "settlement"], ["Urbanización Nueva Ribera", "residential"]]],
  ["03025", "Benferri", []],
  ["03065", "Elx / Elche", [["La Foia", "settlement"], ["Las Bayas", "settlement"], ["Matola", "settlement"], ["La Perleta", "settlement"], ["Urbanització Els Arenals del Sol", "residential"], ["l'Altet", "settlement"], ["Torrellano", "settlement"], ["Urbanització Penya de les Àguiles", "residential"], ["Maitino", "settlement"]]],
  ["03059", "Crevillent", [["Casicas", "settlement"], ["Rincón de los Pablos", "settlement"]]],
  ["30901", "Santomera", [["Orilla del Azarbe", "settlement"], ["El Siscar", "settlement"]]],
  ["30037", "Torre-Pacheco", [["San Cayetano", "settlement"], ["Balsicas", "settlement"], ["Roldán", "settlement"], ["Dolores", "settlement"]]],
  ["30030", "Murcia", [["Sucina", "settlement"], ["Avileses", "settlement"], ["Los Ramos", "settlement"], ["Torreagüera", "settlement"], ["Beniaján", "settlement"], ["Sangonera la Verde", "settlement"], ["El Palmar", "settlement"], ["Baños y Mendigo", "settlement"], ["Alquerías", "settlement"], ["Corvera", "settlement"]]],
  ["03078", "Hondón de los Frailes", []],
  ["03077", "el Fondó de les Neus / Hondón de las Nieves", [["El Rebalso", "settlement"], ["La Canalosa", "settlement"]]],
  ["30001", "Abanilla", [["Mahoya", "settlement"], ["El Partidor", "settlement"]]],
  ["03019", "Aspe", []],
  ["30041", "La Unión", [["Torreblanca", "settlement"], ["Las Oliveras", "settlement"]]],
  ["03014", "Alacant / Alicante", [["Urbanova", "settlement"], ["El Bacarot", "settlement"], ["Rebolledo", "settlement"], ["Barri de Sant Gabriel", "district"], ["Benalua", "district"], ["Barri Obrer", "district"], ["Vistahermosa", "district"], ["l'Albufereta", "district"], ["Sant Blai", "district"]]],
  ["30020", "Fortuna", [["La Gineta", "settlement"], ["El Reloj", "settlement"]]],
  ["03088", "Monforte del Cid", [["Orito", "settlement"]]],
  ["03093", "Novelda", [["Els Montesinos", "settlement"]]],
  ["30005", "Alcantarilla", []],
  ["03114", "la Romana", []],
  ["30027", "Molina de Segura", [["Montepríncipe", "settlement"], ["Altorreal", "settlement"]]],
  ["03122", "Sant Vicent del Raspeig / San Vicente del Raspeig", []],
  ["03013", "Algueña", []],
  ["30038", "Las Torres de Cotillas", [["La Media Legua", "settlement"], ["Parque de las Palmeras", "settlement"]]],
  ["30016", "Cartagena", [["El Algar", "settlement"], ["La Puebla", "settlement"], ["Pozo Estrecho", "settlement"], ["La Palma", "settlement"], ["Los Urrutias", "settlement"], ["Los Nietos", "settlement"], ["Mar de Cristal", "settlement"], ["Barrio de Peral", "district"]]],
  ["30007", "Alguazas", [["El Paraje", "settlement"]]],
];

const cityScope: Record<CityKey, { code: string; names?: readonly string[] }> = {
  alicante: { code: "03014" },
  elche: { code: "03065" },
  "pilar-de-la-horadada": { code: "03902" },
  "san-pedro-del-pinatar": { code: "30036" },
  "guardamar-del-segura": { code: "03076" },
  "orihuela-costa": { code: "03099", names: [
    "Urbanización Horizonte", "Urbanización la Florida", "Urbanización las Mimosas-La Chismosa",
    "Urbanización Panorama Golf", "Urbanización la Regia", "Urbanización Verdemar",
  ] },
  "ciudad-quesada": { code: "03113", names: [
    "Urbanización Lo Marabú", "Urbanización Doña Pepa", "Urbanización Pueblo Bravo", "Urbanización Lo Pepín",
  ] },
  "la-mata": { code: "03133", names: [
    "Cabo Cervera-Playa la Mata", "Urbanización Molino Blanco", "Urbanización Los Leandros",
  ] },
};

export function getCityTerritories(city: CityKey) {
  const { code, names } = cityScope[city];
  const municipality = territoryDirectory.find(([id]) => id === code);
  if (!municipality) throw new Error(`Missing municipality: ${city}`);
  const entries = municipality[2].filter(([name]) => !names || names.includes(name));
  return city === "pilar-de-la-horadada" ? [
    ...entries,
    ["Torre de la Horadada", "settlement"],
    ["Mil Palmeras", "settlement"],
    ["Pinar de Campoverde", "settlement"],
  ] as typeof entries : entries;
}
