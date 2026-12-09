import type { Locale } from "@/config/locales";

type PhotoDescriptions = readonly [doorPreparation: string, carInBooth: string, finishedCar: string];

const descriptions: Record<Locale, PhotoDescriptions> = {
  es: ["Un operario lija una puerta del coche a mano", "Coche parcialmente enmascarado en una cabina de pintura", "Coche gris visto desde delante y de lado en el taller"],
  en: ["Technician sanding a car door by hand", "Partly masked car in a spray booth", "Front three-quarter view of a grey car in the workshop"],
  ru: ["Мастер вручную шлифует дверь автомобиля", "Частично укрытый автомобиль в покрасочной камере", "Серый автомобиль в мастерской, вид спереди и сбоку"],
  uk: ["Майстер вручну шліфує двері автомобіля", "Частково вкритий автомобіль у фарбувальній камері", "Сірий автомобіль у майстерні, вигляд спереду й збоку"],
  de: ["Ein Mitarbeiter schleift eine Autotür von Hand", "Teilweise abgedecktes Auto in einer Lackierkabine", "Graues Auto in der Werkstatt, schräg von vorn"],
  fr: ["Un technicien ponce une portière à la main", "Voiture partiellement masquée dans une cabine de peinture", "Voiture grise vue de trois quarts avant dans l’atelier"],
  pl: ["Pracownik ręcznie szlifuje drzwi samochodu", "Częściowo zamaskowany samochód w kabinie lakierniczej", "Szary samochód w warsztacie widziany z przodu i z boku"],
  nl: ["Een vakman schuurt een autodeur met de hand", "Deels afgeplakte auto in een spuitcabine", "Grijze auto in de werkplaats, schuin van voren gezien"],
  it: ["Un tecnico carteggia a mano la portiera di un’auto", "Auto parzialmente mascherata in cabina di verniciatura", "Auto grigia in officina, vista di tre quarti anteriore"],
  nb: ["En fagarbeider sliper en bildør for hånd", "Delvis maskert bil i en lakkeringsboks", "Grå bil sett skrått forfra i verkstedet"],
  fi: ["Työntekijä hioo auton ovea käsin", "Osittain suojattu auto maalauskammiossa", "Harmaa auto korjaamossa vinosti edestä kuvattuna"],
  da: ["En tekniker sliber en bildør i hånden", "Delvist afdækket bil i en lakeringskabine", "Grå bil i værkstedet set skråt forfra"],
  sv: ["En tekniker slipar en bildörr för hand", "Delvis maskerad bil i en lackbox", "Grå bil i verkstaden, sedd snett framifrån"],
  sk: ["Pracovník ručne brúsi dvere auta", "Čiastočne zakryté auto v lakovacej kabíne", "Sivé auto v dielni, pohľad spredu zboku"],
  hu: ["A szakember kézzel csiszolja az autó ajtaját", "Részben letakart autó egy fényezőfülkében", "Szürke autó a műhelyben, elölről oldalnézetben"],
  bg: ["Майстор шлайфа автомобилна врата на ръка", "Частично покрит автомобил в камера за боядисване", "Сив автомобил в сервиза, заснет отпред и отстрани"],
  pt: ["Um técnico lixa à mão a porta de um carro", "Carro parcialmente mascarado numa cabine de pintura", "Carro cinzento visto de frente e de lado na oficina"],
  el: ["Τεχνίτης τρίβει με το χέρι την πόρτα ενός αυτοκινήτου", "Μερικώς καλυμμένο αυτοκίνητο σε θάλαμο βαφής", "Γκρι αυτοκίνητο στο συνεργείο, λοξή όψη από μπροστά"],
  cs: ["Pracovník ručně brousí dveře auta", "Částečně zakryté auto v lakovací kabině", "Šedé auto v dílně při pohledu šikmo zepředu"],
};

export function getServicePhotoAlt(locale: Locale, image: string) {
  const [doorPreparation, carInBooth, finishedCar] = descriptions[locale];
  if (image === "/images/body-repair.webp") return doorPreparation;
  if (image === "/images/paint-booth.webp") return carInBooth;
  if (image === "/images/finished-car.webp") return finishedCar;
  return undefined;
}
