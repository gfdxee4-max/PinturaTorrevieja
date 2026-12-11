import type { Locale } from "@/config/locales";

type Copy = {
  trust: readonly [string, string, string, string, string, string];
  body: string;
  paint: string;
  fullPaint: string;
  frame: readonly [string, string];
  metal: string;
};

const translations: Record<Exclude<Locale, "es">, Copy> = {
  en: {
    trust: ["Real repairs", "Compare before-and-after photos of work completed at PaintLab.", "Initial assessment from photos", "Send an overall photo and a close-up via WhatsApp.", "By appointment in Torrevieja", "We confirm the scope after inspecting your car."],
    body: "The impact dented the BMW’s front wing and distorted its contour. The before-and-after photos show the restored shape and the finished paintwork.",
    paint: "We repaired and painted the left rear quarter panel on this Tesla Model 3. Compare the finish with the panels next to it.",
    fullPaint: "This BMW E46 Cabriolet had a full respray at PaintLab. The photos show the finished car. Preparation and disassembly are assessed separately for each vehicle.",
    frame: ["Does a misaligned door mean my car needs chassis straightening?", "Not necessarily. We inspect the panel, its mounts and the body structure to find the cause. Photos help locate the damage but cannot confirm the vehicle’s geometry."],
    metal: "Photos show visible rust but may not reveal the condition of the surrounding metal. We inspect the area before confirming whether welding is suitable and how much metal needs attention.",
  },
  ru: {
    trust: ["Реальные работы", "Сравните фотографии до и после ремонта в PaintLab.", "Предварительная оценка по фото", "Пришлите общий снимок и крупный план в WhatsApp.", "Приём по записи в Торревьехе", "Объём работ подтвердим после осмотра автомобиля."],
    body: "Удар деформировал переднее крыло BMW и нарушил его контур. На фото до и после видны восстановленная форма крыла и результат покраски.",
    paint: "На этой Tesla Model 3 отремонтировали и покрасили левое заднее крыло. На фото можно сравнить покрытие с соседними деталями.",
    fullPaint: "В PaintLab полностью покрасили этот BMW E46 Cabriolet. На фото показан результат; объём подготовки и разборки оцениваем отдельно для каждого автомобиля.",
    frame: ["Если дверь перекошена, нужен ли стапельный ремонт?", "Не обязательно. При осмотре выясняем, связана ли проблема с самой деталью, её креплениями или кузовной структурой. По фото можно увидеть зону повреждения, но нельзя подтвердить геометрию кузова."],
    metal: "На фото видна ржавчина, но состояние металла вокруг неё не всегда понятно. Осматриваем участок, прежде чем решать, подходит ли сварка и какую зону нужно ремонтировать.",
  },
  uk: {
    trust: ["Реальні виконані роботи", "Порівняйте фото до та після ремонту в PaintLab.", "Попередня оцінка за фото", "Надішліть загальне фото й знімок крупним планом у WhatsApp.", "Прийом за записом у Торрев’єсі", "Підтвердимо обсяг робіт після огляду автомобіля."],
    body: "Удар деформував переднє крило BMW і спотворив його контур. На фото до та після видно відновлену форму крила й результат фарбування.",
    paint: "На цій Tesla Model 3 відремонтували й пофарбували ліве заднє крило. На фото можна порівняти покриття із сусідніми деталями.",
    fullPaint: "Цей BMW E46 Cabriolet повністю пофарбували в PaintLab. На фото видно результат, а обсяг підготовки та розбирання оцінюємо окремо для кожного автомобіля.",
    frame: ["Чи потрібен стапель, якщо двері перекошені?", "Не обов’язково. Під час огляду визначаємо, чи проблема в самій деталі, її кріпленнях або структурі кузова. Фото допомагають знайти пошкоджену ділянку, але не дають змоги підтвердити геометрію кузова."],
    metal: "Фото показує видиму іржу, але за ним не завжди можна оцінити стан металу навколо. Оглядаємо ділянку, перш ніж визначити, чи можливе зварювання та яку частину потрібно ремонтувати.",
  },
  de: {
    trust: ["Echte Reparaturbeispiele", "Vergleichen Sie Vorher-Nachher-Fotos von Arbeiten bei PaintLab.", "Erste Einschätzung anhand von Fotos", "Schicken Sie uns eine Gesamtaufnahme und ein Detailfoto per WhatsApp.", "Termine nach Absprache in Torrevieja", "Den Arbeitsumfang bestätigen wir nach der Besichtigung."],
    body: "Der Stoß hat den vorderen Kotflügel dieses BMW eingedrückt und seine Kontur verzogen. Die Vorher-Nachher-Fotos zeigen die wiederhergestellte Form und das Lackierergebnis.",
    paint: "Bei diesem Tesla Model 3 haben wir das linke hintere Seitenteil instand gesetzt und lackiert. Auf den Fotos lässt sich das Lackbild mit den angrenzenden Teilen vergleichen.",
    fullPaint: "Dieses BMW E46 Cabriolet wurde bei PaintLab komplett lackiert. Die Bilder zeigen das fertige Fahrzeug. Den Aufwand für Vorbereitung und Demontage beurteilen wir bei jedem Auto einzeln.",
    frame: ["Muss mein Auto auf die Richtbank, wenn eine Tür nicht richtig sitzt?", "Nicht unbedingt. Bei der Besichtigung unterscheiden wir zwischen Schäden am Bauteil, an seinen Befestigungen und an der Karosseriestruktur. Fotos zeigen den betroffenen Bereich, reichen aber nicht aus, um die Geometrie zu beurteilen."],
    metal: "Auf Fotos ist sichtbarer Rost erkennbar, nicht immer aber der Zustand des umliegenden Blechs. Wir prüfen die Stelle, bevor wir beurteilen, ob Schweißen infrage kommt und welcher Bereich instand gesetzt werden muss.",
  },
  fr: {
    trust: ["Des réparations bien réelles", "Comparez les photos avant et après intervention chez PaintLab.", "Première estimation sur photos", "Envoyez une vue d’ensemble et un gros plan par WhatsApp.", "Sur rendez-vous à Torrevieja", "Nous confirmons l’étendue des travaux après examen du véhicule."],
    body: "Le choc a enfoncé l’aile avant de cette BMW et déformé son profil. Les photos avant et après montrent la forme retrouvée et le résultat de la peinture.",
    paint: "Sur cette Tesla Model 3, nous avons réparé et peint l’aile arrière gauche. Les photos permettent de comparer la finition avec celle des éléments voisins.",
    fullPaint: "Cette BMW E46 Cabriolet a reçu une peinture complète chez PaintLab. Les photos montrent le résultat. La préparation et le démontage sont évalués au cas par cas.",
    frame: ["Une porte mal alignée impose-t-elle un passage au marbre ?", "Pas forcément. À l’examen, nous distinguons un dommage de l’élément, de ses fixations ou de la structure. Les photos aident à repérer la zone touchée, mais ne permettent pas de vérifier la géométrie de la caisse."],
    metal: "Une photo montre la rouille visible, mais pas toujours l’état de la tôle autour. Nous examinons la zone avant de confirmer si une soudure est possible et quelle partie doit être reprise.",
  },
  pl: {
    trust: ["Rzeczywiste realizacje", "Porównaj zdjęcia przed naprawą i po niej w PaintLab.", "Wstępna ocena na podstawie zdjęć", "Wyślij przez WhatsApp zdjęcie całego auta i zbliżenie uszkodzenia.", "Przyjmujemy po umówieniu w Torrevieja", "Zakres prac potwierdzimy po oględzinach samochodu."],
    body: "Uderzenie w przedni błotnik BMW spowodowało wgniecenie i zniekształciło jego profil. Zdjęcia przed naprawą i po niej pokazują przywrócony kształt i efekt lakierowania.",
    paint: "W tej Tesli Model 3 naprawiliśmy i polakierowaliśmy lewy tylny błotnik. Na zdjęciach można porównać wykończenie z sąsiednimi elementami.",
    fullPaint: "W PaintLab polakierowaliśmy całe BMW E46 Cabriolet. Zdjęcia pokazują efekt, a zakres przygotowania i demontażu oceniamy osobno dla każdego samochodu.",
    frame: ["Czy źle spasowane drzwi oznaczają konieczność naprawy na ramie blacharskiej?", "Niekoniecznie. Podczas oględzin sprawdzamy, czy uszkodzony jest element, jego mocowania czy struktura nadwozia. Zdjęcia pomagają wskazać uszkodzony obszar, ale nie pozwalają potwierdzić geometrii nadwozia."],
    metal: "Zdjęcie pokazuje widoczną rdzę, lecz nie zawsze pozwala ocenić stan otaczającej blachy. Oglądamy miejsce uszkodzenia, zanim zdecydujemy, czy możliwe jest spawanie i jaki obszar wymaga naprawy.",
  },
  nl: {
    trust: ["Echte herstelprojecten", "Bekijk het verschil tussen vóór en na het herstel bij PaintLab.", "Eerste inschatting op basis van foto’s", "Stuur via WhatsApp een overzichtsfoto en een close-up.", "Op afspraak in Torrevieja", "Na inspectie bevestigen we welke werkzaamheden nodig zijn."],
    body: "De klap veroorzaakte een deuk in het voorspatbord van deze BMW en vervormde de lijn van het paneel. Op de voor-en-nafoto’s zie je de herstelde vorm en het spuitresultaat.",
    paint: "Bij deze Tesla Model 3 is het linker achterscherm hersteld en gespoten. Vergelijk op de foto’s de afwerking met die van de aangrenzende panelen.",
    fullPaint: "Deze BMW E46 Cabriolet is bij PaintLab volledig overgespoten. De foto’s tonen het resultaat. Hoeveel voorbereiding en demontage nodig zijn, beoordelen we per auto.",
    frame: ["Moet mijn auto op de richtbank als een portier scheef zit?", "Niet per se. Bij inspectie kijken we of het probleem in het onderdeel, de bevestigingen of de carrosseriestructuur zit. Foto’s helpen de schade te lokaliseren, maar tonen niet of de carrosseriegeometrie klopt."],
    metal: "Op een foto zie je de zichtbare roest, maar niet altijd hoe het omliggende metaal eraan toe is. We inspecteren de plek voordat we bepalen of lassen mogelijk is en welk deel hersteld moet worden.",
  },
  it: {
    trust: ["Lavori realmente eseguiti", "Confronta le foto prima e dopo l’intervento in PaintLab.", "Prima valutazione dalle foto", "Invia su WhatsApp una foto d’insieme e un dettaglio del danno.", "Su appuntamento a Torrevieja", "Confermiamo l’entità del lavoro dopo aver esaminato l’auto."],
    body: "L’urto ha ammaccato il parafango anteriore della BMW e ne ha alterato il profilo. Le foto del prima e del dopo mostrano la forma ripristinata e il risultato della verniciatura.",
    paint: "Su questa Tesla Model 3 abbiamo riparato e verniciato il parafango posteriore sinistro. Nelle foto puoi confrontare la finitura con quella dei pannelli adiacenti.",
    fullPaint: "Verniciatura completa di una BMW E46 Cabriolet eseguita da PaintLab. Le immagini mostrano il risultato; preparazione e smontaggio si valutano caso per caso.",
    frame: ["Una portiera disallineata richiede il banco di riscontro?", "Non necessariamente. Durante il controllo verifichiamo se il problema riguarda il pezzo, i suoi fissaggi o la struttura della scocca. Le foto aiutano a individuare l’area, ma non consentono di verificare la geometria."],
    metal: "La foto mostra la ruggine visibile, ma non sempre lo stato della lamiera circostante. Esaminiamo la zona prima di stabilire se è possibile saldare e quale parte va riparata.",
  },
  nb: {
    trust: ["Ekte reparasjoner", "Sammenlign før- og etterbilder fra jobber utført hos PaintLab.", "Foreløpig vurdering fra bilder", "Send et oversiktsbilde og et nærbilde på WhatsApp.", "Timebestilling i Torrevieja", "Vi bekrefter omfanget etter å ha undersøkt bilen."],
    body: "Sammenstøtet ga denne BMW-en en bulk i forskjermen og endret formen på skjermen. Før- og etterbildene viser den gjenopprettede formen og resultatet av lakkeringen.",
    paint: "På denne Tesla Model 3 reparerte og lakkerte vi venstre bakskjerm. Bildene lar deg sammenligne overflaten med delene rundt.",
    fullPaint: "Denne BMW E46 Cabriolet ble hellakkert hos PaintLab. Bildene viser resultatet. Forarbeid og demontering vurderes særskilt for hver bil.",
    frame: ["Betyr en skjev dør at bilen må i rettebenk?", "Ikke nødvendigvis. Ved inspeksjon undersøker vi om feilen sitter i delen, festene eller karosseristrukturen. Bilder hjelper oss å finne skadeområdet, men kan ikke bekrefte geometrien."],
    metal: "Et bilde viser synlig rust, men ikke alltid tilstanden til metallet rundt. Vi undersøker området før vi avgjør om det kan sveises og hvor mye som må repareres.",
  },
  fi: {
    trust: ["Todellisia korjaustöitä", "Vertaa ennen ja jälkeen otettuja kuvia PaintLabin töistä.", "Alustava arvio kuvista", "Lähetä WhatsAppissa yleiskuva autosta ja lähikuva vauriosta.", "Palvelu ajanvarauksella Torreviejassa", "Vahvistamme työn laajuuden auton tarkastuksen jälkeen."],
    body: "Isku painoi tämän BMW:n etulokasuojan lommolle ja vääristi sen muotoa. Ennen ja jälkeen otetut kuvat näyttävät palautetun muodon ja maalauksen lopputuloksen.",
    paint: "Tämän Tesla Model 3:n vasen takalokasuoja korjattiin ja maalattiin. Kuvista voi verrata viimeistelyä viereisiin korinosiin.",
    fullPaint: "Tämä BMW E46 Cabriolet ylimaalattiin PaintLabissa. Kuvissa näkyy lopputulos. Pohjatöiden ja purkamisen tarve arvioidaan autokohtaisesti.",
    frame: ["Tarvitaanko korinoikaisupenkkiä, jos ovi on vinossa?", "Ei välttämättä. Tarkastuksessa selvitetään, onko vika osassa, sen kiinnityksissä vai korin rakenteessa. Kuvat auttavat paikantamaan vaurion, mutta niistä ei voi varmistaa korin geometriaa."],
    metal: "Kuvassa näkyy pintaan asti tullut ruoste, mutta ympäröivän pellin kunto ei aina selviä. Tarkastamme kohdan ennen kuin arvioimme, sopiiko hitsaus ja mitä aluetta pitää korjata.",
  },
  da: {
    trust: ["Konkrete reparationer", "Se før- og efterbilleder af arbejde udført hos PaintLab.", "Foreløbig vurdering ud fra billeder", "Send et oversigtsbillede og et nærbillede via WhatsApp.", "Efter aftale i Torrevieja", "Vi bekræfter arbejdets omfang efter at have undersøgt bilen."],
    body: "Slaget gav denne BMW en bule i forskærmen og ændrede panelets form. Før- og efterbillederne viser den genskabte form og lakeringens resultat.",
    paint: "På denne Tesla Model 3 reparerede og lakerede vi venstre bagskærm. Sammenlign overfladen med panelerne ved siden af på billederne.",
    fullPaint: "Denne BMW E46 Cabriolet blev hellakeret hos PaintLab. Billederne viser resultatet. Forarbejde og afmontering vurderes for hver enkelt bil.",
    frame: ["Skal bilen på opretningsbænk, hvis en dør sidder skævt?", "Ikke nødvendigvis. Vi undersøger, om problemet skyldes selve delen, dens fastgørelser eller karrosseriets struktur. Billeder hjælper med at lokalisere skaden, men kan ikke bekræfte geometrien."],
    metal: "Et billede viser den synlige rust, men ikke altid metallets tilstand omkring den. Vi undersøger området, før vi vurderer, om det kan svejses, og hvad der skal repareres.",
  },
  sv: {
    trust: ["Verkliga reparationsjobb", "Jämför före- och efterbilder från arbeten som PaintLab har utfört.", "Första bedömning utifrån bilder", "Skicka en översiktsbild och en närbild via WhatsApp.", "Tidsbokning i Torrevieja", "Vi bekräftar arbetets omfattning efter att ha undersökt bilen."],
    body: "Smällen bucklade till framskärmen på denna BMW och förändrade dess kontur. Före- och efterbilderna visar den återställda formen och lackeringsresultatet.",
    paint: "På denna Tesla Model 3 reparerade och lackerade vi vänster bakskärm. På bilderna går det att jämföra ytan med delarna intill.",
    fullPaint: "Den här BMW E46 Cabriolet hellackerades hos PaintLab. Bilderna visar resultatet. Förarbete och demontering bedöms för varje bil.",
    frame: ["Behöver bilen riktbänk om en dörr sitter snett?", "Inte nödvändigtvis. Vid kontrollen bedömer vi om felet finns i delen, infästningarna eller karossens struktur. Bilder hjälper oss att hitta skadeområdet, men kan inte bekräfta karossens geometri."],
    metal: "Ett foto visar synlig rost, men inte alltid skicket på plåten runt omkring. Vi undersöker området innan vi bedömer om det går att svetsa och vilken del som behöver repareras.",
  },
  sk: {
    trust: ["Skutočné opravy", "Porovnajte fotografie pred opravou a po nej v PaintLab.", "Predbežné posúdenie podľa fotiek", "Pošlite cez WhatsApp celkový záber auta aj detail poškodenia.", "Prijímame na objednávku v Torrevieji", "Rozsah prác potvrdíme po obhliadke auta."],
    body: "Náraz preliačil predný blatník tohto BMW a pozmenil jeho tvar. Fotky pred opravou a po nej ukazujú obnovený tvar a výsledný lak.",
    paint: "Na tomto vozidle Tesla Model 3 sme opravili a nalakovali ľavý zadný blatník. Na fotkách môžete porovnať povrch so susednými dielmi.",
    fullPaint: "Toto BMW E46 Cabriolet sme v PaintLab celé prelakovali. Fotky ukazujú výsledok. Rozsah prípravy a demontáže posudzujeme pri každom aute zvlášť.",
    frame: ["Treba auto dať na rovnaciu stolicu, ak dvere nesedia?", "Nie nevyhnutne. Pri obhliadke zisťujeme, či je problém v diele, jeho uchytení alebo v konštrukcii karosérie. Fotky pomôžu nájsť poškodené miesto, no geometriu karosérie nepotvrdia."],
    metal: "Na fotke vidno hrdzu, ale nie vždy stav plechu okolo nej. Miesto skontrolujeme, kým rozhodneme, či je zváranie vhodné a ktorú časť treba opraviť.",
  },
  hu: {
    trust: ["Valóban elvégzett munkák", "Hasonlítsa össze a PaintLab javításai előtt és után készült fotókat.", "Előzetes felmérés fényképek alapján", "Küldjön WhatsAppon egy képet az egész autóról és egy közelit a sérülésről.", "Előzetes időpont-egyeztetéssel Torreviejában", "A munka pontos terjedelmét az autó átvizsgálása után erősítjük meg."],
    body: "Az ütés behorpasztotta ennek a BMW-nek az első sárvédőjét, és megtörte az elem vonalát. Az előtte-utána képeken látszik a helyreállított forma és a fényezés eredménye.",
    paint: "Ennél a Tesla Model 3-nál a bal hátsó sárvédőt javítottuk és fényeztük. A képeken összehasonlítható a felület a szomszédos elemekkel.",
    fullPaint: "Ez a BMW E46 Cabriolet teljes fényezést kapott a PaintLabnál. A képek a kész autót mutatják. Az előkészítés és a szétszerelés mértékét autónként mérjük fel.",
    frame: ["Húzatópadra kell tenni az autót, ha ferdén áll egy ajtó?", "Nem feltétlenül. Megvizsgáljuk, hogy maga az elem, a rögzítése vagy a karosszéria szerkezete sérült-e. A fotó segít megtalálni az érintett területet, de a karosszéria geometriája nem állapítható meg belőle."],
    metal: "A fénykép megmutatja a látható rozsdát, de a környező lemez állapotát nem mindig. A helyszín vizsgálata után dönthető el, alkalmas-e a terület hegesztésre, és meddig terjedjen a javítás.",
  },
  bg: {
    trust: ["Реално извършени ремонти", "Сравнете снимките преди и след ремонт в PaintLab.", "Предварителна оценка по снимки", "Изпратете обща снимка и близък план по WhatsApp.", "Прием с уговорен час в Торевиеха", "Потвърждаваме обхвата след оглед на автомобила."],
    body: "Ударът е вдлъбнал предния калник на това BMW и е нарушил контура му. Снимките преди и след ремонта показват възстановената форма и резултата от боядисването.",
    paint: "На този Tesla Model 3 ремонтирахме и боядисахме левия заден калник. На снимките можете да сравните покритието със съседните детайли.",
    fullPaint: "Този BMW E46 Cabriolet е цялостно боядисан в PaintLab. Снимките показват резултата. Обхватът на подготовката и демонтажа се оценява за всеки автомобил поотделно.",
    frame: ["Ако вратата стои накриво, необходим ли е стенд за изправяне на купето?", "Не непременно. При огледа проверяваме дали проблемът е в детайла, неговите крепежи или конструкцията на купето. Снимките помагат да се намери увредената зона, но не потвърждават геометрията на купето."],
    metal: "Снимката показва видимата ръжда, но не винаги състоянието на околния метал. Оглеждаме мястото, преди да преценим дали е подходящо за заваряване и коя част трябва да се ремонтира.",
  },
  pt: {
    trust: ["Trabalhos reais", "Compare as fotografias de antes e depois das reparações feitas na PaintLab.", "Avaliação inicial por fotografias", "Envie uma vista geral e um grande plano por WhatsApp.", "Atendimento por marcação em Torrevieja", "Confirmamos o âmbito do trabalho depois de inspecionar o automóvel."],
    body: "O impacto amolgou o guarda-lamas dianteiro deste BMW e alterou o contorno da peça. As fotografias de antes e depois mostram a forma recuperada e o acabamento da pintura.",
    paint: "Neste Tesla Model 3, reparámos e pintámos o guarda-lamas traseiro esquerdo. Nas fotografias pode comparar o acabamento com o das peças adjacentes.",
    fullPaint: "Este BMW E46 Cabriolet recebeu uma pintura completa na PaintLab. As imagens mostram o resultado. O trabalho de preparação e desmontagem é avaliado para cada automóvel.",
    frame: ["Uma porta desalinhada significa que o carro precisa de uma bancada de endireitamento?", "Não necessariamente. Na inspeção verificamos se o problema está na peça, nas fixações ou na estrutura da carroçaria. As fotografias ajudam a localizar os danos, mas não confirmam a geometria."],
    metal: "A fotografia mostra a ferrugem visível, mas nem sempre revela o estado do metal em redor. Inspecionamos a zona antes de confirmar se pode ser reparada por soldadura e que parte precisa de intervenção.",
  },
  el: {
    trust: ["Πραγματικές επισκευές", "Συγκρίνετε φωτογραφίες πριν και μετά από επισκευές στο PaintLab.", "Πρώτη εκτίμηση από φωτογραφίες", "Στείλτε μια γενική και μια κοντινή φωτογραφία μέσω WhatsApp.", "Με ραντεβού στην Τορεβιέχα", "Επιβεβαιώνουμε την έκταση των εργασιών μετά τον έλεγχο του αυτοκινήτου."],
    body: "Το χτύπημα βαθούλωσε το μπροστινό φτερό της BMW και αλλοίωσε το περίγραμμά του. Στις φωτογραφίες πριν και μετά φαίνονται το αποκατεστημένο σχήμα και το αποτέλεσμα της βαφής.",
    paint: "Σε αυτό το Tesla Model 3 επισκευάσαμε και βάψαμε το αριστερό πίσω φτερό. Στις φωτογραφίες μπορείτε να συγκρίνετε το φινίρισμα με τα διπλανά τμήματα.",
    fullPaint: "Αυτό το BMW E46 Cabriolet βάφτηκε ολόκληρο στο PaintLab. Οι φωτογραφίες δείχνουν το αποτέλεσμα. Η προετοιμασία και η αποσυναρμολόγηση αξιολογούνται ξεχωριστά για κάθε όχημα.",
    frame: ["Αν η πόρτα δεν ευθυγραμμίζεται, χρειάζεται το αυτοκίνητο καλίμπρα;", "Όχι απαραίτητα. Στον έλεγχο διαπιστώνουμε αν το πρόβλημα αφορά το εξάρτημα, τα σημεία στερέωσής του ή τη δομή του αμαξώματος. Οι φωτογραφίες βοηθούν στον εντοπισμό της ζημιάς, αλλά δεν επιβεβαιώνουν τη γεωμετρία."],
    metal: "Μια φωτογραφία δείχνει την ορατή σκουριά, όχι πάντα όμως την κατάσταση του μετάλλου γύρω της. Ελέγχουμε την περιοχή πριν αποφασίσουμε αν ενδείκνυται συγκόλληση και ποιο τμήμα χρειάζεται επισκευή.",
  },
  cs: {
    trust: ["Skutečně provedené opravy", "Porovnejte fotografie před opravou a po ní v PaintLab.", "Předběžné posouzení podle fotek", "Pošlete přes WhatsApp celkový snímek auta a detail poškození.", "Příjem po objednání v Torrevieje", "Rozsah práce potvrdíme po prohlídce vozu."],
    body: "Náraz promáčkl přední blatník tohoto BMW a narušil jeho tvar. Fotky před opravou a po ní ukazují obnovený tvar i výsledek lakování.",
    paint: "U tohoto vozu Tesla Model 3 jsme opravili a nalakovali levý zadní blatník. Na fotkách můžete porovnat povrch s okolními díly.",
    fullPaint: "Toto BMW E46 Cabriolet jsme v PaintLab kompletně přelakovali. Snímky ukazují výsledek. Rozsah přípravy a demontáže hodnotíme u každého vozu zvlášť.",
    frame: ["Musí auto na rovnací stolici, když dveře nesedí?", "Ne nutně. Při prohlídce rozlišujeme závadu na dílu, jeho uchycení nebo na konstrukci karoserie. Fotky pomohou najít poškozené místo, geometrii karoserie ale nepotvrdí."],
    metal: "Na fotografii je vidět rez, ale ne vždy stav okolního plechu. Místo nejprve prohlédneme, abychom mohli posoudit, zda lze použít svařování a kterou část je potřeba opravit.",
  },
};

export function getRepairEvidence(locale: Locale) {
  return locale === "es" ? undefined : translations[locale];
}

const projectSlugs = {
  body: "reparacion-pintura-aleta-delantera-bmw-torrevieja",
  paint: "reparacion-pintura-aleta-trasera-tesla-model-3",
  fullPaint: "polnaya-pokraska-bmw-e46-cabriolet-torrevieja",
};

export function getRepairEvidenceCaption(locale: Locale, service: string, project: string) {
  if (service !== "body" && service !== "paint" && service !== "fullPaint") return undefined;
  return project === projectSlugs[service] ? getRepairEvidence(locale)?.[service] : undefined;
}
