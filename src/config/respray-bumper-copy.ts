import type { Locale } from "@/config/locales";

type Topic = "fullPaint" | "bumper";

const copy: Record<Locale, Record<Topic, string>> = {
  es: {
    fullPaint: "Al repintar el coche en su color actual, el trabajo puede limitarse a las superficies exteriores. Un cambio de color puede requerir pintar los marcos de las puertas y otras zonas interiores visibles al abrirlas, además de desmontar más elementos. Revisamos el estado de la pintura existente antes de decidir qué preparación y desmontaje hacen falta y valorar el coste de cada opción.",
    bumper: "Si tienes un paragolpes nuevo o ya desmontado, envíanos fotos de la pieza e indica el modelo del coche. Así podremos valorar si es viable el trabajo. El plazo depende del tipo de daño, de si hay que reparar el plástico, del estado de las fijaciones y de la preparación y el trabajo que requiera la pieza. Te indicaremos un plazo orientativo después de valorarla.",
  },
  en: {
    fullPaint: "A respray in the existing colour may only need to cover the exterior. Changing colour can mean painting door shuts and other inner surfaces visible when opened, with more parts to remove. We check the existing finish first, then assess the preparation, dismantling and cost for your car.",
    bumper: "If you have a new bumper or one already removed from the car, send photos of the part and tell us the car model. We can then assess whether the work is feasible. Timing depends on the type of damage, whether the plastic needs repair, the condition of the mounts, the preparation before painting and the overall scope. We can give an indicative timeframe after assessing the part.",
  },
  ru: {
    fullPaint: "При покраске в прежний цвет иногда достаточно обработать наружные поверхности. При смене цвета может понадобиться покрасить дверные проёмы и другие внутренние участки, которые видны при открывании, а также снять больше деталей. Сначала осматриваем старое покрытие, затем определяем объём подготовки, разборки и стоимость для конкретного автомобиля.",
    bumper: "Если у вас новый или уже снятый бампер, пришлите фотографии детали и укажите модель автомобиля. Мы оценим, можно ли выполнить работу. Срок зависит от характера повреждений, необходимости ремонта пластика, состояния креплений, подготовки к покраске и общего объёма работ. Ориентировочный срок назовём после оценки детали.",
  },
  uk: {
    fullPaint: "Під час фарбування в наявний колір іноді достатньо пофарбувати зовнішні поверхні. Зміна кольору може потребувати фарбування дверних прорізів та інших внутрішніх ділянок, помітних після відкривання, і демонтажу більшої кількості деталей. Оглядаємо старе покриття й окремо визначаємо потрібну підготовку, обсяг розбирання та вартість.",
    bumper: "Якщо бампер новий або вже знятий, надішліть фото деталі й укажіть модель автомобіля. Так ми зможемо оцінити, чи можна виконати роботу. Строк залежить від характеру пошкоджень, потреби ремонтувати пластик, стану кріплень, підготовки до фарбування й обсягу робіт. Орієнтовний строк повідомимо після оцінки деталі.",
  },
  de: {
    fullPaint: "Beim Lackieren im bisherigen Farbton können die Außenflächen ausreichen. Bei einem Farbwechsel müssen unter Umständen auch Türöffnungen und andere beim Öffnen sichtbare Innenflächen lackiert und mehr Teile ausgebaut werden. Nach Prüfung des vorhandenen Lacks beurteilen wir den Vorbereitungsaufwand, die nötige Demontage und die Kosten für das jeweilige Fahrzeug.",
    bumper: "Bei einem neuen oder bereits ausgebauten Stoßfänger können Sie uns Fotos des Teils und das Fahrzeugmodell schicken. So können wir einschätzen, ob die Arbeiten möglich sind. Die Dauer hängt von der Art des Schadens, möglichen Kunststoffreparaturen, dem Zustand der Befestigungen, der Lackiervorbereitung und dem Arbeitsumfang ab. Nach Begutachtung des Teils nennen wir Ihnen einen ungefähren Zeitrahmen.",
  },
  fr: {
    fullPaint: "Repeindre la voiture dans sa teinte actuelle peut ne concerner que les surfaces extérieures. Un changement de couleur peut aussi nécessiter de peindre les entrées de porte et d’autres surfaces visibles à l’ouverture, et de déposer davantage de pièces. Nous examinons la peinture existante avant d’évaluer la préparation, le démontage et le coût pour votre véhicule.",
    bumper: "Si le pare-chocs est neuf ou déjà démonté, envoyez-nous des photos de la pièce et indiquez le modèle du véhicule. Nous pourrons évaluer la faisabilité des travaux. Le délai dépend du type de dommage, des éventuelles réparations du plastique, de l’état des fixations, de la préparation avant peinture et de l’ampleur des travaux. Nous donnerons un délai indicatif après avoir évalué la pièce.",
  },
  pl: {
    fullPaint: "Przy lakierowaniu w dotychczasowym kolorze czasem wystarczy odnowić powierzchnie zewnętrzne. Zmiana koloru może wymagać pomalowania wnęk drzwi i innych powierzchni widocznych po otwarciu oraz demontażu większej liczby elementów. Po sprawdzeniu starej powłoki ustalamy zakres przygotowania i demontażu oraz indywidualnie wyceniamy pracę.",
    bumper: "Jeśli zderzak jest nowy lub już zdemontowany, prześlij zdjęcia części i podaj model samochodu. Ocenimy, czy możemy wykonać pracę. Czas zależy od rodzaju uszkodzeń, ewentualnej naprawy tworzywa, stanu mocowań, przygotowania do lakierowania i zakresu prac. Orientacyjny termin podamy po ocenie części.",
  },
  nl: {
    fullPaint: "Bij overspuiten in de huidige kleur volstaat soms de buitenkant. Een kleurwissel kan betekenen dat ook de deuropeningen en andere binnenvlakken die bij het openen zichtbaar worden, worden gespoten en dat meer onderdelen los moeten. We bekijken eerst de bestaande lak en beoordelen per auto het voorbereidende werk, de demontage en de kosten.",
    bumper: "Hebt u een nieuwe of al gedemonteerde bumper? Stuur foto’s van het onderdeel en vermeld het automodel. Dan beoordelen we of het werk mogelijk is. De doorlooptijd hangt af van het soort schade, eventueel herstel van het kunststof, de staat van de bevestigingen, de voorbereiding en de omvang van het werk. Na beoordeling van het onderdeel geven we een indicatie.",
  },
  it: {
    fullPaint: "Riverniciando l’auto nel colore attuale può bastare intervenire sulle superfici esterne. Cambiando colore, potrebbe essere necessario verniciare anche i vani delle portiere e altre zone interne visibili all’apertura, oltre a smontare più componenti. Valutiamo la vernice esistente per stabilire la preparazione, lo smontaggio e il costo per il singolo veicolo.",
    bumper: "Se il paraurti è nuovo o già smontato, invia foto del pezzo e indica il modello dell’auto. Valuteremo se possiamo eseguire il lavoro. I tempi dipendono dal tipo di danno, dall’eventuale riparazione della plastica, dallo stato dei fissaggi, dalla preparazione per la verniciatura e dall’entità dell’intervento. Dopo aver valutato il pezzo possiamo indicare un tempo orientativo.",
  },
  nb: {
    fullPaint: "Ved omlakkering i samme farge kan det holde å lakke de utvendige flatene. Et fargeskifte kan kreve lakkering i døråpningene og på andre innvendige flater som blir synlige når bilen åpnes, samt demontering av flere deler. Vi undersøker den eksisterende lakken og vurderer forarbeid, demontering og pris for den enkelte bilen.",
    bumper: "Har du en ny støtfanger eller en som allerede er demontert, kan du sende bilder av delen og oppgi bilmodellen. Da kan vi vurdere om arbeidet er mulig. Tiden avhenger av skadetype, om plasten må repareres, tilstanden til festene, forarbeidet før lakkering og hvor omfattende jobben er. Vi gir et tidsanslag etter å ha vurdert delen.",
  },
  fi: {
    fullPaint: "Nykyiseen väriin maalattaessa voi riittää ulkopintojen maalaus. Värinvaihto voi vaatia myös oviaukkojen ja muiden avattaessa näkyvien sisäpintojen maalausta sekä useampien osien irrottamista. Tarkastamme vanhan maalipinnan ja arvioimme pohjatyöt, purkutyön ja hinnan autokohtaisesti.",
    bumper: "Jos puskuri on uusi tai jo irrotettu, lähetä kuvat osasta ja kerro auton malli. Arvioimme, voidaanko työ tehdä. Työn kestoon vaikuttavat vaurion tyyppi, muovin mahdollinen korjaustarve, kiinnikkeiden kunto, maalausta edeltävät pohjatyöt ja työn laajuus. Annamme arvion kestosta osan arvioinnin jälkeen.",
  },
  da: {
    fullPaint: "Ved omlakering i den nuværende farve kan det være nok at lakere de udvendige flader. Ved farveskift kan det være nødvendigt også at lakere døråbninger og andre indvendige flader, der ses ved åbning, og at afmontere flere dele. Vi ser på den eksisterende lak og vurderer forarbejde, afmontering og pris for den enkelte bil.",
    bumper: "Har du en ny eller allerede afmonteret kofanger, kan du sende billeder af delen og oplyse bilmodellen. Så vurderer vi, om arbejdet er muligt. Tiden afhænger af skadens art, eventuel plastreparation, beslagenes tilstand, forarbejdet før lakering og opgavens omfang. Vi giver et tidsoverslag efter vurdering af delen.",
  },
  sv: {
    fullPaint: "Vid omlackering i befintlig kulör kan det räcka att lackera utsidan. Ett kulörbyte kan kräva att även dörröppningar och andra invändiga ytor som syns när man öppnar lackeras, och att fler delar demonteras. Vi kontrollerar den befintliga lacken och bedömer förarbetet, demonteringen och kostnaden för just din bil.",
    bumper: "Har du en ny eller redan demonterad stötfångare kan du skicka bilder på delen och ange bilmodellen. Då bedömer vi om arbetet går att utföra. Tiden beror på typen av skada, om plasten behöver lagas, fästenas skick, förarbetet inför lackeringen och arbetets omfattning. Efter bedömning av delen kan vi ge en ungefärlig tidsuppgift.",
  },
  sk: {
    fullPaint: "Pri prelakovaní v pôvodnom odtieni môže stačiť nalakovať vonkajšie plochy. Zmena farby môže vyžadovať aj lakovanie dverových otvorov a ďalších vnútorných plôch viditeľných po otvorení, ako aj demontáž viacerých dielov. Po kontrole starého laku posúdime prípravu, rozsah demontáže a cenu pre konkrétne vozidlo.",
    bumper: "Ak máte nový alebo už demontovaný nárazník, pošlite fotografie dielu a uveďte model auta. Posúdime, či sa práca dá vykonať. Čas závisí od druhu poškodenia, potreby opraviť plast, stavu úchytov, prípravy pred lakovaním a rozsahu práce. Orientačný čas uvedieme po posúdení dielu.",
  },
  hu: {
    fullPaint: "Az eredeti színre fényezésnél elegendő lehet a külső felületeket kezelni. Színváltásnál az ajtónyílások és más, nyitáskor látható belső felületek is fényezést igényelhetnek, és több alkatrészt kellhet leszerelni. A meglévő fényezés állapota alapján autónként mérjük fel az előkészítést, a bontást és a költséget.",
    bumper: "Új vagy már leszerelt lökhárító esetén küldjön képeket az alkatrészről, és adja meg az autó típusát. Így felmérjük, elvégezhető-e a munka. Az időt a sérülés jellege, a műanyag esetleges javítása, a rögzítések állapota, a fényezés előtti előkészítés és a munka terjedelme határozza meg. Korlátozott pontosságú időbecslést az alkatrész felmérése után adunk.",
  },
  bg: {
    fullPaint: "При пребоядисване в същия цвят може да е достатъчно да се обработят външните повърхности. Смяната на цвета може да наложи боядисване и на отворите на вратите и други вътрешни зони, които се виждат при отваряне, както и демонтаж на повече детайли. Оглеждаме старото покритие и преценяваме необходимата подготовка, демонтаж и цена за конкретния автомобил.",
    bumper: "Ако бронята е нова или вече свалена, изпратете снимки на детайла и посочете модела на автомобила. Ще преценим дали работата е възможна. Срокът зависи от вида на повредата, нуждата от ремонт на пластмасата, състоянието на захватите, подготовката за боядисване и обхвата на работата. Ще посочим ориентировъчен срок след оценка на детайла.",
  },
  pt: {
    fullPaint: "Ao repintar o carro na cor atual, pode bastar pintar as superfícies exteriores. Mudar de cor pode exigir pintar os vãos das portas e outras zonas interiores visíveis ao abrir, além de desmontar mais peças. Avaliamos a pintura existente para definir a preparação, a desmontagem e o custo para cada veículo.",
    bumper: "Se tem um para-choques novo ou já desmontado, envie fotografias da peça e indique o modelo do carro. Assim podemos avaliar se o trabalho é viável. O prazo depende do tipo de dano, da eventual reparação do plástico, do estado das fixações, da preparação para a pintura e do volume de trabalho. Indicamos um prazo aproximado após avaliar a peça.",
  },
  el: {
    fullPaint: "Στο βάψιμο με το υπάρχον χρώμα μπορεί να αρκούν οι εξωτερικές επιφάνειες. Η αλλαγή χρώματος μπορεί να απαιτεί βάψιμο και στα ανοίγματα των θυρών ή σε άλλα εσωτερικά σημεία που φαίνονται όταν ανοίγουν, καθώς και αφαίρεση περισσότερων εξαρτημάτων. Ελέγχουμε την παλιά βαφή και εκτιμούμε την προετοιμασία, την αποσυναρμολόγηση και το κόστος για κάθε αυτοκίνητο.",
    bumper: "Αν ο προφυλακτήρας είναι καινούργιος ή έχει ήδη αφαιρεθεί, στείλτε φωτογραφίες του εξαρτήματος και αναφέρετε το μοντέλο του αυτοκινήτου. Θα εκτιμήσουμε αν μπορεί να γίνει η εργασία. Ο χρόνος εξαρτάται από το είδος της ζημιάς, τυχόν επισκευή του πλαστικού, την κατάσταση των στηριγμάτων, την προετοιμασία για τη βαφή και την έκταση των εργασιών. Δίνουμε ενδεικτικό χρόνο αφού αξιολογήσουμε το εξάρτημα.",
  },
  cs: {
    fullPaint: "Při přelakování do stávajícího odstínu může stačit nalakovat vnější plochy. Změna barvy může vyžadovat lakování dveřních otvorů a dalších vnitřních ploch viditelných po otevření i demontáž více dílů. Podle stavu původního laku posoudíme přípravu, rozsah demontáže a cenu pro konkrétní vůz.",
    bumper: "Máte-li nový nebo už demontovaný nárazník, pošlete fotografie dílu a uveďte model auta. Posoudíme, zda můžeme práci provést. Doba závisí na druhu poškození, nutnosti opravit plast, stavu úchytů, přípravě před lakováním a rozsahu práce. Orientační dobu upřesníme po posouzení dílu.",
  },
};

export function getResprayBumperCopy(locale: Locale, topic: string | undefined) {
  return topic === "fullPaint" || topic === "bumper" ? copy[locale][topic] : undefined;
}
