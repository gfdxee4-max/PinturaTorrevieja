import Link from "next/link";
import { Container } from "@/components/ui/container";
import { geoCoverageCopy } from "@/config/geo-coverage-i18n";
import { getCityServiceLinks } from "@/config/city-service-pages";
import type { CityKey } from "@/config/city-service-paths";
import type { Locale } from "@/config/locales";
import { getCityTerritories, territoryDirectory } from "@/config/territory-directory";

const copy = {
  es: ["Municipios y zonas residenciales", "Localidades y barrios de esta zona", "El taller está en Torrevieja. Si vienes de otra localidad, consulta el servicio que necesitas y acuerda la visita antes de salir. No tenemos sucursales ni servicio a domicilio."],
  en: ["Municipalities and residential areas", "Local towns and neighbourhoods", "Our workshop is in Torrevieja. If you are travelling from another town, check the service you need and arrange your visit before setting off. We have no branches or mobile repair service."],
  ru: ["Муниципалитеты и жилые районы", "Населённые пункты и районы этой зоны", "Мастерская находится в Торревьехе. Если вы едете из другого города, уточните нужную услугу и согласуйте визит заранее. Филиалов и выездного ремонта нет."],
  uk: ["Муніципалітети й житлові райони", "Населені пункти та райони цієї зони", "Майстерня розташована в Торрев’єсі. Якщо ви їдете з іншого міста, уточніть потрібну послугу й погодьте візит заздалегідь. Філій і виїзного ремонту немає."],
  de: ["Gemeinden und Wohngebiete", "Orte und Wohnviertel in diesem Gebiet", "Unsere Werkstatt liegt in Torrevieja. Wenn Sie von außerhalb anreisen, klären Sie vorab die gewünschte Leistung und vereinbaren Sie einen Termin. Es gibt keine Filialen und keinen mobilen Reparaturdienst."],
  fr: ["Communes et zones résidentielles", "Localités et quartiers de cette zone", "Notre atelier se trouve à Torrevieja. Si vous venez d’une autre commune, renseignez-vous sur la prestation et convenez d’un rendez-vous avant de partir. Nous n’avons ni succursale ni service à domicile."],
  pl: ["Gminy i obszary mieszkaniowe", "Miejscowości i dzielnice w tej okolicy", "Warsztat znajduje się w Torrevieja. Jeśli dojeżdżasz z innej miejscowości, sprawdź zakres usługi i umów wizytę przed wyjazdem. Nie mamy oddziałów ani usług mobilnych."],
  nl: ["Gemeenten en woongebieden", "Plaatsen en wijken in dit gebied", "Onze werkplaats is in Torrevieja. Komt u van buiten de stad, bekijk dan de gewenste dienst en maak vooraf een afspraak. We hebben geen filialen of mobiele reparatieservice."],
  it: ["Comuni e zone residenziali", "Località e quartieri della zona", "L’officina si trova a Torrevieja. Se arrivi da un altro comune, consulta il servizio che ti serve e concorda la visita prima di partire. Non abbiamo sedi distaccate né un servizio a domicilio."],
  nb: ["Kommuner og boligområder", "Steder og boligområder i nærheten", "Verkstedet ligger i Torrevieja. Kommer du fra et annet sted, bør du sjekke hvilken tjeneste du trenger og avtale besøket på forhånd. Vi har ingen filialer eller mobil reparasjonstjeneste."],
  fi: ["Kunnat ja asuinalueet", "Alueen kylät ja kaupunginosat", "Korjaamomme sijaitsee Torreviejassa. Jos tulet muualta, tarkista tarvitsemasi palvelu ja sovi käynnistä ennen lähtöä. Meillä ei ole sivupisteitä eikä liikkuvaa korjauspalvelua."],
  da: ["Kommuner og boligområder", "Byer og kvarterer i området", "Værkstedet ligger i Torrevieja. Kommer du fra en anden by, så tjek den ønskede ydelse, og aftal besøget på forhånd. Vi har ingen filialer eller mobil reparation."],
  sv: ["Kommuner och bostadsområden", "Orter och stadsdelar i området", "Verkstaden ligger i Torrevieja. Om du kommer från en annan ort, kontrollera vilken tjänst du behöver och boka besöket i förväg. Vi har inga filialer eller mobil verkstad."],
  sk: ["Obce a obytné oblasti", "Miestne sídla a štvrte", "Dielňa sídli v Torrevieji. Ak prichádzate z inej obce, overte si rozsah služby a dohodnite návštevu vopred. Nemáme pobočky ani mobilný servis."],
  hu: ["Települések és lakóövezetek", "A környék települései és városrészei", "Műhelyünk Torreviejában található. Ha más településről érkezik, indulás előtt érdeklődjön a szolgáltatásról és egyeztessen időpontot. Nincs fióktelepünk vagy kiszállásos javításunk."],
  bg: ["Общини и жилищни райони", "Населени места и квартали в района", "Сервизът е в Торевиеха. Ако идвате от друго населено място, уточнете услугата и уговорете посещение предварително. Нямаме филиали или мобилен сервиз."],
  pt: ["Municípios e zonas residenciais", "Localidades e bairros desta zona", "A oficina fica em Torrevieja. Se vier de outra localidade, consulte o serviço de que precisa e combine a visita antes de sair. Não temos filiais nem serviço ao domicílio."],
  el: ["Δήμοι και οικιστικές περιοχές", "Οικισμοί και γειτονιές της περιοχής", "Το συνεργείο βρίσκεται στην Τορεβιέχα. Αν έρχεστε από άλλη πόλη, ελέγξτε την υπηρεσία που χρειάζεστε και κλείστε ραντεβού πριν ξεκινήσετε. Δεν διαθέτουμε υποκαταστήματα ή κινητό συνεργείο."],
  cs: ["Obce a obytné oblasti", "Místní sídla a městské části", "Dílna sídlí v Torrevieji. Pokud přijíždíte z jiné obce, ověřte si požadovanou službu a domluvte návštěvu před cestou. Nemáme pobočky ani mobilní servis."],
} satisfies Record<Locale, readonly [string, string, string]>;

const disclosure = "min-h-11 cursor-pointer py-2 font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-redline";

export function TerritoryDirectorySection({ locale, city }: { locale: Locale; city?: CityKey }) {
  const [heading, localHeading, intro] = copy[locale];
  return (
    <section aria-labelledby="territory-directory-heading" className="border-b border-white/10 py-10 sm:py-12">
      <Container>
        <h2 id="territory-directory-heading" className="text-2xl font-bold">{city ? localHeading : heading}</h2>
        {!city && <p className="mt-3 max-w-3xl text-sm leading-6 text-white/75">{intro}</p>}
        {city ? (
          <details className="mt-3 border-y border-white/15">
            <summary className={disclosure}>{localHeading}</summary>
            <ul className="mb-3 grid gap-x-6 gap-y-1 text-sm leading-6 text-white/75 sm:grid-cols-2">
              {getCityTerritories(city).map(([name]) => <li key={name}>{name}</li>)}
            </ul>
          </details>
        ) : (
          <div className="mt-4 divide-y divide-white/15 border-y border-white/15">
            {([["03", "Alicante / Alacant"], ["30", "Región de Murcia"]] as const).map(([prefix, region]) => (
              <details key={prefix}>
                <summary className={disclosure}>{region}</summary>
                <ul className="mb-4 grid items-start gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                  {territoryDirectory.filter(([code]) => code.startsWith(prefix)).map(([code, name, places]) => (
                    <li key={code} className="min-w-0 border-b border-white/10 text-sm" data-municipality={code}>
                      {places.length ? (
                        <details><summary className={disclosure}>{name}</summary>
                          <ul className="mb-3 space-y-1 pl-4 leading-6 text-white/75">
                            {places.map(([place]) => <li key={place}>{place}</li>)}
                          </ul>
                        </details>
                      ) : <span className="block py-2 text-white/80">{name}</span>}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <details>
              <summary className={disclosure}>{geoCoverageCopy[locale].links[0]}</summary>
              <ul className="mb-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                {getCityServiceLinks(locale).map(({ href, label }) => (
                  <li key={href}><Link prefetch={false} href={href} className="text-sm leading-6 text-[#ff4d4d] underline underline-offset-4">{label}</Link></li>
                ))}
              </ul>
            </details>
          </div>
        )}
      </Container>
    </section>
  );
}
