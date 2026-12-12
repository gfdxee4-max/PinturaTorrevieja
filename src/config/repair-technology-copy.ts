import type { Locale } from "@/config/locales";

type RepairTechnologyCopy = {
  paint: string;
  sample: string;
  fullPaint: string;
  body: string;
  frame: string;
  metal: string;
};

const copy: Record<Exclude<Locale, "es">, RepairTechnologyCopy> = {
  en: {
    paint: "Sanding and cleaning help the new finish adhere, while masking protects neighbouring panels. Where primer is needed, it is selected for the material and condition of the surface. In a basecoat-and-clearcoat finish, the basecoat supplies the colour and the clearcoat protects it and determines the gloss. The final check looks at evenness, edges and how the panel matches those next to it.",
    sample: "When several shades are plausible, a spray-out sample can be compared with a panel on the car before the final colour is applied.",
    fullPaint: "Different areas need different preparation. Lifting clearcoat on the roof or bonnet may need partial removal, while poorly bonded previous paint on the sides must be addressed before repainting. Plastic bumpers need preparation suited to the material. Sound, well-adhered paint does not necessarily need to be stripped.",
    body: "Restoring the contour of a wing or door corrects that panel. If the impact moved its mounting points or deformed the surrounding structure, the panel looking right does not mean the underlying damage has been resolved.",
    frame: "A door that closes properly or even-looking panel gaps do not prove that the body geometry has been restored. With structural damage, verification requires measurements at the affected points and reference data for the vehicle.",
    metal: "When rust is superficial and the sheet metal retains its thickness, cleaning and protection may be enough. Thinning or perforation requires an assessment of whether to repair the metal or replace the affected section. Corrosion protection comes afterwards; it cannot restore lost strength.",
  },
  ru: {
    paint: "Шлифование и очистка помогают новому покрытию держаться на поверхности, а соседние детали закрывают от попадания краски. При необходимости грунт выбирают по материалу детали и состоянию основания. В двухслойном покрытии базовая краска задаёт цвет, а лак защищает её и определяет блеск. На готовой детали проверяют равномерность покрытия, кромки и сочетание с соседними деталями.",
    sample: "Если подходят несколько вариантов оттенка, перед окраской можно сравнить пробный выкрас с деталью самого автомобиля.",
    fullPaint: "Разные зоны автомобиля требуют разной подготовки. Отслоившийся лак на крыше или капоте может потребоваться частично удалить, а плохо держащееся старое покрытие на боковинах нужно исправить до окраски. Подготовку пластиковых бамперов подбирают по материалу. Прочное покрытие не обязательно снимать полностью.",
    body: "Восстановление контура крыла или двери исправляет форму самой детали. Если удар сместил крепления или деформировал прилегающую структуру кузова, одного восстановления формы недостаточно.",
    frame: "Нормальное закрывание двери и ровные на вид зазоры не подтверждают восстановление геометрии кузова. При структурных повреждениях для проверки нужны измерения в затронутых точках и контрольные данные для конкретного автомобиля.",
    metal: "Если ржавчина поверхностная и металл сохранил толщину, может хватить очистки и защиты. При истончении или сквозной коррозии сначала оценивают, можно ли восстановить металл или нужно заменить участок. Защитное покрытие наносят после этого: оно не возвращает металлу утраченную прочность.",
  },
  uk: {
    paint: "Шліфування й очищення допомагають новому покриттю триматися на поверхні, а сусідні деталі закривають від потрапляння фарби. За потреби ґрунт добирають за матеріалом деталі та станом основи. У двошаровому покритті база дає колір, а лак захищає її та визначає блиск. Після фарбування перевіряють рівномірність покриття, краї та вигляд деталі поруч із сусідніми.",
    sample: "Якщо підходять кілька відтінків, перед остаточним фарбуванням можна порівняти пробний викрас із деталлю самого автомобіля.",
    fullPaint: "Різні ділянки автомобіля потребують різної підготовки. Лак, що відшаровується на даху чи капоті, може потребувати часткового видалення, а старе покриття, яке погано тримається на боковинах, потрібно виправити до фарбування. Пластикові бампери готують відповідно до матеріалу. Міцне покриття не обов’язково знімати повністю.",
    body: "Відновлення контуру крила чи дверей виправляє форму самої деталі. Якщо удар змістив кріплення або деформував прилеглу структуру кузова, лише відновити форму недостатньо.",
    frame: "Те, що двері добре зачиняються, а зазори здаються рівними, не підтверджує відновлення геометрії кузова. За структурних пошкоджень для перевірки потрібні вимірювання в уражених точках і контрольні дані для цього автомобіля.",
    metal: "Якщо іржа поверхнева, а метал зберіг товщину, може вистачити очищення та захисту. За стоншення або наскрізної корозії спочатку оцінюють, чи можна відновити метал, чи треба замінити ділянку. Антикорозійний захист наносять після цього: він не повертає металу втраченої міцності.",
  },
  de: {
    paint: "Schleifen und Reinigen sorgen für einen tragfähigen Untergrund; Abdecken schützt angrenzende Teile vor Spritznebel. Ist eine Grundierung nötig, richtet sich die Wahl nach dem Material und dem Zustand des Untergrunds. Beim Zweischichtaufbau gibt der Basislack den Farbton vor, der Klarlack schützt ihn und bestimmt den Glanz. Zum Schluss werden Gleichmäßigkeit, Kanten und der Übergang zu den Nachbarteilen beurteilt.",
    sample: "Kommen mehrere Farbvarianten infrage, kann ein Spritzmuster vor dem Lackieren mit einem Bauteil am Fahrzeug verglichen werden.",
    fullPaint: "Nicht alle Bereiche brauchen dieselbe Vorbereitung. Abblätternder Klarlack an Dach oder Motorhaube muss gegebenenfalls teilweise entfernt werden; schlecht haftende Altlackierungen an den Seiten müssen vor dem Neulackieren instand gesetzt werden. Kunststoffstoßfänger werden materialgerecht vorbereitet. Tragfähiger Altlack muss nicht grundsätzlich vollständig entfernt werden.",
    body: "Die wiederhergestellte Kontur eines Kotflügels oder einer Tür betrifft zunächst nur dieses Bauteil. Hat der Aufprall Befestigungspunkte verschoben oder die umliegende Karosseriestruktur verformt, reicht die Formkorrektur allein nicht aus.",
    frame: "Eine gut schließende Tür oder gleichmäßig wirkende Spaltmaße belegen nicht, dass die Karosseriegeometrie wiederhergestellt ist. Bei Strukturschäden sind Messungen an den betroffenen Punkten und fahrzeugspezifische Referenzdaten nötig.",
    metal: "Bei oberflächlichem Rost und erhaltener Blechdicke können Reinigung und Schutz ausreichen. Bei Materialverlust oder Durchrostung muss zuerst geprüft werden, ob sich das Blech instand setzen lässt oder der Abschnitt ersetzt werden muss. Korrosionsschutz folgt danach und stellt keine verlorene Festigkeit wieder her.",
  },
  fr: {
    paint: "Le ponçage et le nettoyage favorisent l’adhérence du revêtement, tandis que le masquage protège les éléments voisins. Si un apprêt est nécessaire, son choix dépend du matériau et de l’état du support. En finition bicouche, la base donne la teinte et le vernis la protège tout en déterminant la brillance. Le contrôle final porte sur la régularité, les bords et l’accord avec les éléments voisins.",
    sample: "Si plusieurs nuances sont possibles, une plaquette d’essai peinte peut être comparée à un élément du véhicule avant l’application définitive.",
    fullPaint: "La préparation varie selon la zone. Un vernis qui se décolle sur le toit ou le capot peut devoir être retiré en partie, tandis qu’une ancienne peinture mal adhérente sur les flancs doit être reprise. La préparation des pare-chocs en plastique dépend du support. Une peinture saine ne doit pas nécessairement être décapée entièrement.",
    body: "Rétablir le profil d’une aile ou d’une porte corrige cet élément. Si le choc a déplacé ses fixations ou déformé la structure autour, retrouver la forme de la pièce ne suffit pas.",
    frame: "Une porte qui ferme bien ou des jeux d’aspect régulier ne prouvent pas que la géométrie de la caisse est rétablie. En cas de dommage structurel, il faut mesurer les points touchés et comparer les résultats aux références du véhicule.",
    metal: "Quand la rouille est superficielle et que la tôle conserve son épaisseur, nettoyage et protection peuvent suffire. En cas d’amincissement ou de perforation, il faut d’abord décider si la tôle peut être réparée ou si la zone doit être remplacée. La protection anticorrosion intervient ensuite et ne rend pas au métal sa résistance perdue.",
  },
  pl: {
    paint: "Szlifowanie i oczyszczenie poprawiają przyczepność nowej powłoki, a maskowanie chroni sąsiednie elementy. Jeżeli potrzebny jest podkład, dobiera się go do materiału i stanu podłoża. W systemie dwuwarstwowym baza nadaje kolor, a lakier bezbarwny chroni ją i decyduje o połysku. Na koniec ocenia się równomierność powłoki, krawędzie i dopasowanie do sąsiednich elementów.",
    sample: "Jeśli pasuje kilka wariantów odcienia, przed lakierowaniem można porównać próbkę lakierniczą z elementem samochodu.",
    fullPaint: "Przygotowanie zależy od strefy. Łuszczący się lakier bezbarwny na dachu lub masce może wymagać częściowego usunięcia, a słabo związana stara powłoka na bokach wymaga naprawy. Zderzaki z tworzywa przygotowuje się odpowiednio do materiału. Dobrze przylegającej powłoki nie trzeba z zasady usuwać w całości.",
    body: "Przywrócenie profilu błotnika lub drzwi naprawia kształt tej części. Jeżeli uderzenie przesunęło mocowania lub odkształciło otaczającą strukturę nadwozia, sama korekta kształtu nie wystarcza.",
    frame: "Sprawne zamykanie drzwi i równo wyglądające szczeliny nie potwierdzają odzyskania geometrii nadwozia. Przy uszkodzeniach strukturalnych potrzebne są pomiary w punktach objętych uszkodzeniem i dane odniesienia dla danego pojazdu.",
    metal: "Przy powierzchownej rdzy i zachowanej grubości blachy oczyszczenie i zabezpieczenie mogą wystarczyć. Ubytek grubości lub perforacja wymagają oceny, czy blachę da się naprawić, czy trzeba wymienić fragment. Zabezpieczenie antykorozyjne stosuje się później; nie przywróci utraconej wytrzymałości.",
  },
  nl: {
    paint: "Schuren en reinigen helpen de nieuwe lak goed te hechten; afplakken beschermt de aangrenzende delen. Als grondlak nodig is, bepalen het materiaal en de staat van de ondergrond welke geschikt is. Bij een tweelaags laksysteem geeft de basislak de kleur en beschermt de blanke lak die kleur en bepaalt die de glans. Bij de eindcontrole gaat het om een gelijkmatige afwerking, de randen en de overgang naar de panelen ernaast.",
    sample: "Bij twijfel tussen kleurnuances kan een gespoten kleurstaal vóór het lakken naast een paneel van de auto worden gehouden.",
    fullPaint: "Niet elk deel van de auto vraagt dezelfde voorbereiding. Loslatende blanke lak op het dak of de motorkap kan gedeeltelijk verwijderd moeten worden; slecht hechtende oude lak op de zijkanten moet eerst worden aangepakt. Kunststof bumpers vragen een voorbereiding die bij het materiaal past. Goed hechtende lak hoeft niet altijd volledig weg.",
    body: "De contour van een spatbord of portier herstellen corrigeert de vorm van dat paneel. Als de klap bevestigingspunten heeft verplaatst of de omliggende carrosseriestructuur heeft vervormd, is alleen vormherstel niet genoeg.",
    frame: "Een portier dat goed sluit of gelijkmatig ogende naden bewijzen niet dat de carrosseriegeometrie hersteld is. Bij structurele schade vraagt controle om metingen op de betrokken punten en referentiegegevens voor die auto.",
    metal: "Bij oppervlakteroest en voldoende plaatdikte kunnen reinigen en beschermen volstaan. Bij dunner geworden staal of gaten moet eerst worden bepaald of het metaal te herstellen is of het deel vervangen moet worden. Corrosiebescherming volgt daarna en herstelt geen verloren sterkte.",
  },
  it: {
    paint: "Carteggiatura e pulizia favoriscono l’adesione del rivestimento, mentre la mascheratura protegge gli elementi vicini. Quando serve un primer, lo si sceglie in base al materiale e allo stato del supporto. In una finitura a doppio strato, la base dà il colore e il trasparente lo protegge e determina la brillantezza. Alla fine si controllano uniformità, bordi e continuità con i pannelli adiacenti.",
    sample: "Se ci sono più varianti plausibili, prima della verniciatura definitiva si può confrontare un campione spruzzato con un elemento dell’auto.",
    fullPaint: "Le varie zone richiedono preparazioni diverse. Il trasparente che si sfoglia sul tetto o sul cofano può dover essere rimosso in parte; una vecchia verniciatura che aderisce male sulle fiancate va ripresa prima di riverniciare. I paraurti in plastica si preparano in base al materiale. Una vernice ben aderente non va necessariamente rimossa per intero.",
    body: "Ripristinare il profilo di un parafango o di una portiera significa correggere la forma di quel pezzo. Se l’urto ha spostato gli attacchi o deformato la struttura circostante, il ripristino del profilo non basta.",
    frame: "Una portiera che chiude bene o delle fughe apparentemente regolari non dimostrano che la geometria della scocca sia stata ripristinata. In caso di danno strutturale servono misure nei punti interessati e dati di riferimento del veicolo.",
    metal: "Se la ruggine è superficiale e la lamiera conserva lo spessore, possono bastare pulizia e protezione. In caso di assottigliamento o perforazione si valuta prima se riparare la lamiera o sostituire la sezione. La protezione anticorrosione viene dopo e non restituisce resistenza al metallo indebolito.",
  },
  nb: {
    paint: "Sliping og rengjøring gir den nye lakken bedre feste, mens maskering beskytter nabodelene. Når grunning er nødvendig, velges den etter materialet og underlagets tilstand. I et tolakkssystem gir baselakken fargen, mens klarlakken beskytter den og gir glansen. Ved sluttkontrollen ser man på jevnhet, kanter og overgangen mot delene rundt.",
    sample: "Hvis flere nyanser kan passe, kan en sprøytet fargeprøve sammenlignes med en del på bilen før den endelige lakken legges.",
    fullPaint: "Ulike områder krever ulikt forarbeid. Klarlakk som løsner på taket eller panseret, må kanskje fjernes delvis, mens gammel lakk med dårlig feste på sidene må utbedres før lakkering. Plaststøtfangere forberedes etter materialet. Lakk som sitter godt, trenger ikke nødvendigvis å fjernes helt.",
    body: "Å rette opp formen på en skjerm eller dør korrigerer selve delen. Hvis støtet har forskjøvet festepunktene eller deformert karosseriet rundt, er det ikke nok å få delen tilbake i riktig form.",
    frame: "At en dør lukkes fint eller at spaltene ser jevne ut, bekrefter ikke at karosserigeometrien er gjenopprettet. Ved strukturskade kreves målinger ved de berørte punktene og referansedata for bilen.",
    metal: "Ved overflaterust kan rengjøring og beskyttelse være nok hvis platen fortsatt har riktig tykkelse. Er metallet blitt tynnere eller rustet gjennom, må det først vurderes om området kan repareres eller må skiftes ut. Rustbeskyttelse kommer etterpå og gjenoppretter ikke tapt styrke.",
  },
  fi: {
    paint: "Hionta ja puhdistus auttavat uutta pintaa tarttumaan, ja suojaus pitää maalisumun poissa viereisistä osista. Tarvittaessa pohjamaali valitaan materiaalin ja alustan kunnon perusteella. Kaksikerrosmaalauksessa värimassa antaa sävyn, ja kirkaslakka suojaa sitä ja määrittää kiillon. Lopuksi tarkastetaan pinnan tasaisuus, reunat ja sopivuus viereisiin osiin.",
    sample: "Jos mahdollisia sävyjä on useita, ruiskutettua värimallia voidaan verrata auton omaan korinosaan ennen varsinaista maalausta.",
    fullPaint: "Auton eri kohdat vaativat erilaista valmistelua. Katon tai konepellin irtoavaa lakkaa voidaan joutua poistamaan osittain, ja kylkien huonosti kiinni oleva vanha maali on korjattava ennen maalausta. Muovipuskurin pohjatyöt sovitetaan materiaaliin. Hyvin tarttunutta maalipintaa ei aina tarvitse poistaa kokonaan.",
    body: "Lokasuojan tai oven muodon oikaisu korjaa kyseisen osan. Jos isku on siirtänyt kiinnityspisteitä tai vääntänyt ympäröivää korirakennetta, pelkkä osan oikaisu ei riitä.",
    frame: "Hyvin sulkeutuva ovi tai tasaisilta näyttävät raot eivät todista, että korin geometria on palautunut. Rakennevaurioissa tarkistus edellyttää vaurioalueen pisteiden mittaamista ja ajoneuvokohtaisia vertailutietoja.",
    metal: "Jos ruoste on pinnassa ja pellin paksuus on säilynyt, puhdistus ja suojaus voivat riittää. Jos pelti on ohentunut tai ruostunut puhki, arvioidaan ensin, voidaanko alue korjata vai onko osa vaihdettava. Ruostesuojaus tehdään tämän jälkeen, eikä se palauta menetettyä lujuutta.",
  },
  da: {
    paint: "Slibning og rengøring giver den nye lak bedre vedhæftning, mens afdækning beskytter de tilstødende dele. Hvis der er behov for grunder, vælges den efter materialet og underlagets tilstand. Ved en tolagslakering giver baselakken farven, mens klarlakken beskytter den og bestemmer glansen. Til sidst kontrolleres ensartethed, kanter og overgangen til delene ved siden af.",
    sample: "Hvis flere nuancer kan passe, kan en sprøjteprøve sammenlignes med en karrosseridel på bilen før den endelige lakering.",
    fullPaint: "De enkelte områder skal ikke nødvendigvis forberedes ens. Klarlak, der skaller af på taget eller motorhjelmen, kan kræve delvis fjernelse, og dårlig vedhæftning fra en tidligere lakering på siderne skal udbedres først. Plastkofangere forberedes efter materialet. Velsiddende lak behøver ikke altid at blive fjernet helt.",
    body: "At genskabe formen på en skærm eller dør retter selve delen. Hvis slaget har flyttet fastgørelsespunkterne eller deformeret karrosseriets struktur omkring delen, er det ikke nok at rette dens profil.",
    frame: "En dør, der lukker godt, eller tilsyneladende ensartede fuger beviser ikke, at karrosseriets geometri er genskabt. Ved strukturskader kræver kontrollen målinger ved de berørte punkter og referencedata for den konkrete bil.",
    metal: "Ved overfladerust og bevaret pladetykkelse kan rensning og beskyttelse være nok. Er pladen blevet tyndere eller gennemtæret, skal det først vurderes, om metallet kan repareres, eller om området skal udskiftes. Rustbeskyttelse kommer bagefter og genskaber ikke tabt styrke.",
  },
  sv: {
    paint: "Slipning och rengöring ger den nya lacken bättre fäste, medan maskering skyddar intilliggande delar. Om grundfärg behövs väljs den efter materialet och underlagets skick. Vid tvåskiktslackering ger baslacken färgen, och klarlacken skyddar den och bestämmer glansen. Slutkontrollen gäller ytans jämnhet, kanterna och övergången till delarna bredvid.",
    sample: "Om flera kulörvarianter kan passa kan ett sprutprov jämföras med en del av bilen före den slutliga lackeringen.",
    fullPaint: "Olika ytor kräver olika förarbete. Klarlack som släpper på taket eller motorhuven kan behöva tas bort delvis, och gammal lack med dåligt fäste på sidorna måste åtgärdas först. Plaststötfångare förbereds efter materialet. Lack som sitter ordentligt behöver inte alltid tas bort helt.",
    body: "Att återställa formen på en skärm eller dörr korrigerar själva delen. Om smällen har flyttat fästpunkterna eller deformerat karossens struktur runt delen räcker inte formkorrigeringen.",
    frame: "En dörr som stängs som den ska eller springor som ser jämna ut bevisar inte att karossens geometri är återställd. Vid strukturskador kräver kontrollen mätningar vid de berörda punkterna och referensuppgifter för bilen.",
    metal: "Vid ytrost och bibehållen plåttjocklek kan rengöring och skydd räcka. Om plåten har blivit tunnare eller rostat igenom behöver man först bedöma om metallen kan repareras eller om avsnittet måste bytas. Rostskyddet kommer efteråt och återställer inte förlorad hållfasthet.",
  },
  sk: {
    paint: "Brúsenie a čistenie pomáhajú novému laku priľnúť, zakrytie chráni susedné diely pred prestrekom. Ak treba základný náter, vyberá sa podľa materiálu a stavu podkladu. V dvojvrstvovom systéme dáva báza odtieň a číry lak ju chráni a určuje lesk. Nakoniec sa kontroluje rovnomernosť, hrany a nadväznosť na okolité diely.",
    sample: "Ak prichádza do úvahy viac odtieňov, pred lakovaním možno porovnať nástrekovú vzorku s dielom priamo na aute.",
    fullPaint: "Rôzne časti auta si vyžadujú rôznu prípravu. Odlupujúci sa lak na streche alebo kapote môže byť potrebné čiastočne odstrániť; zle držiaci starší náter na bokoch treba najskôr opraviť. Plastové nárazníky sa pripravujú podľa materiálu. Pevný náter nie je vždy nutné odstrániť celý.",
    body: "Obnovenie profilu blatníka alebo dverí napraví tvar konkrétneho dielu. Ak náraz posunul úchyty alebo zdeformoval nosnú štruktúru v okolí, samotná úprava profilu nestačí.",
    frame: "Dvere, ktoré sa dobre zatvárajú, ani zdanlivo rovnomerné medzery nedokazujú obnovenie geometrie karosérie. Pri poškodení štruktúry treba zmerať dotknuté body a porovnať ich s referenčnými údajmi pre dané vozidlo.",
    metal: "Pri povrchovej hrdzi a zachovanej hrúbke plechu môže stačiť očistenie a ochrana. Pri stenčení alebo prehrdzavení sa najprv posúdi, či možno kov opraviť alebo treba daný úsek vymeniť. Protikorózna ochrana prichádza potom a neobnovuje stratenú pevnosť.",
  },
  hu: {
    paint: "A csiszolás és tisztítás segíti az új bevonat tapadását, a takarás pedig védi a szomszédos elemeket. Ha alapozó kell, azt az anyag és a felület állapota alapján választják ki. Kétrétegű fényezésnél a bázis adja a színt, a fedőlakk védi, és meghatározza a fényt. A végén a felület egyenletességét, az éleket és a szomszédos elemekhez való illeszkedést ellenőrzik.",
    sample: "Ha több árnyalat is szóba jöhet, a végleges fényezés előtt egy kifújt színminta összehasonlítható az autó egyik elemével.",
    fullPaint: "Az autó különböző felületei eltérő előkészítést igényelnek. Szükség lehet a tetőn vagy a motorháztetőn leváló fedőlakk részleges eltávolítására. Az oldalsó elemek rosszul tapadó régi fényezését előbb javítani kell. A műanyag lökhárító előkészítése az anyagtól függ. A jól tapadó bevonatot nem feltétlenül kell teljesen eltávolítani.",
    body: "A sárvédő vagy az ajtó ívének helyreállítása az adott elem alakját javítja. Ha az ütés elmozdította a rögzítési pontokat vagy deformálta a környező karosszériaszerkezetet, önmagában az alak helyreállítása nem elég.",
    frame: "A jól záródó ajtó vagy az egyenletesnek látszó hézagok nem igazolják a karosszéria geometriájának helyreállítását. Szerkezeti sérülésnél az érintett pontokat meg kell mérni, és az eredményeket a jármű referenciaadataihoz kell viszonyítani.",
    metal: "Felületi rozsdánál, ha a lemez vastagsága megmaradt, elegendő lehet a tisztítás és a védelem. Elvékonyodott vagy átrozsdásodott lemeznél először azt kell eldönteni, hogy javítható-e a fém, vagy cserélni kell az érintett részt. A korrózióvédelem ezután következik, de az elveszett szilárdságot nem adja vissza.",
  },
  bg: {
    paint: "Шлайфането и почистването подобряват сцеплението на новото покритие, а маскирането предпазва съседните детайли. Когато е необходим грунд, той се избира според материала и състоянието на основата. При двуслойно покритие базата дава цвета, а прозрачният лак го защитава и определя блясъка. Накрая се проверяват равномерността, ръбовете и преходът към съседните детайли.",
    sample: "Ако са възможни няколко нюанса, преди окончателното боядисване може да се сравни пробна мостра с детайл от самия автомобил.",
    fullPaint: "Различните зони изискват различна подготовка. Отлепеният лак по покрива или капака може да се наложи да се отстрани частично, а лошо захванатото старо покритие по страниците трябва да се поправи преди боядисване. Пластмасовите брони се подготвят според материала. Здравото покритие не винаги трябва да се сваля изцяло.",
    body: "Възстановяването на контура на калник или врата коригира формата на самия детайл. Ако ударът е разместил крепежите или е деформирал конструкцията около него, само възстановяването на формата не е достатъчно.",
    frame: "Добре затварящата се врата или привидно равномерните фуги не доказват, че геометрията на купето е възстановена. При структурни повреди са нужни измервания в засегнатите точки и референтни данни за автомобила.",
    metal: "При повърхностна ръжда и запазена дебелина на ламарината може да са достатъчни почистване и защита. При изтъняване или пробив първо се преценява дали металът подлежи на ремонт, или участъкът трябва да се смени. Антикорозионната защита се нанася след това и не възстановява загубената здравина.",
  },
  pt: {
    paint: "A lixagem e a limpeza ajudam o revestimento novo a aderir, enquanto a proteção das peças adjacentes evita que recebam tinta. Se for necessário primário, escolhe-se em função do material e do estado do suporte. Num acabamento bicamada, a base dá a cor e o verniz protege-a e determina o brilho. No fim, verificam-se a uniformidade, os rebordos e a transição para as peças vizinhas.",
    sample: "Se houver várias tonalidades possíveis, pode comparar-se uma amostra pintada com uma peça do próprio automóvel antes da pintura definitiva.",
    fullPaint: "Nem todas as zonas pedem a mesma preparação. Pode ser necessário remover parte do verniz que se solta no tejadilho ou no capô; nos painéis laterais, uma pintura antiga com má aderência deve ser corrigida primeiro. Os para-choques de plástico são preparados de acordo com o material. Nem sempre é preciso remover por completo um revestimento bem aderente.",
    body: "Recuperar o perfil de um guarda-lamas ou de uma porta corrige a forma dessa peça. Se o impacto deslocou as fixações ou deformou a estrutura à volta, recuperar apenas o perfil não basta.",
    frame: "Uma porta que fecha bem ou folgas aparentemente uniformes não provam que a geometria da carroçaria foi recuperada. Quando há danos estruturais, a verificação exige medições nos pontos afetados e dados de referência do veículo.",
    metal: "Se a ferrugem for superficial e a chapa conservar a espessura, a limpeza e a proteção podem bastar. Se houver perda de espessura ou perfuração, é preciso avaliar primeiro se se pode reparar o metal ou se é necessário substituir a secção. A proteção anticorrosiva vem depois e não repõe a resistência perdida.",
  },
  el: {
    paint: "Το τρίψιμο και ο καθαρισμός βοηθούν τη νέα βαφή να προσφύεται σωστά, ενώ η κάλυψη προστατεύει τα γειτονικά μέρη. Αν χρειάζεται αστάρι, επιλέγεται ανάλογα με το υλικό και την κατάσταση της επιφάνειας. Στη βαφή δύο στρώσεων, η βάση δίνει το χρώμα και το διαφανές βερνίκι το προστατεύει και καθορίζει τη γυαλάδα. Στο τέλος ελέγχονται η ομοιομορφία, οι ακμές και το πέρασμα προς τα διπλανά τμήματα.",
    sample: "Αν υπάρχουν περισσότερες από μία πιθανές αποχρώσεις, μπορεί να συγκριθεί ένα δείγμα βαφής με ένα τμήμα του ίδιου του αυτοκινήτου πριν από την τελική εφαρμογή.",
    fullPaint: "Δεν χρειάζονται όλες οι επιφάνειες την ίδια προετοιμασία. Το βερνίκι που ξεφλουδίζει στην οροφή ή στο καπό μπορεί να χρειαστεί μερική αφαίρεση, ενώ η παλιά βαφή που δεν προσφύεται σωστά στα πλαϊνά πρέπει να διορθωθεί πρώτα. Οι πλαστικοί προφυλακτήρες προετοιμάζονται ανάλογα με το υλικό. Δεν είναι απαραίτητο να αφαιρεθεί πλήρως μια σταθερή επίστρωση.",
    body: "Η αποκατάσταση του περιγράμματος ενός φτερού ή μιας πόρτας διορθώνει το σχήμα του συγκεκριμένου κομματιού. Αν το χτύπημα έχει μετακινήσει σημεία στερέωσης ή έχει παραμορφώσει τη γύρω δομή, η αποκατάσταση του σχήματος δεν αρκεί.",
    frame: "Μια πόρτα που κλείνει σωστά ή διάκενα που φαίνονται ομοιόμορφα δεν αποδεικνύουν ότι αποκαταστάθηκε η γεωμετρία του αμαξώματος. Σε δομική ζημιά απαιτούνται μετρήσεις στα σημεία που επηρεάστηκαν και στοιχεία αναφοράς του οχήματος.",
    metal: "Αν η σκουριά είναι επιφανειακή και η λαμαρίνα διατηρεί το πάχος της, μπορεί να αρκούν ο καθαρισμός και η προστασία. Αν έχει μειωθεί το πάχος ή υπάρχουν τρύπες, εκτιμάται πρώτα αν επισκευάζεται το μέταλλο ή αν πρέπει να αντικατασταθεί το τμήμα. Η αντιδιαβρωτική προστασία ακολουθεί και δεν αποκαθιστά τη χαμένη αντοχή.",
  },
  cs: {
    paint: "Broušení a čištění pomáhá novému laku přilnout, zakrytí chrání sousední díly před přestřikem. Pokud je třeba základní nátěr, volí se podle materiálu a stavu podkladu. U dvouvrstvého lakování určuje odstín barevná báze a bezbarvý lak ji chrání a určuje lesk. Nakonec se kontroluje rovnoměrnost, hrany a návaznost na okolní díly.",
    sample: "Pokud přichází v úvahu více odstínů, před lakováním lze porovnat nástřikový vzorek s dílem přímo na vozidle.",
    fullPaint: "Různé části auta potřebují různou přípravu. Odlupující se lak na střeše či kapotě může být nutné částečně odstranit a špatně držící starý lak na bocích se musí nejprve opravit. Plastové nárazníky se připravují podle materiálu. Dobře držící povrch není vždy nutné odstranit celý.",
    body: "Obnovení profilu blatníku nebo dveří opraví tvar daného dílu. Pokud náraz posunul úchyty nebo zdeformoval okolní konstrukci karoserie, samotná oprava tvaru nestačí.",
    frame: "Dobře zavírající dveře ani zdánlivě stejnoměrné spáry nejsou důkazem obnovené geometrie karoserie. U strukturálního poškození je třeba změřit dotčené body a porovnat je s referenčními údaji pro daný vůz.",
    metal: "U povrchové rzi a zachované tloušťky plechu může stačit očištění a ochrana. Při zeslabení nebo prorezavění se nejdřív posoudí, zda lze plech opravit, nebo zda je třeba příslušnou část vyměnit. Antikorozní ochrana následuje až poté a ztracenou pevnost nevrátí.",
  },
};

export function getRepairTechnology(locale: Locale) {
  return locale === "es" ? undefined : copy[locale];
}
