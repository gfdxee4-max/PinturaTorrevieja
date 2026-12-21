import type { Locale } from "@/config/locales";

type Copy = {
  title: string; description: string; category: string;
  paragraphs: readonly [string, string, string];
  services: readonly string[];
  images: readonly [string, string, string, string];
  gallery: string; cta: string; whatsapp: string;
};

// The owner confirmed plastic repair, mounting repair, preparation, painting and trim replacement.
// The post-paint photos are not evidence of parking-sensor fitting or testing.
export const bmwX5BumperCopy = {
  es: {
    title: "Reparación y pintura del paragolpes trasero BMW X5 en Torrevieja",
    description: "Reparación de paragolpes trasero BMW X5 en PaintLab: plástico roto, fijaciones dañadas, sustitución de molduras y pintura. Fotos reales antes y después.",
    category: "Reparación de paragolpes de plástico",
    paragraphs: [
      "Este BMW X5 llegó a PaintLab en Torrevieja con daños importantes en la esquina izquierda del paragolpes trasero: plástico agrietado y deformado, fijaciones dañadas y molduras inferiores deterioradas junto a la salida de escape. No era una simple marca superficial de pintura.",
      "Reparamos el plástico del paragolpes, recuperamos las fijaciones y sustituimos las molduras dañadas. Preparamos la superficie reparada y pintamos el paragolpes, cuidando su forma, uniones y acabado negro brillante. La reparación de la pieza existente evita sustituir todo el paragolpes cuando su estado permite recuperarlo.",
      "Las fotografías reales desde distintos ángulos muestran el contraste entre el plástico roto y el acabado pintado, con las molduras inferiores renovadas y los contornos recuperados. En las imágenes posteriores al pintado todavía se ve el alojamiento de un sensor de aparcamiento; estas fotos documentan el trabajo de carrocería y pintura, no el montaje ni la comprobación del sensor.",
    ],
    services: ["Evaluación de daños", "Reparación del plástico del paragolpes", "Recuperación de las fijaciones", "Sustitución de molduras dañadas", "Preparación de superficie", "Pintura y revisión visual del acabado"],
    images: ["Paragolpes trasero BMW X5 roto junto a la rueda izquierda antes de reparar", "Detalle del plástico agrietado y moldura inferior dañada del BMW X5", "Paragolpes trasero BMW X5 después de reparar y pintar en PaintLab", "Detalle del acabado negro del paragolpes reparado con alojamiento del sensor visible"],
    gallery: "Detalles del paragolpes antes y después", cta: "Envía fotos del paragolpes y de las zonas rotas por WhatsApp para una valoración inicial. Confirmamos el presupuesto definitivo tras inspeccionar el vehículo.", whatsapp: "Hola PaintLab. Quiero una valoración para reparar y pintar el paragolpes de mi coche. Puedo enviar fotos de los daños.",
  },
  en: {
    title: "BMW X5 rear bumper repair and painting in Torrevieja",
    description: "BMW X5 rear bumper repair at PaintLab Torrevieja: cracked plastic, damaged mounts, replacement trim and repainting. Real before-and-after photos.",
    category: "Plastic bumper repair",
    paragraphs: [
      "This BMW X5 arrived at PaintLab in Torrevieja with substantial damage to the left rear bumper corner: cracked and distorted plastic, damaged mounts and broken lower trim around the exhaust outlet. It needed more than a paint touch-up.",
      "We repaired the bumper plastic, restored its mounting points and replaced the damaged trim. The repaired surface was prepared and painted, with attention to the contours, joins and gloss black finish. Repairing the existing bumper can avoid replacing the entire part where its condition allows.",
      "The authentic photos from different angles show the contrast between the broken plastic and the painted finish, with renewed lower trim and restored contours. A parking sensor aperture remains visible in the post-paint photographs; they document body and paint work, not sensor fitting or testing.",
    ],
    services: ["Damage assessment", "Plastic bumper repair", "Mounting point restoration", "Damaged trim replacement", "Surface preparation", "Painting and visual finish check"],
    images: ["Damaged BMW X5 rear bumper beside the left rear wheel before repair", "Close-up of cracked BMW X5 bumper plastic and damaged lower trim", "BMW X5 rear bumper after repair and repainting at PaintLab", "Detail of the repaired gloss black bumper with the sensor aperture visible"],
    gallery: "Rear bumper details before and after repair", cta: "Send photographs of the bumper and damaged areas via WhatsApp for an initial assessment. The final estimate is confirmed after inspecting the vehicle.", whatsapp: "Hello PaintLab. I'd like an estimate for repairing and painting my car bumper. I can send photos of the damage.",
  },
  ru: {
    title: "Ремонт и покраска заднего бампера BMW X5 в Торревьехе",
    description: "Ремонт заднего бампера BMW X5 в PaintLab: повреждённый пластик, восстановление креплений, замена накладок и покраска. Реальные фото до и после.",
    category: "Ремонт пластиковых бамперов",
    paragraphs: [
      "BMW X5 поступил в PaintLab в Торревьехе с серьёзным повреждением левой части заднего бампера: пластик треснул и деформировался, крепления и нижние накладки возле выхлопной трубы были повреждены. Здесь требовалось не просто убрать царапины или подкрасить поверхность.",
      "Мы восстановили пластик бампера и его крепления, заменили повреждённые накладки. Затем подготовили восстановленную поверхность и покрасили бампер, уделив внимание форме, стыкам деталей и глянцевому чёрному покрытию. Восстановление существующего бампера позволяет обойтись без его полной замены, если состояние детали это допускает.",
      "На реальных фотографиях с разных ракурсов виден контраст между разрушенным пластиком и окрашенной поверхностью, восстановленные контуры и обновлённые накладки. На снимках после окраски ещё видно посадочное отверстие датчика парковки: они показывают результат кузовного ремонта и покраски, а не установку или проверку датчика.",
    ],
    services: ["Оценка повреждений", "Ремонт пластика заднего бампера", "Восстановление креплений", "Замена повреждённых накладок", "Подготовка поверхности", "Покраска и визуальная проверка покрытия"],
    images: ["Разрушенный задний бампер BMW X5 у левого заднего колеса до ремонта", "Трещины пластика и повреждённая нижняя накладка BMW X5 крупным планом", "Задний бампер BMW X5 после ремонта и покраски в PaintLab", "Глянцевое чёрное покрытие восстановленного бампера с видимым отверстием датчика"],
    gallery: "Задний бампер до и после ремонта в деталях", cta: "Отправьте фотографии бампера и повреждённых участков в WhatsApp для предварительной оценки. Окончательную стоимость согласуем после осмотра автомобиля.", whatsapp: "Здравствуйте, PaintLab. Хочу узнать стоимость ремонта и покраски бампера. Могу отправить фотографии повреждений.",
  },
  uk: {
    title: "Ремонт і фарбування заднього бампера BMW X5 у Торрев’єсі",
    description: "Ремонт заднього бампера BMW X5 у PaintLab: тріснутий пластик, відновлення кріплень, заміна накладок і фарбування. Справжні фото до і після.",
    category: "Ремонт пластикових бамперів",
    paragraphs: [
      "BMW X5 надійшов до PaintLab у Торрев’єсі зі значними пошкодженнями лівого кута заднього бампера: тріснутий і деформований пластик, пошкоджені кріплення та нижні накладки біля вихлопної труби. Простого підфарбовування було недостатньо.",
      "Відремонтували пластик бампера, відновили кріплення та замінили пошкоджені накладки. Підготували відновлену поверхню й пофарбували бампер, приділяючи увагу формі, стикам і чорному глянцевому покриттю. Якщо стан деталі дозволяє, ремонт дає змогу уникнути повної заміни бампера.",
      "Справжні фотографії з різних ракурсів показують пошкоджений пластик і результат фарбування, відновлені контури та оновлені накладки. На фото після фарбування видно отвір датчика паркування; знімки документують кузовний ремонт і фарбування, а не встановлення чи перевірку датчика.",
    ],
    services: ["Оцінка пошкоджень", "Ремонт пластику бампера", "Відновлення кріплень", "Заміна пошкоджених накладок", "Підготовка поверхні", "Фарбування і візуальна перевірка"],
    images: ["Пошкоджений задній бампер BMW X5 біля лівого колеса до ремонту", "Тріщини пластику та пошкоджена нижня накладка BMW X5 зблизька", "Задній бампер BMW X5 після ремонту й фарбування в PaintLab", "Чорне глянцеве покриття бампера з видимим отвором датчика"],
    gallery: "Деталі заднього бампера до і після ремонту", cta: "Надішліть у WhatsApp фото бампера та пошкоджених ділянок для попередньої оцінки. Остаточну вартість підтверджуємо після огляду.", whatsapp: "Вітаю, PaintLab! Хочу оцінити ремонт і фарбування бампера. Можу надіслати фотографії пошкоджень.",
  },
  de: {
    title: "BMW X5 Heckstoßstange reparieren und lackieren in Torrevieja",
    description: "BMW X5 Heckstoßstange bei PaintLab repariert: Kunststoffschäden, Halterungen, Austausch beschädigter Zierleisten und Lackierung. Echte Vorher-Nachher-Fotos.",
    category: "Kunststoff-Stoßstangenreparatur",
    paragraphs: [
      "Dieser BMW X5 kam mit erheblichen Schäden an der linken Ecke der Heckstoßstange zu PaintLab in Torrevieja: gerissener und verformter Kunststoff, beschädigte Halterungen und Unterverkleidungen am Auspuff. Eine oberflächliche Lackausbesserung reichte nicht aus.",
      "Wir reparierten den Kunststoff, stellten die Befestigungspunkte wieder her und ersetzten beschädigte Verkleidungsteile. Die reparierte Oberfläche wurde vorbereitet und lackiert, mit besonderem Augenmerk auf Konturen, Übergänge und den schwarzen Glanzlack. Ist die vorhandene Stoßstange geeignet, kann dadurch ihr vollständiger Austausch vermieden werden.",
      "Echte Fotos aus verschiedenen Blickwinkeln zeigen den Unterschied zwischen gebrochenem Kunststoff und der lackierten Oberfläche mit erneuerten Verkleidungsteilen. Auf den Fotos nach der Lackierung ist noch die Öffnung eines Parksensors sichtbar; sie belegen Karosserie- und Lackierarbeiten, nicht den Einbau oder die Prüfung des Sensors.",
    ],
    services: ["Schadensbeurteilung", "Reparatur des Stoßstangenkunststoffs", "Wiederherstellung der Befestigungen", "Austausch beschädigter Verkleidungsteile", "Oberflächenvorbereitung", "Lackierung und Sichtkontrolle"],
    images: ["Beschädigte BMW X5 Heckstoßstange am linken Hinterrad vor der Reparatur", "Detail des gerissenen Kunststoffs und der beschädigten Unterverkleidung", "BMW X5 Heckstoßstange nach Reparatur und Lackierung bei PaintLab", "Schwarze Glanzlackierung der reparierten Stoßstange mit sichtbarer Sensoröffnung"],
    gallery: "Details der Heckstoßstange vor und nach der Reparatur", cta: "Senden Sie Fotos der Stoßstange und der Schäden per WhatsApp. Den endgültigen Kostenvoranschlag bestätigen wir nach der Besichtigung.", whatsapp: "Hallo PaintLab, ich möchte ein Angebot zur Reparatur und Lackierung meiner Stoßstange. Ich kann Schadensfotos senden.",
  },
  fr: {
    title: "Réparation et peinture du pare-chocs arrière BMW X5 à Torrevieja",
    description: "Réparation du pare-chocs arrière BMW X5 chez PaintLab : plastique fissuré, fixations, remplacement des garnitures et peinture. Photos réelles avant-après.",
    category: "Réparation de pare-chocs en plastique",
    paragraphs: [
      "Cette BMW X5 est arrivée chez PaintLab à Torrevieja avec un angle arrière gauche du pare-chocs très endommagé : plastique fissuré et déformé, fixations abîmées et garnitures inférieures cassées près de la sortie d'échappement. Une simple retouche de peinture ne suffisait pas.",
      "Nous avons réparé le plastique, restauré les fixations et remplacé les garnitures endommagées. La surface réparée a été préparée puis peinte en soignant les contours, les jonctions et la finition noire brillante. Lorsque l'état de la pièce le permet, cette réparation évite de remplacer le pare-chocs entier.",
      "Les photos réelles prises sous différents angles montrent le contraste entre le plastique cassé et la finition peinte, avec les garnitures renouvelées. L'emplacement d'un capteur de stationnement reste visible sur les photos après peinture ; elles documentent la carrosserie et la peinture, pas le montage ni le contrôle du capteur.",
    ],
    services: ["Évaluation des dommages", "Réparation du plastique", "Restauration des fixations", "Remplacement des garnitures endommagées", "Préparation de surface", "Peinture et contrôle visuel"],
    images: ["Pare-chocs arrière BMW X5 endommagé près de la roue arrière gauche avant réparation", "Détail du plastique fissuré et de la garniture inférieure abîmée", "Pare-chocs arrière BMW X5 après réparation et peinture chez PaintLab", "Finition noire brillante du pare-chocs réparé avec emplacement du capteur visible"],
    gallery: "Détails du pare-chocs arrière avant et après réparation", cta: "Envoyez par WhatsApp des photos du pare-chocs et des dommages pour une première estimation. Le devis définitif est confirmé après inspection.", whatsapp: "Bonjour PaintLab, je souhaite un devis pour la réparation et la peinture de mon pare-chocs. Je peux envoyer des photos des dégâts.",
  },
  pl: {
    title: "Naprawa i lakierowanie tylnego zderzaka BMW X5 w Torrevieja",
    description: "Naprawa tylnego zderzaka BMW X5 w PaintLab: pęknięty plastik, mocowania, wymiana uszkodzonych listew i lakierowanie. Prawdziwe zdjęcia przed i po.",
    category: "Naprawa zderzaków z tworzywa",
    paragraphs: [
      "BMW X5 trafiło do PaintLab w Torrevieja z poważnym uszkodzeniem lewego narożnika tylnego zderzaka: popękane i odkształcone tworzywo, uszkodzone mocowania oraz dolne listwy przy końcówce wydechu. Nie wystarczyła miejscowa zaprawka lakiernicza.",
      "Naprawiliśmy tworzywo zderzaka, odtworzyliśmy mocowania i wymieniliśmy uszkodzone elementy ozdobne. Przygotowaliśmy powierzchnię do lakierowania i polakierowaliśmy zderzak, dbając o kontury, połączenia i czarne błyszczące wykończenie. Jeśli stan części na to pozwala, naprawa pozwala uniknąć wymiany całego zderzaka.",
      "Prawdziwe zdjęcia z różnych stron pokazują uszkodzony plastik oraz polakierowaną powierzchnię z odnowionymi listwami. Na zdjęciach po lakierowaniu widać jeszcze otwór czujnika parkowania; dokumentują one naprawę i lakierowanie, nie montaż ani sprawdzenie czujnika.",
    ],
    services: ["Ocena uszkodzeń", "Naprawa tworzywa zderzaka", "Odtworzenie mocowań", "Wymiana uszkodzonych listew", "Przygotowanie powierzchni", "Lakierowanie i kontrola wizualna"],
    images: ["Uszkodzony tylny zderzak BMW X5 przy lewym tylnym kole przed naprawą", "Zbliżenie pękniętego tworzywa i uszkodzonej dolnej listwy", "Tylny zderzak BMW X5 po naprawie i lakierowaniu w PaintLab", "Czarny błyszczący lakier naprawionego zderzaka z widocznym otworem czujnika"],
    gallery: "Tylny zderzak przed i po naprawie w szczegółach", cta: "Wyślij przez WhatsApp zdjęcia zderzaka i uszkodzeń. Ostateczną wycenę potwierdzamy po oględzinach pojazdu.", whatsapp: "Dzień dobry, PaintLab. Proszę o wycenę naprawy i lakierowania zderzaka. Mogę przesłać zdjęcia uszkodzeń.",
  },
  nl: {
    title: "BMW X5 achterbumper herstellen en spuiten in Torrevieja",
    description: "BMW X5 achterbumper hersteld bij PaintLab: gescheurd kunststof, bevestigingen, vervanging van beschadigde sierdelen en spuitwerk. Echte foto's.",
    category: "Kunststof bumperreparatie",
    paragraphs: [
      "Deze BMW X5 kwam bij PaintLab in Torrevieja met flinke schade aan de linkerhoek van de achterbumper: gescheurd en vervormd kunststof, beschadigde bevestigingen en beschadigde onderste sierdelen bij de uitlaat. Alleen de lak bijwerken was onvoldoende.",
      "We herstelden het kunststof en de bevestigingspunten en vervingen de beschadigde sierdelen. Het gerepareerde oppervlak werd voorbereid en gespoten, met aandacht voor de contouren, aansluitingen en zwarte hoogglansafwerking. Als de staat van de bumper het toelaat, kan zo vervanging van het hele onderdeel worden voorkomen.",
      "Echte foto's vanuit verschillende hoeken tonen het verschil tussen het gebroken kunststof en de gespoten afwerking met vernieuwde sierdelen. De opening van een parkeersensor is nog zichtbaar na het spuiten; de foto's documenteren carrosserieherstel en lakwerk, niet de montage of test van de sensor.",
    ],
    services: ["Schade beoordelen", "Kunststof bumper herstellen", "Bevestigingspunten herstellen", "Beschadigde sierdelen vervangen", "Oppervlak voorbereiden", "Spuiten en visuele controle"],
    images: ["Beschadigde BMW X5 achterbumper naast het linkerachterwiel vóór reparatie", "Detail van gescheurd kunststof en beschadigde onderste sierlijst", "BMW X5 achterbumper na herstel en spuitwerk bij PaintLab", "Glanzend zwarte gerepareerde bumper met zichtbare sensoropening"],
    gallery: "Details van de achterbumper vóór en na herstel", cta: "Stuur via WhatsApp foto's van de bumper en de schade voor een eerste beoordeling. De definitieve prijs wordt na inspectie bevestigd.", whatsapp: "Hallo PaintLab, ik wil graag een prijsindicatie voor bumperreparatie en spuitwerk. Ik kan foto's van de schade sturen.",
  },
  it: {
    title: "Riparazione e verniciatura del paraurti posteriore BMW X5 a Torrevieja",
    description: "Paraurti posteriore BMW X5 riparato da PaintLab: plastica crepata, attacchi, sostituzione delle modanature e verniciatura. Foto reali prima e dopo.",
    category: "Riparazione dei paraurti in plastica",
    paragraphs: [
      "Questa BMW X5 è arrivata da PaintLab a Torrevieja con danni importanti all'angolo sinistro del paraurti posteriore: plastica crepata e deformata, attacchi e modanature inferiori danneggiati vicino allo scarico. Non bastava un ritocco di vernice.",
      "Abbiamo riparato la plastica, ripristinato gli attacchi e sostituito le modanature danneggiate. La superficie riparata è stata preparata e verniciata curando i contorni, le giunzioni e la finitura nera lucida. Quando lo stato del componente lo consente, il recupero evita la sostituzione dell'intero paraurti.",
      "Le foto reali da diverse angolazioni mostrano la plastica rotta e il risultato della verniciatura con le modanature rinnovate. Nelle immagini dopo la verniciatura è ancora visibile l'alloggiamento di un sensore di parcheggio: documentano carrozzeria e verniciatura, non il montaggio o la prova del sensore.",
    ],
    services: ["Valutazione dei danni", "Riparazione della plastica del paraurti", "Ripristino degli attacchi", "Sostituzione delle modanature danneggiate", "Preparazione della superficie", "Verniciatura e controllo visivo"],
    images: ["Paraurti posteriore BMW X5 danneggiato vicino alla ruota sinistra prima della riparazione", "Dettaglio della plastica crepata e della modanatura inferiore rotta", "Paraurti BMW X5 dopo riparazione e verniciatura da PaintLab", "Finitura nera lucida del paraurti con alloggiamento del sensore visibile"],
    gallery: "Dettagli del paraurti prima e dopo la riparazione", cta: "Invia su WhatsApp foto del paraurti e dei danni. Confermiamo il preventivo definitivo dopo l'ispezione del veicolo.", whatsapp: "Buongiorno PaintLab, vorrei un preventivo per riparare e verniciare il paraurti. Posso inviare foto dei danni.",
  },
  nb: {
    title: "Reparasjon og lakkering av bakre støtfanger på BMW X5 i Torrevieja",
    description: "BMW X5 bakre støtfanger reparert hos PaintLab: sprukket plast, fester, utskifting av skadde lister og lakkering. Ekte før- og etterbilder.",
    category: "Reparasjon av plaststøtfangere",
    paragraphs: [
      "Denne BMW X5 kom til PaintLab i Torrevieja med store skader på venstre hjørne av bakre støtfanger: sprukket og deformert plast, skadde fester og nedre lister ved eksosutløpet. Små lakkskader var ikke det eneste problemet.",
      "Vi reparerte plasten, gjenopprettet festepunktene og skiftet ut de skadde listene. Overflaten ble klargjort og lakkert med vekt på konturer, overganger og blank svart finish. Når delens tilstand tillater det, kan reparasjon spare utskifting av hele støtfangeren.",
      "Ekte bilder fra ulike vinkler viser den ødelagte plasten og det lakkerte resultatet med nye lister. Åpningen til en parkeringssensor er fortsatt synlig etter lakkering; bildene dokumenterer karosseri- og lakkarbeidet, ikke montering eller testing av sensoren.",
    ],
    services: ["Skadevurdering", "Reparasjon av plast", "Gjenoppretting av fester", "Utskifting av skadde lister", "Klargjøring av overflate", "Lakkering og visuell kontroll"],
    images: ["Skadet bakre BMW X5-støtfanger ved venstre bakhjul før reparasjon", "Detalj av sprukket plast og skadet nedre list", "BMW X5-støtfanger etter reparasjon og lakkering hos PaintLab", "Blank svart støtfangerfinish med synlig sensoråpning"],
    gallery: "Detaljer av bakre støtfanger før og etter", cta: "Send bilder av støtfangeren og skadene på WhatsApp for en innledende vurdering. Endelig pris bekreftes etter inspeksjon.", whatsapp: "Hei PaintLab. Jeg ønsker et prisoverslag på reparasjon og lakkering av støtfangeren. Jeg kan sende bilder av skadene.",
  },
  fi: {
    title: "BMW X5:n takapuskurin korjaus ja maalaus Torreviejassa",
    description: "BMW X5:n takapuskuri korjattu PaintLabissa: haljennut muovi, kiinnikkeiden korjaus, vaurioituneiden listojen vaihto ja maalaus. Aidot kuvat.",
    category: "Muovipuskurin korjaus",
    paragraphs: [
      "Tämän BMW X5:n takapuskurin vasen kulma oli pahasti vaurioitunut, kun auto saapui PaintLabiin Torreviejassa. Muovi oli haljennut ja vääntynyt, kiinnikkeet ja pakoputken lähellä olevat alalistat olivat vaurioituneet. Pelkkä paikkausmaalaus ei riittänyt.",
      "Korjasimme puskurin muovin ja kiinnityskohdat sekä vaihdoimme vaurioituneet listat. Korjattu pinta valmisteltiin ja maalattiin kiinnittäen huomiota muotoihin, liitoksiin ja kiiltävän mustaan viimeistelyyn. Kun osan kunto sallii, korjaus voi välttää koko puskurin vaihdon.",
      "Aidot kuvat eri kulmista näyttävät rikkoutuneen muovin ja maalatun lopputuloksen uusittuine listoineen. Pysäköintianturin aukko näkyy vielä maalauksen jälkeisissä kuvissa; kuvat dokumentoivat kori- ja maalaustyön, eivät anturin asennusta tai testausta.",
    ],
    services: ["Vaurioiden arviointi", "Puskurin muovin korjaus", "Kiinnityskohtien korjaus", "Vaurioituneiden listojen vaihto", "Pinnan valmistelu", "Maalaus ja silmämääräinen tarkastus"],
    images: ["Vaurioitunut BMW X5:n takapuskuri vasemman takapyörän vieressä ennen korjausta", "Lähikuva haljenneesta muovista ja vaurioituneesta alalistasta", "BMW X5:n takapuskuri PaintLabin korjauksen ja maalauksen jälkeen", "Korjatun puskurin kiiltävä musta pinta ja näkyvä anturiaukko"],
    gallery: "Takapuskurin yksityiskohdat ennen korjausta ja sen jälkeen", cta: "Lähetä WhatsAppissa kuvat puskurista ja vaurioista alustavaa arviota varten. Lopullinen hinta vahvistetaan tarkastuksen jälkeen.", whatsapp: "Hei PaintLab! Haluaisin arvion puskurin korjauksesta ja maalauksesta. Voin lähettää kuvia vaurioista.",
  },
  da: {
    title: "Reparation og lakering af BMW X5-bagkofanger i Torrevieja",
    description: "BMW X5-bagkofanger repareret hos PaintLab: revnet plast, beslag, udskiftning af skadede lister og lakering. Ægte før- og efterbilleder.",
    category: "Reparation af plastkofangere",
    paragraphs: [
      "Denne BMW X5 kom til PaintLab i Torrevieja med omfattende skade på bagkofangerens venstre hjørne: revnet og deformeret plast, beskadigede beslag og underlister ved udstødningen. En simpel lakreparation var ikke tilstrækkelig.",
      "Vi reparerede plasten, gendannede fastgørelsespunkterne og udskiftede de beskadigede lister. Overfladen blev klargjort og lakeret med fokus på konturer, samlinger og den blanke sorte finish. Hvis delens tilstand tillader det, kan reparationen undgå udskiftning af hele kofangeren.",
      "Ægte billeder fra forskellige vinkler viser forskellen mellem den ødelagte plast og den lakerede overflade med nye lister. Åbningen til en parkeringssensor ses stadig efter lakering; billederne dokumenterer karrosseri- og lakarbejdet, ikke montering eller test af sensoren.",
    ],
    services: ["Skadesvurdering", "Reparation af kofangerens plast", "Gendannelse af fastgørelser", "Udskiftning af beskadigede lister", "Klargøring af overflade", "Lakering og visuel kontrol"],
    images: ["Beskadiget BMW X5-bagkofanger ved venstre baghjul før reparation", "Detalje af revnet plast og beskadiget underliste", "BMW X5-bagkofanger efter reparation og lakering hos PaintLab", "Blank sort repareret kofanger med synlig sensoråbning"],
    gallery: "Detaljer af bagkofangeren før og efter reparation", cta: "Send billeder af kofangeren og skaderne via WhatsApp. Den endelige pris bekræftes efter besigtigelsen.", whatsapp: "Hej PaintLab. Jeg vil gerne have en pris på reparation og lakering af min kofanger. Jeg kan sende billeder af skaderne.",
  },
  sv: {
    title: "Reparation och lackering av BMW X5:s bakre stötfångare i Torrevieja",
    description: "BMW X5:s bakre stötfångare reparerad hos PaintLab: sprucken plast, fästen, byte av skadade lister och lackering. Äkta före- och efterbilder.",
    category: "Reparation av stötfångare i plast",
    paragraphs: [
      "Denna BMW X5 kom till PaintLab i Torrevieja med omfattande skador på den bakre stötfångarens vänstra hörn: sprucken och deformerad plast, skadade fästen och nedre lister nära avgasutloppet. En enkel lackbättring räckte inte.",
      "Vi reparerade plasten, återställde fästpunkterna och bytte de skadade listerna. Den reparerade ytan förbereddes och lackerades med fokus på konturer, anslutningar och blank svart finish. Om delens skick tillåter det kan reparationen göra det onödigt att byta hela stötfångaren.",
      "Äkta bilder från olika vinklar visar trasig plast och det lackerade resultatet med förnyade lister. Öppningen för en parkeringssensor är fortfarande synlig efter lackeringen; bilderna dokumenterar karosseri- och lackarbetet, inte montering eller test av sensorn.",
    ],
    services: ["Skadebedömning", "Reparation av stötfångarens plast", "Återställning av fästen", "Byte av skadade lister", "Förbehandling av ytan", "Lackering och visuell kontroll"],
    images: ["Skadad bakre BMW X5-stötfångare vid vänster bakhjul före reparation", "Närbild av sprucken plast och skadad nedre list", "BMW X5:s bakre stötfångare efter reparation och lackering hos PaintLab", "Blank svart reparerad stötfångare med synlig sensoröppning"],
    gallery: "Detaljer på bakre stötfångaren före och efter", cta: "Skicka bilder av stötfångaren och skadorna via WhatsApp. Slutligt pris bekräftas efter besiktning.", whatsapp: "Hej PaintLab! Jag vill gärna få ett prisförslag på reparation och lackering av min stötfångare. Jag kan skicka bilder på skadorna.",
  },
  sk: {
    title: "Oprava a lakovanie zadného nárazníka BMW X5 v Torrevieji",
    description: "Oprava zadného nárazníka BMW X5 v PaintLab: prasknutý plast, úchyty, výmena poškodených líšt a lakovanie. Skutočné fotografie pred a po.",
    category: "Oprava plastových nárazníkov",
    paragraphs: [
      "BMW X5 prišlo do PaintLab v Torrevieji s výrazným poškodením ľavého rohu zadného nárazníka: prasknutý a deformovaný plast, poškodené úchyty a spodné lišty pri výfuku. Jednoduché prelakovanie škrabancov nestačilo.",
      "Opravili sme plast nárazníka, obnovili uchytenie a vymenili poškodené lišty. Opravený povrch sme pripravili a nalakovali s dôrazom na kontúry, spoje a lesklý čierny povrch. Pokiaľ stav dielu umožňuje opravu, nie je nutné meniť celý nárazník.",
      "Skutočné fotografie z rôznych uhlov ukazujú poškodený plast a výsledok lakovania s obnovenými lištami. Na snímkach po lakovaní je ešte viditeľný otvor parkovacieho snímača; dokumentujú opravu a lakovanie, nie montáž ani test snímača.",
    ],
    services: ["Posúdenie poškodenia", "Oprava plastu nárazníka", "Obnova úchytov", "Výmena poškodených líšt", "Príprava povrchu", "Lakovanie a vizuálna kontrola"],
    images: ["Poškodený zadný nárazník BMW X5 pri ľavom zadnom kolese pred opravou", "Detail prasknutého plastu a poškodenej spodnej lišty", "Zadný nárazník BMW X5 po oprave a lakovaní v PaintLab", "Lesklá čierna povrchová úprava nárazníka s viditeľným otvorom snímača"],
    gallery: "Detaily zadného nárazníka pred opravou a po nej", cta: "Pošlite cez WhatsApp fotografie nárazníka a poškodení. Konečnú cenu potvrdíme po obhliadke.", whatsapp: "Dobrý deň, PaintLab. Prosím o odhad ceny opravy a lakovania nárazníka. Môžem poslať fotografie poškodení.",
  },
  hu: {
    title: "BMW X5 hátsó lökhárító javítása és fényezése Torreviejában",
    description: "BMW X5 hátsó lökhárító javítása a PaintLabnál: repedt műanyag, rögzítések helyreállítása, sérült díszlécek cseréje és fényezés. Valódi fotók.",
    category: "Műanyag lökhárító javítása",
    paragraphs: [
      "Ez a BMW X5 súlyosan sérült bal hátsó lökhárítósarokkal érkezett a torreviejai PaintLabba: repedt és deformált műanyag, sérült rögzítések és alsó díszítőelemek a kipufogó mellett. Egyszerű festékjavítás nem lett volna elég.",
      "Megjavítottuk a lökhárító műanyagját, helyreállítottuk a rögzítéseket és kicseréltük a sérült díszítőelemeket. Előkészítettük és lefényeztük a javított felületet, figyelve a formákra, illesztésekre és a fényes fekete bevonatra. Ha az alkatrész állapota megengedi, a javítás elkerülhetővé teszi a teljes lökhárító cseréjét.",
      "A különböző szögből készült valódi fotók a törött műanyagot és a fényezett eredményt mutatják az új díszítőelemekkel. A festés utáni képeken még látható a parkolószenzor nyílása; a képek a karosszéria- és fényezési munkát dokumentálják, nem az érzékelő beszerelését vagy tesztelését.",
    ],
    services: ["Kárfelmérés", "Lökhárító műanyagjának javítása", "Rögzítések helyreállítása", "Sérült díszítőelemek cseréje", "Felület-előkészítés", "Fényezés és vizuális ellenőrzés"],
    images: ["Sérült BMW X5 hátsó lökhárító a bal hátsó keréknél javítás előtt", "Repedt műanyag és sérült alsó díszítőelem közelről", "BMW X5 hátsó lökhárító javítás és fényezés után a PaintLabnál", "Fényes fekete javított lökhárító látható szenzornyílással"],
    gallery: "A hátsó lökhárító részletei javítás előtt és után", cta: "Küldjön WhatsAppon képeket a lökhárítóról és a sérülésekről. A végleges árat szemle után erősítjük meg.", whatsapp: "Üdvözlöm, PaintLab! Árajánlatot szeretnék lökhárító-javításra és fényezésre. Tudok képeket küldeni a sérülésekről.",
  },
  bg: {
    title: "Ремонт и боядисване на задна броня BMW X5 в Торевиеха",
    description: "Ремонт на задна броня BMW X5 в PaintLab: спукана пластмаса, възстановяване на крепежи, смяна на лайстни и боядисване. Реални снимки преди и след.",
    category: "Ремонт на пластмасови брони",
    paragraphs: [
      "Това BMW X5 пристигна в PaintLab в Торевиеха със сериозни повреди в левия ъгъл на задната броня: спукана и деформирана пластмаса, повредени крепежи и долни лайстни до изпускателната тръба. Локално пребоядисване не беше достатъчно.",
      "Ремонтирахме пластмасата, възстановихме точките на закрепване и сменихме повредените лайстни. Подготвихме ремонтираната повърхност и боядисахме бронята с внимание към формата, сглобките и черното гланцово покритие. Ако състоянието позволява, ремонтът спестява подмяната на цялата броня.",
      "Реалните снимки от различни ъгли показват счупената пластмаса и боядисания резултат с обновени лайстни. На снимките след боядисването все още се вижда отворът за паркинг датчик; те документират ремонта и боядисването, не монтажа или проверката на датчика.",
    ],
    services: ["Оценка на повредите", "Ремонт на пластмасата", "Възстановяване на крепежите", "Смяна на повредените лайстни", "Подготовка на повърхността", "Боядисване и визуална проверка"],
    images: ["Повредена задна броня BMW X5 до лявото задно колело преди ремонт", "Близък план на спукана пластмаса и повредена долна лайстна", "Задна броня BMW X5 след ремонт и боядисване в PaintLab", "Черно гланцово покритие на ремонтираната броня с видим отвор за датчик"],
    gallery: "Детайли на задната броня преди и след ремонта", cta: "Изпратете в WhatsApp снимки на бронята и повредите за предварителна оценка. Окончателната цена се потвърждава след оглед.", whatsapp: "Здравейте, PaintLab. Искам оферта за ремонт и боядисване на броня. Мога да изпратя снимки на повредите.",
  },
  pt: {
    title: "Reparação e pintura do para-choques traseiro BMW X5 em Torrevieja",
    description: "Reparação do para-choques BMW X5 na PaintLab: plástico partido, fixações, substituição de molduras e pintura. Fotos reais antes e depois.",
    category: "Reparação de para-choques em plástico",
    paragraphs: [
      "Este BMW X5 chegou à PaintLab em Torrevieja com danos importantes no canto esquerdo do para-choques traseiro: plástico fissurado e deformado, fixações danificadas e molduras inferiores partidas junto à saída de escape. Um simples retoque de pintura não era suficiente.",
      "Reparámos o plástico, recuperámos os pontos de fixação e substituímos as molduras danificadas. Preparámos a superfície reparada e pintámos o para-choques, com atenção aos contornos, encaixes e acabamento preto brilhante. Quando o estado da peça permite, a reparação evita substituir todo o para-choques.",
      "As fotografias reais de vários ângulos mostram o plástico partido e o acabamento pintado, com as molduras renovadas. Nas fotografias após a pintura ainda se vê o alojamento de um sensor de estacionamento; documentam o trabalho de carroçaria e pintura, não a montagem nem o teste do sensor.",
    ],
    services: ["Avaliação dos danos", "Reparação do plástico do para-choques", "Recuperação das fixações", "Substituição de molduras danificadas", "Preparação da superfície", "Pintura e controlo visual"],
    images: ["Para-choques traseiro BMW X5 danificado junto à roda esquerda antes da reparação", "Pormenor do plástico fissurado e moldura inferior danificada", "Para-choques BMW X5 após reparação e pintura na PaintLab", "Acabamento preto brilhante do para-choques reparado com alojamento do sensor visível"],
    gallery: "Pormenores do para-choques antes e depois da reparação", cta: "Envie fotografias do para-choques e dos danos por WhatsApp para uma avaliação inicial. Confirmamos o orçamento definitivo após inspeção.", whatsapp: "Olá PaintLab. Gostaria de um orçamento para reparar e pintar o para-choques. Posso enviar fotografias dos danos.",
  },
  el: {
    title: "Επισκευή και βαφή πίσω προφυλακτήρα BMW X5 στην Τορεβιέχα",
    description: "Επισκευή πίσω προφυλακτήρα BMW X5 στο PaintLab: σπασμένο πλαστικό, στηρίγματα, αλλαγή διακοσμητικών και βαφή. Πραγματικές φωτογραφίες πριν και μετά.",
    category: "Επισκευή πλαστικών προφυλακτήρων",
    paragraphs: [
      "Αυτή η BMW X5 έφτασε στο PaintLab στην Τορεβιέχα με σοβαρές ζημιές στην αριστερή γωνία του πίσω προφυλακτήρα: ραγισμένο και παραμορφωμένο πλαστικό, χαλασμένα στηρίγματα και κάτω διακοσμητικά κοντά στην εξάτμιση. Δεν αρκούσε μια απλή τοπική βαφή.",
      "Επισκευάσαμε το πλαστικό, αποκαταστήσαμε τα σημεία στερέωσης και αντικαταστήσαμε τα κατεστραμμένα διακοσμητικά. Προετοιμάσαμε και βάψαμε την επισκευασμένη επιφάνεια, με προσοχή στα περιγράμματα, τις ενώσεις και το γυαλιστερό μαύρο φινίρισμα. Όταν το επιτρέπει η κατάσταση του εξαρτήματος, η επισκευή αποφεύγει την πλήρη αντικατάστασή του.",
      "Οι πραγματικές φωτογραφίες από διαφορετικές γωνίες δείχνουν το σπασμένο πλαστικό και το αποτέλεσμα της βαφής με ανανεωμένα διακοσμητικά. Στις εικόνες μετά τη βαφή φαίνεται ακόμη η υποδοχή ενός αισθητήρα στάθμευσης· τεκμηριώνουν τις εργασίες φανοποιίας και βαφής, όχι την τοποθέτηση ή τη δοκιμή του αισθητήρα.",
    ],
    services: ["Εκτίμηση ζημιών", "Επισκευή πλαστικού προφυλακτήρα", "Αποκατάσταση σημείων στερέωσης", "Αντικατάσταση κατεστραμμένων διακοσμητικών", "Προετοιμασία επιφάνειας", "Βαφή και οπτικός έλεγχος"],
    images: ["Κατεστραμμένος πίσω προφυλακτήρας BMW X5 δίπλα στον αριστερό τροχό πριν την επισκευή", "Λεπτομέρεια ραγισμένου πλαστικού και κατεστραμμένου κάτω διακοσμητικού", "Πίσω προφυλακτήρας BMW X5 μετά την επισκευή και βαφή στο PaintLab", "Γυαλιστερό μαύρο φινίρισμα επισκευασμένου προφυλακτήρα με ορατή υποδοχή αισθητήρα"],
    gallery: "Λεπτομέρειες πίσω προφυλακτήρα πριν και μετά", cta: "Στείλτε στο WhatsApp φωτογραφίες του προφυλακτήρα και των ζημιών. Το τελικό κόστος επιβεβαιώνεται μετά τον έλεγχο.", whatsapp: "Γεια σας PaintLab. Θα ήθελα εκτίμηση για επισκευή και βαφή του προφυλακτήρα. Μπορώ να στείλω φωτογραφίες των ζημιών.",
  },
  cs: {
    title: "Oprava a lakování zadního nárazníku BMW X5 v Torrevieje",
    description: "Oprava zadního nárazníku BMW X5 v PaintLab: prasklý plast, upevnění, výměna poškozených lišt a lakování. Skutečné fotografie před a po.",
    category: "Oprava plastových nárazníků",
    paragraphs: [
      "Tento BMW X5 dorazil do PaintLab v Torrevieje s výrazným poškozením levého rohu zadního nárazníku: prasklý a zdeformovaný plast, poškozené úchyty a spodní lišty u výfuku. Pouhé překrytí poškození lakem nestačilo.",
      "Opravili jsme plast, obnovili upevňovací body a vyměnili poškozené lišty. Opravený povrch jsme připravili a nalakovali s důrazem na obrysy, spoje a lesklou černou povrchovou úpravu. Pokud to stav dílu umožňuje, oprava může předejít výměně celého nárazníku.",
      "Skutečné fotografie z různých úhlů ukazují rozbitý plast a nalakovaný výsledek s obnovenými lištami. Na snímcích po lakování je ještě vidět otvor parkovacího snímače; dokumentují opravu karoserie a lakování, nikoli montáž nebo testování snímače.",
    ],
    services: ["Posouzení poškození", "Oprava plastu nárazníku", "Obnova upevnění", "Výměna poškozených lišt", "Příprava povrchu", "Lakování a vizuální kontrola"],
    images: ["Poškozený zadní nárazník BMW X5 u levého zadního kola před opravou", "Detail prasklého plastu a poškozené spodní lišty", "Zadní nárazník BMW X5 po opravě a lakování v PaintLab", "Lesklý černý opravený nárazník s viditelným otvorem snímače"],
    gallery: "Detaily zadního nárazníku před opravou a po ní", cta: "Pošlete přes WhatsApp snímky nárazníku a poškození. Konečnou cenu potvrdíme po prohlídce vozidla.", whatsapp: "Dobrý den, PaintLab. Rád bych získal odhad ceny opravy a lakování nárazníku. Mohu poslat fotografie poškození.",
  },
} satisfies Record<Locale, Copy>;
