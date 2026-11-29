import type { Locale } from "@/config/locales";

type NewGeoLocale = Exclude<Locale, "es" | "en" | "ru" | "uk" | "de">;
type GeoHubCopy = { title: string; description: string; h1: string; visitHeading: string; visit: string; message: string };

export const geographicHubCopy: Record<NewGeoLocale, GeoHubCopy> = {
  fr: {
    title: "Zone desservie depuis Torrevieja | PaintLab",
    description: "Clients de Torrevieja, Orihuela Costa, Guardamar, Quesada et Elche : consultez la zone desservie et préparez votre visite à l’atelier PaintLab de Torrevieja.",
    h1: "Notre zone de service autour de Torrevieja", visitHeading: "Préparer votre visite à l’atelier",
    visit: "Indiquez votre localité et le modèle du véhicule. Envoyez une vue d’ensemble des dégâts et des détails sous plusieurs angles avec une lumière naturelle. Nous pouvons donner une première orientation et convenir d’une visite à Torrevieja. La méthode et le prix définitifs sont confirmés après examen du véhicule, pas uniquement sur les photos.",
    message: "Bonjour PaintLab. Je souhaite organiser une visite dans votre atelier de Torrevieja. Je peux indiquer ma localité et envoyer des photos des dégâts pour une première estimation.",
  },
  pl: {
    title: "Obszar obsługi warsztatu w Torrevieja | PaintLab",
    description: "Torrevieja, Orihuela Costa, Guardamar, Quesada i Elche: sprawdź obszar obsługi i przygotuj wizytę w warsztacie PaintLab w Torrevieja.",
    h1: "Obszar obsługi wokół Torrevieja", visitHeading: "Przygotuj wizytę w warsztacie",
    visit: "Podaj miejscowość i model samochodu. Prześlij zdjęcie ogólne szkody oraz zbliżenia z kilku stron przy świetle dziennym. Możemy wstępnie omówić możliwości i uzgodnić wizytę w Torrevieja. Ostateczną metodę i cenę potwierdzamy po oględzinach, nie wyłącznie na podstawie zdjęć.",
    message: "Dzień dobry, PaintLab. Chcę umówić wizytę w warsztacie w Torrevieja. Mogę podać miejscowość i przesłać zdjęcia uszkodzeń do wstępnej oceny.",
  },
  nl: {
    title: "Verzorgingsgebied vanuit Torrevieja | PaintLab",
    description: "Torrevieja, Orihuela Costa, Guardamar, Quesada en Elche: bekijk het verzorgingsgebied en bereid uw bezoek aan de PaintLab-werkplaats in Torrevieja voor.",
    h1: "Ons verzorgingsgebied rond Torrevieja", visitHeading: "Uw werkplaatsbezoek voorbereiden",
    visit: "Vermeld uw woonplaats en het automodel. Stuur een overzicht van de schade en details vanuit meerdere hoeken bij daglicht. We kunnen de mogelijkheden voorlopig bespreken en een bezoek in Torrevieja afspreken. De definitieve aanpak en prijs worden na inspectie bevestigd, niet alleen op basis van foto’s.",
    message: "Hallo PaintLab. Ik wil een bezoek aan uw werkplaats in Torrevieja afspreken. Ik kan mijn woonplaats doorgeven en foto’s van de schade sturen voor een eerste inschatting.",
  },
  it: {
    title: "Zona servita dall’officina di Torrevieja | PaintLab",
    description: "Torrevieja, Orihuela Costa, Guardamar, Quesada ed Elche: consulta la zona servita e prepara la visita alla carrozzeria PaintLab di Torrevieja.",
    h1: "La nostra zona di servizio intorno a Torrevieja", visitHeading: "Preparare la visita in officina",
    visit: "Indica la località e il modello dell’auto. Invia una vista generale dei danni e dettagli da più angolazioni alla luce naturale. Possiamo discutere le prime possibilità e concordare una visita a Torrevieja. Metodo e prezzo definitivi si confermano dopo l’esame del veicolo, non solo dalle fotografie.",
    message: "Buongiorno PaintLab. Vorrei organizzare una visita nella vostra officina di Torrevieja. Posso indicare la località e inviare foto dei danni per una prima valutazione.",
  },
  nb: {
    title: "Serviceområdet rundt Torrevieja | PaintLab",
    description: "Torrevieja, Orihuela Costa, Guardamar, Quesada og Elche: se serviceområdet og planlegg et besøk hos PaintLab-verkstedet i Torrevieja.",
    h1: "Vårt serviceområde rundt Torrevieja", visitHeading: "Planlegg verkstedbesøket",
    visit: "Oppgi bosted og bilmodell. Send oversiktsbilder av skaden og nærbilder fra flere vinkler i dagslys. Vi kan diskutere mulige løsninger innledningsvis og avtale et besøk i Torrevieja. Endelig metode og pris bekreftes etter undersøkelse av bilen, ikke bare ut fra bilder.",
    message: "Hei PaintLab. Jeg vil avtale et besøk på verkstedet deres i Torrevieja. Jeg kan oppgi hvor jeg bor og sende bilder av skadene for en første vurdering.",
  },
  fi: {
    title: "Torreviejan korjaamon palvelualue | PaintLab",
    description: "Torrevieja, Orihuela Costa, Guardamar, Quesada ja Elche: tutustu palvelualueeseen ja valmistele käynti PaintLabin korjaamossa Torreviejassa.",
    h1: "Palvelualueemme Torreviejan ympäristössä", visitHeading: "Valmistaudu korjaamokäyntiin",
    visit: "Kerro paikkakuntasi ja auton malli. Lähetä yleiskuva vauriosta sekä lähikuvia eri suunnista päivänvalossa. Voimme keskustella alustavista vaihtoehdoista ja sopia käynnin Torreviejassa. Lopullinen menetelmä ja hinta vahvistetaan auton tarkastuksen jälkeen, ei pelkkien kuvien perusteella.",
    message: "Hei PaintLab. Haluaisin sopia käynnin korjaamossanne Torreviejassa. Voin kertoa paikkakuntani ja lähettää kuvia vaurioista alkuarviota varten.",
  },
  da: {
    title: "Dækningsområde fra Torrevieja | PaintLab",
    description: "Torrevieja, Orihuela Costa, Guardamar, Quesada og Elche: se dækningsområdet og planlæg et besøg på PaintLabs værksted i Torrevieja.",
    h1: "Vores dækningsområde omkring Torrevieja", visitHeading: "Forbered besøget på værkstedet",
    visit: "Oplys din by og bilmodel. Send oversigtsbilleder af skaden og nærbilleder fra flere vinkler i dagslys. Vi kan drøfte mulighederne indledningsvis og aftale et besøg i Torrevieja. Endelig metode og pris bekræftes efter besigtigelse af bilen, ikke kun ud fra fotos.",
    message: "Hej PaintLab. Jeg vil aftale et besøg på jeres værksted i Torrevieja. Jeg kan oplyse min by og sende billeder af skaderne til en første vurdering.",
  },
  sv: {
    title: "Serviceområde kring Torrevieja | PaintLab",
    description: "Torrevieja, Orihuela Costa, Guardamar, Quesada och Elche: se serviceområdet och planera ett besök på PaintLabs verkstad i Torrevieja.",
    h1: "Vårt serviceområde kring Torrevieja", visitHeading: "Förbered verkstadsbesöket",
    visit: "Ange din ort och bilmodell. Skicka översiktsbilder av skadan och närbilder från flera vinklar i dagsljus. Vi kan diskutera möjliga lösningar inledningsvis och boka ett besök i Torrevieja. Slutlig metod och pris bekräftas efter undersökning av bilen, inte enbart från bilder.",
    message: "Hej PaintLab. Jag vill boka ett besök på er verkstad i Torrevieja. Jag kan ange min ort och skicka bilder på skadorna för en första bedömning.",
  },
  sk: {
    title: "Oblasť obsluhovaná dielňou v Torrevieji | PaintLab",
    description: "Torrevieja, Orihuela Costa, Guardamar, Quesada a Elche: pozrite si obsluhovanú oblasť a pripravte návštevu dielne PaintLab v Torrevieji.",
    h1: "Naša oblasť obsluhy v okolí Torrevieje", visitHeading: "Príprava návštevy dielne",
    visit: "Uveďte svoje mesto a model auta. Pošlite celkový pohľad na škodu aj detaily z viacerých uhlov za denného svetla. Môžeme predbežne prebrať možnosti a dohodnúť návštevu v Torrevieji. Konečný postup a cenu potvrdíme po obhliadke auta, nie iba podľa fotografií.",
    message: "Dobrý deň, PaintLab. Chcem si dohodnúť návštevu dielne v Torrevieji. Môžem uviesť svoje mesto a poslať fotografie poškodenia na predbežné posúdenie.",
  },
  hu: {
    title: "A torreviejai műhely szolgáltatási területe | PaintLab",
    description: "Torrevieja, Orihuela Costa, Guardamar, Quesada és Elche: tekintse meg a szolgáltatási területet, és tervezze meg a torreviejai PaintLab felkeresését.",
    h1: "Szolgáltatási területünk Torrevieja környékén", visitHeading: "A műhelylátogatás előkészítése",
    visit: "Adja meg települését és az autó típusát. Küldjön nappali összképet a sérülésről és részleteket több szögből. Előzetesen megbeszélhetjük a lehetőségeket és egyeztethetünk egy torreviejai látogatást. A végleges eljárást és árat az autó vizsgálata után erősítjük meg, nem kizárólag fényképek alapján.",
    message: "Üdvözlöm, PaintLab! Időpontot szeretnék egyeztetni a torreviejai műhelybe. Megadhatom a településemet és küldhetek képeket a sérülésekről előzetes felméréshez.",
  },
  bg: {
    title: "Обслужвана зона около Торевиеха | PaintLab",
    description: "Torrevieja, Orihuela Costa, Guardamar, Quesada и Elche: разгледайте обслужваната зона и подгответе посещение в сервиза PaintLab в Torrevieja.",
    h1: "Нашата обслужвана зона около Торевиеха", visitHeading: "Подгответе посещението в сервиза",
    visit: "Посочете населеното място и модела на автомобила. Изпратете общ изглед на повредата и близки снимки от няколко ъгъла на дневна светлина. Можем предварително да обсъдим вариантите и да уговорим посещение в Torrevieja. Крайният метод и цената се потвърждават след оглед, не само по снимки.",
    message: "Здравейте, PaintLab. Искам да уговоря посещение в сервиза ви в Torrevieja. Мога да посоча населеното място и да изпратя снимки на повредите за предварителна оценка.",
  },
  pt: {
    title: "Área servida pela oficina de Torrevieja | PaintLab",
    description: "Torrevieja, Orihuela Costa, Guardamar, Quesada e Elche: consulte a área servida e prepare uma visita à oficina PaintLab em Torrevieja.",
    h1: "A nossa área de serviço em redor de Torrevieja", visitHeading: "Preparar a visita à oficina",
    visit: "Indique a localidade e o modelo do carro. Envie uma vista geral dos danos e pormenores de vários ângulos à luz natural. Podemos discutir as primeiras opções e combinar uma visita a Torrevieja. O método e o preço finais são confirmados após inspeção, não apenas por fotografias.",
    message: "Olá PaintLab. Gostaria de combinar uma visita à vossa oficina em Torrevieja. Posso indicar a localidade e enviar fotografias dos danos para uma primeira avaliação.",
  },
  el: {
    title: "Περιοχή εξυπηρέτησης από την Torrevieja | PaintLab",
    description: "Torrevieja, Orihuela Costa, Guardamar, Quesada και Elche: δείτε την περιοχή εξυπηρέτησης και οργανώστε επίσκεψη στο συνεργείο PaintLab στην Torrevieja.",
    h1: "Η περιοχή εξυπηρέτησής μας γύρω από την Torrevieja", visitHeading: "Προετοιμάστε την επίσκεψη στο συνεργείο",
    visit: "Αναφέρετε την περιοχή σας και το μοντέλο του αυτοκινήτου. Στείλτε γενική εικόνα της ζημιάς και κοντινά από διάφορες γωνίες με φυσικό φως. Μπορούμε να συζητήσουμε αρχικά τις επιλογές και να κανονίσουμε επίσκεψη στην Torrevieja. Η τελική μέθοδος και τιμή επιβεβαιώνονται μετά τον έλεγχο του οχήματος, όχι μόνο από φωτογραφίες.",
    message: "Γεια σας PaintLab. Θα ήθελα να κανονίσω επίσκεψη στο συνεργείο σας στην Torrevieja. Μπορώ να αναφέρω την περιοχή μου και να στείλω φωτογραφίες της ζημιάς για αρχική εκτίμηση.",
  },
  cs: {
    title: "Oblast obsluhovaná dílnou v Torrevieji | PaintLab",
    description: "Torrevieja, Orihuela Costa, Guardamar, Quesada a Elche: prohlédněte si obsluhovanou oblast a připravte návštěvu dílny PaintLab v Torrevieji.",
    h1: "Naše oblast obsluhy v okolí Torrevieji", visitHeading: "Příprava návštěvy dílny",
    visit: "Uveďte své město a model auta. Pošlete celkový pohled na škodu i detaily z více úhlů za denního světla. Můžeme předběžně probrat možnosti a dohodnout návštěvu v Torrevieji. Konečný postup a cenu potvrdíme po prohlídce auta, ne pouze podle fotografií.",
    message: "Dobrý den, PaintLab. Chci si domluvit návštěvu dílny v Torrevieji. Mohu uvést své město a poslat fotografie poškození k předběžnému posouzení.",
  },
};
