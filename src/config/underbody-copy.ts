import type { Locale } from "@/config/locales";

type UnderbodyCopy = {
  heading: string;
  paragraphs: readonly [string, string, string];
};

export const underbodyEstimateCopy: Record<Exclude<Locale, "es">, string> = {
  en: "The cost depends on the size of the vehicle, the condition of the underside, the extent of corrosion, the surface preparation needed and the areas to be protected. If metal is weakened or perforated, we assess any repair separately before agreeing on the protective treatment. We confirm the scope and price after inspection.",
  ru: "Стоимость зависит от размеров автомобиля, состояния днища, степени коррозии, необходимой подготовки поверхности и площади защитной обработки. Если металл ослаблен или есть сквозная коррозия, возможный ремонт оцениваем отдельно до нанесения покрытия. Объём работ и стоимость подтверждаем после осмотра.",
  uk: "Вартість залежить від розмірів автомобіля, стану днища, ступеня корозії, потрібної підготовки поверхні та площі захисної обробки. Якщо метал ослаблений або має наскрізну корозію, можливий ремонт оцінюємо окремо до нанесення покриття. Обсяг і вартість підтверджуємо після огляду.",
  de: "Der Preis hängt von der Fahrzeuggröße, dem Zustand des Unterbodens, dem Korrosionsgrad, der nötigen Oberflächenvorbereitung und den zu schützenden Flächen ab. Geschwächtes oder durchgerostetes Metall beurteilen wir vor der Beschichtung gesondert. Arbeitsumfang und Preis bestätigen wir nach der Besichtigung.",
  fr: "Le prix dépend de la taille du véhicule, de l’état du soubassement, de l’étendue de la corrosion, de la préparation nécessaire et des zones à protéger. Si le métal est affaibli ou perforé, nous évaluons séparément la possibilité de le réparer avant d’appliquer la protection. Le prix et les travaux sont confirmés après examen.",
  pl: "Cena zależy od wielkości pojazdu, stanu podwozia, stopnia korozji, potrzebnego przygotowania powierzchni oraz zakresu zabezpieczenia. Jeśli blacha jest osłabiona lub przedziurawiona przez rdzę, osobno oceniamy możliwość jej naprawy przed nałożeniem powłoki. Zakres i cenę potwierdzamy po oględzinach.",
  nl: "De prijs hangt af van de grootte van de auto, de staat van de onderzijde, de mate van roest, de nodige voorbereiding en de delen die bescherming krijgen. Verzwakt of doorgeroest metaal beoordelen we apart om te bepalen of reparatie mogelijk is vóór het coaten. Na inspectie bevestigen we de werkzaamheden en de prijs.",
  it: "Il prezzo dipende dalle dimensioni del veicolo, dallo stato del sottoscocca, dall’estensione della corrosione, dalla preparazione necessaria e dalle zone da proteggere. Se il metallo è indebolito o perforato, valutiamo separatamente le possibilità di riparazione prima del trattamento protettivo. Confermiamo il lavoro e il prezzo dopo l’ispezione.",
  nb: "Prisen avhenger av bilens størrelse, tilstanden under bilen, hvor omfattende rusten er, nødvendig forarbeid og hvilke områder som skal beskyttes. Svekket eller gjennomrustet metall vurderer vi separat for eventuell reparasjon før beskyttelsen påføres. Arbeidsomfang og pris bekreftes etter inspeksjon.",
  fi: "Hintaan vaikuttavat auton koko, pohjan kunto, ruosteen laajuus, tarvittavat pohjatyöt ja suojattavat alueet. Jos metalli on heikentynyt tai ruostunut puhki, arvioimme mahdollisen korjauksen erikseen ennen suojausta. Työn laajuus ja hinta vahvistetaan tarkastuksen jälkeen.",
  da: "Prisen afhænger af bilens størrelse, undervognens tilstand, hvor udbredt rusten er, det nødvendige forarbejde og de områder, der skal beskyttes. Svækket eller gennemtæret metal vurderer vi særskilt for mulig reparation, før beskyttelsen påføres. Omfang og pris bekræftes efter besigtigelsen.",
  sv: "Priset beror på bilens storlek, underredets skick, hur utbredd rosten är, vilket förarbete som behövs och vilka ytor som ska skyddas. Försvagad eller genomrostad plåt bedömer vi separat för eventuell reparation innan skyddet läggs på. Omfattning och pris bekräftas efter undersökning.",
  sk: "Cena závisí od veľkosti vozidla, stavu jeho spodnej časti, rozsahu korózie, potrebnej prípravy povrchu a plôch určených na ochranu. Ak je plech oslabený alebo prehrdzavený, možnosť jeho opravy posudzujeme samostatne pred nanesením ochrany. Rozsah a cenu potvrdíme po obhliadke.",
  hu: "Az ár a jármű méretétől, az alváz állapotától, a korrózió mértékétől, a szükséges felület-előkészítéstől és a kezelendő felületektől függ. A meggyengült vagy átrozsdásodott fém javíthatóságát a védelem felhordása előtt külön mérjük fel. A munka terjedelmét és az árat az átvizsgálás után erősítjük meg.",
  bg: "Цената зависи от размера на автомобила, състоянието на дъното, степента на корозия, нужната подготовка на повърхността и зоните за защита. Ако металът е отслабен или пробит от корозия, оценяваме възможността за ремонт отделно, преди да нанесем защитата. Потвърждаваме обхвата и цената след оглед.",
  pt: "O preço depende das dimensões do veículo, do estado da parte inferior, da extensão da corrosão, da preparação necessária e das zonas a proteger. Se o metal estiver enfraquecido ou perfurado, avaliamos separadamente a possibilidade de o reparar antes de aplicar a proteção. Confirmamos os trabalhos e o preço após a inspeção.",
  el: "Το κόστος εξαρτάται από το μέγεθος του οχήματος, την κατάσταση του κάτω μέρους, την έκταση της σκουριάς, την προετοιμασία της επιφάνειας και τα σημεία που θα προστατευτούν. Αν το μέταλλο έχει εξασθενήσει ή έχει τρυπήσει από τη διάβρωση, εξετάζουμε χωριστά αν επισκευάζεται πριν εφαρμόσουμε την προστασία. Επιβεβαιώνουμε τις εργασίες και το κόστος μετά τον έλεγχο.",
  cs: "Cena závisí na velikosti vozu, stavu spodku, rozsahu koroze, nutné přípravě povrchu a plochách, které se mají ošetřit. Pokud je plech oslabený nebo prorezlý, posuzujeme možnost opravy zvlášť před nanesením ochrany. Rozsah a cenu potvrdíme po prohlídce.",
};

export const underbodyCopy: Record<Locale, UnderbodyCopy> = {
  es: {
    heading: "Protección de bajos y tratamiento anticorrosivo en Torrevieja",
    paragraphs: [
      "En PaintLab realizamos protección de bajos del coche: limpiamos y preparamos la superficie, retiramos y tratamos el óxido superficial y aplicamos un recubrimiento protector. La pintura de bajos y la protección antigravilla ayudan a proteger el metal frente a la humedad, la sal, la suciedad de la carretera y la corrosión.",
      "El saneamiento de bajos empieza por revisar el estado del metal y del revestimiento existente. El tratamiento anticorrosivo puede abarcar zonas concretas o todo el conjunto, según lo acordado tras la inspección. No se trata de ocultar óxido bajo una capa nueva: si el metal está muy debilitado o perforado, hay que valorar primero qué trabajo es viable.",
      "También ofrecemos preparación de bajos para ITV cuando el problema es la corrosión superficial o un recubrimiento deteriorado. La limpieza, el tratamiento del óxido y la protección de bajos antes de ITV se plantean según el estado real del vehículo. El tratamiento no garantiza el resultado de la ITV, ya que la inspección evalúa el estado general del vehículo. Envía fotos por WhatsApp para una primera valoración; el alcance final se confirma tras revisar el coche.",
    ],
  },
  en: {
    heading: "Underbody protection and rust treatment in Torrevieja",
    paragraphs: [
      "PaintLab provides car underbody protection: we clean and prepare the surface, remove and treat surface rust, then apply a protective coating. Underbody painting and anti-gravel coating help protect exposed metal from moisture, salt, road dirt and further corrosion.",
      "Before undersealing, we inspect the metal and the existing finish. Underbody anti-corrosion treatment can cover individual areas or the whole underside, depending on the agreed scope. A new coating is not a way to hide rust: heavily weakened or perforated metal must be assessed before suitable work can be confirmed.",
      "We also offer underbody preparation for ITV, the Spanish vehicle technical inspection, where the issue is surface corrosion or damaged protective coating. Rust treatment before ITV is planned around the actual condition of the underside, not a promise of passing the test. The inspection considers the vehicle as a whole. Send photos on WhatsApp for an initial assessment; the final scope is confirmed after inspecting the car.",
    ],
  },
  ru: {
    heading: "Антикоррозийная обработка днища в Торревьехе",
    paragraphs: [
      "PaintLab в Торревьехе (Torrevieja) выполняет защиту днища автомобиля: очищаем и готовим поверхность, удаляем и обрабатываем поверхностную ржавчину, наносим защитное покрытие. Покраска днища автомобиля и антигравийная обработка помогают защитить металл от влаги, соли, дорожной грязи и дальнейшей коррозии.",
      "Антикор днища начинаем с осмотра металла и старого покрытия. Можно обработать отдельные участки или всё днище в пределах согласованного объёма работ. Новое покрытие не должно скрывать ржавчину: при сильном разрушении металла или сквозной коррозии сначала необходимо оценить, какие работы допустимы.",
      "Подготовка днища к ITV — испанскому техническому осмотру автомобиля — возможна, если проблема связана с поверхностной коррозией или повреждённым защитным слоем. Обработка днища перед ITV и покраска перед техосмотром зависят от фактического состояния поверхности и не гарантируют прохождение проверки: на ней оценивают автомобиль в целом. Отправьте фотографии в WhatsApp для предварительной оценки; окончательный объём работ подтверждается после осмотра.",
    ],
  },
  uk: {
    heading: "Антикорозійна обробка днища у Торрев'єсі",
    paragraphs: [
      "PaintLab у Торрев'єсі (Torrevieja) виконує захист днища автомобіля: очищуємо й готуємо поверхню, видаляємо та обробляємо поверхневу іржу, наносимо захисне покриття. Фарбування днища й антигравійний захист допомагають уберегти метал від вологи, солі, дорожнього бруду та подальшої корозії.",
      "Перед обробкою оглядаємо метал і старе покриття. Залежно від погодженого обсягу можна обробити окремі ділянки або все днище. Новий шар не має приховувати іржу: якщо метал значно зруйнований або має наскрізну корозію, спочатку потрібно оцінити, які роботи можливі.",
      "Підготовка днища до ITV — іспанського технічного огляду автомобіля — можлива, коли проблема пов'язана з поверхневою корозією або пошкодженим захисним шаром. Обробку іржі та покриття перед ITV плануємо за фактичним станом днища. Це не гарантує проходження перевірки, адже на ній оцінюють автомобіль загалом. Надішліть фото у WhatsApp для попередньої оцінки; остаточний обсяг підтверджуємо після огляду.",
    ],
  },
  de: {
    heading: "Unterbodenschutz und Rostbehandlung in Torrevieja",
    paragraphs: [
      "PaintLab übernimmt den Korrosionsschutz am Unterboden: Wir reinigen und bereiten die Oberfläche vor, entfernen und behandeln oberflächlichen Rost und tragen eine Schutzbeschichtung auf. Unterbodenlackierung und Steinschlagschutz helfen, das Metall vor Feuchtigkeit, Salz, Straßenschmutz und weiterer Korrosion zu schützen.",
      "Zuerst prüfen wir das Metall und die vorhandene Beschichtung. Je nach vereinbartem Umfang behandeln wir einzelne Stellen oder den gesamten Unterboden. Eine neue Schicht darf Rost nicht verdecken: Bei stark geschwächtem oder durchgerostetem Metall muss zunächst beurteilt werden, welche Arbeiten geeignet sind.",
      "Wir können den Unterboden für die ITV, die spanische technische Fahrzeugprüfung, vorbereiten, wenn oberflächliche Korrosion oder eine beschädigte Schutzschicht vorliegt. Rostbehandlung und Unterbodenbeschichtung vor der ITV richten sich nach dem tatsächlichen Zustand. Sie garantieren kein Bestehen, denn die Prüfung beurteilt das gesamte Fahrzeug. Senden Sie Fotos per WhatsApp für eine erste Einschätzung; der endgültige Arbeitsumfang wird nach der Besichtigung bestätigt.",
    ],
  },
  fr: {
    heading: "Protection du soubassement et traitement antirouille à Torrevieja",
    paragraphs: [
      "PaintLab réalise le traitement anticorrosion du soubassement : nettoyage et préparation de la surface, élimination et traitement de la rouille superficielle, puis application d'un revêtement protecteur. La peinture du soubassement et la protection anti-gravillons aident à protéger le métal contre l'humidité, le sel, les salissures routières et la corrosion.",
      "Nous examinons d'abord le métal et le revêtement existant. Le traitement peut concerner certaines zones ou l'ensemble du dessous du véhicule, selon le travail convenu. Il ne s'agit pas de masquer la rouille : un métal très affaibli ou perforé doit être évalué avant de confirmer les travaux possibles.",
      "La préparation du soubassement pour l'ITV, le contrôle technique espagnol, est également possible en cas de corrosion superficielle ou de protection détériorée. Le traitement de la rouille sous la voiture et le revêtement avant l'ITV dépendent de l'état réel des surfaces. Ils ne garantissent pas la réussite du contrôle, qui porte sur l'ensemble du véhicule. Envoyez des photos sur WhatsApp pour une première évaluation ; l'examen du véhicule confirme le travail nécessaire.",
    ],
  },
  pl: {
    heading: "Zabezpieczenie antykorozyjne podwozia w Torrevieja",
    paragraphs: [
      "PaintLab wykonuje konserwację podwozia: czyścimy i przygotowujemy powierzchnię, usuwamy oraz zabezpieczamy powierzchniową rdzę, a następnie nakładamy powłokę ochronną. Malowanie podwozia i powłoka przeciw uderzeniom kamieni pomagają chronić metal przed wilgocią, solą, zabrudzeniami drogowymi i dalszą korozją.",
      "Najpierw oglądamy metal i dotychczasowe zabezpieczenie. Prace mogą obejmować wybrane miejsca lub całe podwozie, zgodnie z ustalonym zakresem. Nowa powłoka nie służy do ukrywania rdzy: mocno osłabiony lub przedziurawiony metal wymaga oceny przed potwierdzeniem możliwych prac.",
      "Oferujemy również przygotowanie podwozia do ITV, czyli hiszpańskiego badania technicznego pojazdu, gdy problemem jest powierzchniowa korozja lub uszkodzona warstwa ochronna. Usuwanie rdzy i zabezpieczenie przed ITV dobieramy do rzeczywistego stanu podwozia. Nie gwarantuje to pozytywnego wyniku badania, które dotyczy całego samochodu. Wyślij zdjęcia przez WhatsApp do wstępnej oceny; ostateczny zakres potwierdzamy po oględzinach.",
    ],
  },
  nl: {
    heading: "Bodembescherming en roestbehandeling in Torrevieja",
    paragraphs: [
      "PaintLab behandelt de onderzijde van de auto tegen roest: we reinigen en bereiden het oppervlak voor, verwijderen en behandelen oppervlakkige roest en brengen een beschermende coating aan. Het coaten van de onderzijde en een anti-steenslagcoating helpen het metaal te beschermen tegen vocht, zout, straatvuil en verdere corrosie.",
      "We beoordelen eerst het metaal en de bestaande beschermlaag. De behandeling kan plaatselijk of over de hele onderzijde worden uitgevoerd, volgens de afgesproken omvang. Een nieuwe laag mag roest niet verbergen: sterk verzwakt of doorgeroest metaal moet eerst worden beoordeeld om geschikt werk te kunnen bepalen.",
      "We kunnen de onderzijde ook voorbereiden voor ITV, de Spaanse technische voertuigkeuring, bij oppervlakkige corrosie of beschadigde bescherming. Roestbehandeling en een nieuwe coating vóór ITV worden afgestemd op de werkelijke staat. Ze garanderen geen goedkeuring, want de keuring beoordeelt het hele voertuig. Stuur foto's via WhatsApp voor een eerste inschatting; na inspectie van de auto bevestigen we de definitieve werkzaamheden.",
    ],
  },
  it: {
    heading: "Protezione del sottoscocca e trattamento antiruggine a Torrevieja",
    paragraphs: [
      "PaintLab esegue il trattamento anticorrosione del sottoscocca: puliamo e prepariamo la superficie, rimuoviamo e trattiamo la ruggine superficiale e applichiamo un rivestimento protettivo. La verniciatura del sottoscocca e la protezione antipietrisco aiutano a proteggere il metallo da umidità, sale, sporco stradale e ulteriore corrosione.",
      "Prima controlliamo il metallo e il rivestimento esistente. Il trattamento può interessare singole zone o l'intero sottoscocca, secondo il lavoro concordato. La nuova copertura non deve nascondere la ruggine: il metallo molto indebolito o perforato richiede una valutazione prima di confermare gli interventi possibili.",
      "Possiamo anche preparare il sottoscocca per l'ITV, la revisione tecnica spagnola, quando il problema riguarda corrosione superficiale o protezione deteriorata. Il trattamento della ruggine e il rivestimento prima dell'ITV dipendono dallo stato effettivo. Non garantiscono il superamento della revisione, che valuta l'intero veicolo. Invia foto su WhatsApp per una prima valutazione; il lavoro definitivo viene confermato dopo l'ispezione dell'auto.",
    ],
  },
  nb: {
    heading: "Understellsbehandling og rustbeskyttelse i Torrevieja",
    paragraphs: [
      "PaintLab utfører rustbeskyttelse under bilen: Vi rengjør og klargjør overflaten, fjerner og behandler overflaterust og påfører et beskyttende belegg. Lakkering av undersiden og steinsprutbeskyttelse bidrar til å beskytte metallet mot fukt, salt, veismuss og videre korrosjon.",
      "Først undersøker vi metallet og det eksisterende belegget. Behandlingen kan gjelde enkelte områder eller hele undersiden, etter avtalt omfang. Et nytt lag skal ikke skjule rust: Sterkt svekket eller gjennomrustet metall må vurderes før vi kan bekrefte egnet arbeid.",
      "Vi kan også klargjøre understellet før ITV, den spanske tekniske kjøretøykontrollen, når problemet er overflaterust eller skadet beskyttelsesbelegg. Rustbehandling og belegg før ITV tilpasses den faktiske tilstanden. Arbeidet garanterer ikke godkjenning, siden kontrollen vurderer hele bilen. Send bilder på WhatsApp for en første vurdering; endelig arbeidsomfang bekreftes etter at bilen er undersøkt.",
    ],
  },
  fi: {
    heading: "Alustan ruostesuojaus ja pinnoitus Torreviejassa",
    paragraphs: [
      "PaintLab Torreviejassa (Torrevieja) tekee auton pohjan ruostesuojausta: puhdistamme ja valmistelemme pinnan, poistamme ja käsittelemme pintaruosteen sekä levitämme suojaavan pinnoitteen. Alustan maalaus ja kiveniskusuoja auttavat suojaamaan metallia kosteudelta, suolalta, tielialta ja korroosion etenemiseltä.",
      "Ensin tarkastamme metallin ja vanhan pinnoitteen. Käsittely voi koskea yksittäisiä kohtia tai koko pohjaa sovitun työn mukaan. Uudella kerroksella ei peitetä ruostetta: pahoin heikentynyt tai puhkiruostunut metalli on arvioitava ennen sopivien töiden vahvistamista.",
      "Tarjoamme myös alustan valmistelua ITV-tarkastukseen eli Espanjan ajoneuvokatsastukseen, kun kyse on pintakorroosiosta tai vaurioituneesta suojakerroksesta. Ruosteen käsittely auton pohjassa ja pinnoitus ennen ITV:tä suunnitellaan todellisen kunnon mukaan. Ne eivät takaa katsastuksen läpäisyä, sillä tarkastuksessa arvioidaan koko ajoneuvo. Lähetä kuvat WhatsAppissa alustavaa arviota varten; lopullinen työn laajuus vahvistetaan auton tarkastuksen jälkeen.",
    ],
  },
  da: {
    heading: "Undervognsbehandling og rustbeskyttelse i Torrevieja",
    paragraphs: [
      "PaintLab udfører korrosionsbeskyttelse under bilen: Vi rengør og klargør overfladen, fjerner og behandler overfladerust og påfører et beskyttende lag. Lakering af undersiden og stenslagsbeskyttelse hjælper med at beskytte metallet mod fugt, salt, vejsnavs og yderligere korrosion.",
      "Vi undersøger først metallet og den eksisterende belægning. Behandlingen kan omfatte enkelte områder eller hele undervognen efter det aftalte omfang. Et nyt lag skal ikke skjule rust: Stærkt svækket eller gennemtæret metal skal vurderes, før passende arbejde kan bekræftes.",
      "Vi tilbyder også klargøring af undervognen til ITV, det spanske tekniske bilsyn, når problemet er overfladerust eller beskadiget undervognscoating. Rustbehandling og beskyttelse før ITV tilpasses bilens faktiske tilstand. Det garanterer ikke en godkendelse, da synet vurderer hele køretøjet. Send billeder via WhatsApp for en indledende vurdering; det endelige arbejdsomfang bekræftes efter besigtigelse.",
    ],
  },
  sv: {
    heading: "Underredsbehandling och rostskydd i Torrevieja",
    paragraphs: [
      "PaintLab utför rostskyddsbehandling under bilen: Vi rengör och förbereder ytan, avlägsnar och behandlar ytrost och lägger på en skyddande beläggning. Lackering av undersidan och stenskottsskydd hjälper till att skydda metallen mot fukt, salt, vägsmuts och fortsatt korrosion.",
      "Först undersöker vi metallen och den befintliga beläggningen. Arbetet kan omfatta enskilda områden eller hela underredet enligt överenskommen omfattning. Ny underredsmassa ska inte dölja rost: Kraftigt försvagad eller genomrostad metall behöver bedömas innan lämpligt arbete kan bekräftas.",
      "Vi kan även förbereda underredet inför ITV, den spanska fordonsbesiktningen, när problemet gäller ytrost eller skadad skyddsbeläggning. Rostbehandling och nytt skydd före ITV anpassas till bilens faktiska skick. Det garanterar inte godkänd besiktning, eftersom hela fordonet bedöms. Skicka bilder via WhatsApp för en första bedömning; den slutliga arbetsomfattningen bekräftas efter undersökning av bilen.",
    ],
  },
  sk: {
    heading: "Antikorózna ochrana podvozku v Torrevieja",
    paragraphs: [
      "PaintLab vykonáva ochranu podvozku automobilu: vyčistíme a pripravíme povrch, odstránime a ošetríme povrchovú hrdzu a nanesieme ochranný náter. Náter podvozku a ochrana proti odletujúcim kamienkom pomáhajú chrániť kov pred vlhkosťou, soľou, cestnými nečistotami a ďalšou koróziou.",
      "Najprv skontrolujeme kov a pôvodnú ochrannú vrstvu. Ošetrenie môže zahŕňať jednotlivé miesta alebo celý podvozok podľa dohodnutého rozsahu. Nová vrstva nemá zakrývať hrdzu: silne oslabený alebo prehrdzavený kov treba posúdiť pred potvrdením vhodných prác.",
      "Ponúkame aj prípravu podvozku na ITV, španielsku technickú kontrolu vozidla, ak ide o povrchovú koróziu alebo poškodený ochranný náter. Ošetrenie hrdze a náter pred ITV prispôsobujeme skutočnému stavu. Nezaručujú úspešné absolvovanie kontroly, ktorá hodnotí celé vozidlo. Pošlite fotografie cez WhatsApp na predbežné posúdenie; konečný rozsah potvrdíme po obhliadke auta.",
    ],
  },
  hu: {
    heading: "Alvázvédelem és rozsdakezelés Torreviejában",
    paragraphs: [
      "A PaintLab Torreviejában (Torrevieja) vállal alvázvédelmet: megtisztítjuk és előkészítjük a felületet, eltávolítjuk és kezeljük a felületi rozsdát, majd védőbevonatot viszünk fel. Az alváz festése és a kőfelverődés elleni bevonat segít óvni a fémet a nedvességtől, sótól, közúti szennyeződésektől és a további korróziótól.",
      "Először megvizsgáljuk a fémet és a meglévő bevonatot. A kezelés egyes részekre vagy a teljes alvázra is kiterjedhet a megállapodás szerint. Az új réteg nem szolgálhat a rozsda elfedésére: az erősen meggyengült vagy átrozsdásodott fémet előbb fel kell mérni a megfelelő munka meghatározásához.",
      "Az alváz ITV-re, vagyis a spanyol műszaki vizsgára történő előkészítését is vállaljuk, ha felületi korrózió vagy sérült védőréteg a probléma. A vizsga előtti rozsdakezelést és bevonatot az autó állapotához igazítjuk. Ez nem garantálja a sikeres vizsgát, mert azon a teljes járművet értékelik. Küldjön fotókat WhatsAppon az előzetes felméréshez; a végleges munkatartalmat az autó megvizsgálása után erősítjük meg.",
    ],
  },
  bg: {
    heading: "Антикорозионна защита на дъното в Торевиеха",
    paragraphs: [
      "PaintLab в Торевиеха (Torrevieja) извършва защита на дъното на автомобила: почистваме и подготвяме повърхността, отстраняваме и обработваме повърхностната ръжда и нанасяме защитно покритие. Боядисването на дъното и антигравийното покритие помагат да се предпази металът от влага, сол, пътни замърсявания и по-нататъшна корозия.",
      "Първо оглеждаме метала и старото покритие. Обработката може да обхваща отделни участъци или цялото дъно според договорения обем. Новият слой не трябва да прикрива ръжда: силно отслабен или пробит от корозия метал изисква оценка, преди да се потвърдят подходящите работи.",
      "Предлагаме и подготовка на дъното за ITV — испанския технически преглед на автомобила — при повърхностна корозия или повреден защитен слой. Обработката на ръжда и покритието преди ITV зависят от действителното състояние. Те не гарантират успешно преминаване, защото прегледът оценява целия автомобил. Изпратете снимки по WhatsApp за предварителна оценка; окончателният обем се потвърждава след оглед.",
    ],
  },
  pt: {
    heading: "Proteção da parte inferior do carro em Torrevieja",
    paragraphs: [
      "A PaintLab realiza tratamento anticorrosivo da parte inferior do automóvel: limpamos e preparamos a superfície, removemos e tratamos a ferrugem superficial e aplicamos um revestimento protetor. A pintura da parte inferior e a proteção antigravilha ajudam a proteger o metal da humidade, do sal, da sujidade da estrada e de mais corrosão.",
      "Primeiro observamos o metal e o revestimento existente. O tratamento pode abranger zonas específicas ou toda a parte inferior, conforme o trabalho acordado. Uma nova camada não deve esconder ferrugem: metal muito enfraquecido ou perfurado tem de ser avaliado antes de se confirmarem os trabalhos adequados.",
      "Também preparamos a parte inferior para a ITV, a inspeção técnica espanhola, quando o problema é corrosão superficial ou proteção deteriorada. O tratamento da ferrugem e o revestimento antes da ITV dependem do estado real do carro. Não garantem a aprovação, pois a inspeção avalia todo o veículo. Envie fotografias pelo WhatsApp para uma primeira avaliação; o âmbito final confirma-se após a inspeção do automóvel na oficina.",
    ],
  },
  el: {
    heading: "Αντισκωριακή προστασία κάτω μέρους αυτοκινήτου στην Torrevieja",
    paragraphs: [
      "Το PaintLab αναλαμβάνει την προστασία του κάτω μέρους του αυτοκινήτου: καθαρίζουμε και προετοιμάζουμε την επιφάνεια, αφαιρούμε και αντιμετωπίζουμε την επιφανειακή σκουριά και εφαρμόζουμε προστατευτική επίστρωση. Η βαφή του κάτω μέρους και η προστασία από χαλίκια βοηθούν στην προστασία του μετάλλου από υγρασία, αλάτι, ρύπους του δρόμου και περαιτέρω διάβρωση.",
      "Ελέγχουμε πρώτα το μέταλλο και την υπάρχουσα επίστρωση. Η επεξεργασία μπορεί να αφορά επιμέρους σημεία ή ολόκληρο το κάτω μέρος, ανάλογα με τη συμφωνημένη εργασία. Το νέο στρώμα δεν πρέπει να κρύβει σκουριά: πολύ εξασθενημένο ή διάτρητο μέταλλο χρειάζεται αξιολόγηση πριν επιβεβαιωθούν οι κατάλληλες εργασίες.",
      "Προετοιμάζουμε επίσης το κάτω μέρος για ITV, τον ισπανικό τεχνικό έλεγχο οχημάτων, όταν υπάρχει επιφανειακή διάβρωση ή φθαρμένη προστατευτική επίστρωση. Η αντιμετώπιση της σκουριάς και η επίστρωση πριν από το ITV εξαρτώνται από την πραγματική κατάσταση. Δεν εγγυώνται επιτυχή έλεγχο, καθώς αξιολογείται ολόκληρο το όχημα. Στείλτε φωτογραφίες μέσω WhatsApp για αρχική εκτίμηση· η τελική εργασία επιβεβαιώνεται μετά τον έλεγχο του αυτοκινήτου.",
    ],
  },
  cs: {
    heading: "Antikorozní ochrana podvozku v Torrevieja",
    paragraphs: [
      "PaintLab provádí ochranu podvozku automobilu: vyčistíme a připravíme povrch, odstraníme a ošetříme povrchovou rez a naneseme ochranný nástřik. Nátěr podvozku a ochrana proti odletujícím kamínkům pomáhají chránit kov před vlhkostí, solí, silničními nečistotami a další korozí.",
      "Nejprve zkontrolujeme kov a původní ochrannou vrstvu. Ošetření může zahrnovat jednotlivá místa nebo celý podvozek podle dohodnutého rozsahu. Nová vrstva nemá zakrývat rez: silně oslabený nebo prorezavělý kov je třeba posoudit před potvrzením vhodných prací.",
      "Nabízíme také přípravu podvozku na ITV, španělskou technickou kontrolu vozidla, pokud jde o povrchovou korozi nebo poškozený ochranný nátěr. Ošetření rzi a nástřik před ITV přizpůsobujeme skutečnému stavu. Nezaručují úspěšné absolvování kontroly, která hodnotí celé vozidlo. Pošlete fotografie přes WhatsApp k předběžnému posouzení; konečný rozsah potvrdíme po prohlídce auta.",
    ],
  },
};
