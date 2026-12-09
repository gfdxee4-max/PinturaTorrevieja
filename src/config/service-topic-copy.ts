import type { Locale } from "@/config/locales";

type PhotoTopic = "body" | "paint" | "bumper" | "headlights" | "frame" | "metal" | "underbody" | "panel";
type TopicCopy = { details?: string; process: string; photos: Record<PhotoTopic, string> };

export const serviceTopicCopy: Record<Locale, TopicCopy> = {
  es: { process: "Etapas del trabajo", photos: {
    body: "Envía fotos de los daños de la carrocería", paint: "Envía fotos del coche y de las piezas que quieres pintar",
    bumper: "Envía fotos del paragolpes dañado", headlights: "Envía fotos del estado de los faros",
    frame: "Envía una vista general del coche y fotos de las zonas dañadas", metal: "Envía fotos del metal dañado",
    underbody: "Envía fotos de las zonas accesibles de los bajos", panel: "Envía fotos de la pieza afectada y del daño de cerca",
  } },
  en: { process: "Work steps", photos: {
    body: "Send photos of the body damage", paint: "Send photos of the car and the panels you want painted",
    bumper: "Send photos of the damaged bumper", headlights: "Send photos showing the condition of the headlights",
    frame: "Send an overall photo of the car and photos of the damaged areas", metal: "Send photos of the damaged metal",
    underbody: "Send photos of accessible areas of the underside", panel: "Send photos of the affected panel and close-ups of the damage",
  } },
  ru: { process: "Этапы работы", photos: {
    body: "Отправьте фотографии повреждений кузова", paint: "Отправьте фотографии автомобиля и деталей, которые нужно покрасить",
    bumper: "Отправьте фотографии повреждённого бампера", headlights: "Отправьте фотографии, на которых видно состояние фар",
    frame: "Отправьте общий вид автомобиля и фотографии повреждённых зон", metal: "Отправьте фотографии повреждённого металла",
    underbody: "Отправьте фотографии доступных участков днища", panel: "Отправьте фотографии повреждённой детали целиком и крупным планом",
  } },
  uk: { process: "Етапи роботи", photos: {
    body: "Надішліть фотографії пошкоджень кузова", paint: "Надішліть фотографії автомобіля та деталей, які потрібно пофарбувати",
    bumper: "Надішліть фотографії пошкодженого бампера", headlights: "Надішліть фотографії, на яких видно стан фар",
    frame: "Надішліть загальний вигляд автомобіля та фотографії пошкоджених ділянок", metal: "Надішліть фотографії пошкодженого металу",
    underbody: "Надішліть фотографії доступних ділянок днища", panel: "Надішліть фото пошкодженої деталі цілком і зблизька",
  } },
  de: { process: "Arbeitsschritte", photos: {
    body: "Senden Sie Fotos der Karosserieschäden", paint: "Senden Sie Fotos des Autos und der zu lackierenden Teile",
    bumper: "Senden Sie Fotos des beschädigten Stoßfängers", headlights: "Senden Sie Fotos, auf denen der Zustand der Scheinwerfer zu sehen ist",
    frame: "Senden Sie eine Gesamtaufnahme des Autos und Fotos der beschädigten Bereiche", metal: "Senden Sie Fotos des beschädigten Metalls",
    underbody: "Senden Sie Fotos der zugänglichen Bereiche des Unterbodens", panel: "Senden Sie ein Foto des betroffenen Teils und Nahaufnahmen des Schadens",
  } },
  fr: { details: "Une remise en état après examen", process: "Les étapes de la rénovation", photos: {
    body: "Envoyez des photos des dégâts sur la carrosserie", paint: "Envoyez des photos de la voiture et des éléments à peindre",
    bumper: "Envoyez des photos du pare-chocs endommagé", headlights: "Envoyez des photos montrant l’état des phares",
    frame: "Envoyez une vue d’ensemble du véhicule et des photos des zones endommagées", metal: "Envoyez des photos du métal endommagé",
    underbody: "Envoyez des photos des zones accessibles du soubassement", panel: "Envoyez une photo de l’élément concerné et des gros plans des dégâts",
  } },
  pl: { process: "Etapy prac", photos: {
    body: "Prześlij zdjęcia uszkodzeń nadwozia", paint: "Prześlij zdjęcia samochodu i elementów do lakierowania",
    bumper: "Prześlij zdjęcia uszkodzonego zderzaka", headlights: "Prześlij zdjęcia pokazujące stan reflektorów",
    frame: "Prześlij zdjęcie całego samochodu i zdjęcia uszkodzonych miejsc", metal: "Prześlij zdjęcia uszkodzonej blachy",
    underbody: "Prześlij zdjęcia dostępnych miejsc na podwoziu", panel: "Prześlij zdjęcie całego elementu i zbliżenia uszkodzeń",
  } },
  nl: { details: "Herstel op basis van de werkelijke staat", process: "Stappen van het werk", photos: {
    body: "Stuur foto’s van de carrosserieschade", paint: "Stuur foto’s van de auto en de delen die u wilt laten spuiten",
    bumper: "Stuur foto’s van de beschadigde bumper", headlights: "Stuur foto’s waarop de staat van de koplampen te zien is",
    frame: "Stuur een overzichtsfoto van de auto en foto’s van de beschadigde zones", metal: "Stuur foto’s van het beschadigde metaal",
    underbody: "Stuur foto’s van de bereikbare delen van de onderzijde", panel: "Stuur een foto van het hele deel en detailfoto’s van de schade",
  } },
  it: { process: "Le fasi del ripristino", photos: {
    body: "Invia foto dei danni alla carrozzeria", paint: "Invia foto dell’auto e dei pezzi da verniciare",
    bumper: "Invia foto del paraurti danneggiato", headlights: "Invia foto che mostrino lo stato dei fari",
    frame: "Invia una foto d’insieme dell’auto e foto delle zone danneggiate", metal: "Invia foto del metallo danneggiato",
    underbody: "Invia foto delle zone accessibili del sottoscocca", panel: "Invia una foto del pezzo intero e dei dettagli del danno",
  } },
  nb: { process: "Slik foregår oppussingen", photos: {
    body: "Send bilder av skadene på karosseriet", paint: "Send bilder av bilen og delene som skal lakkeres",
    bumper: "Send bilder av den skadde støtfangeren", headlights: "Send bilder som viser tilstanden til frontlyktene",
    frame: "Send et oversiktsbilde av bilen og bilder av de skadde områdene", metal: "Send bilder av det skadde metallet",
    underbody: "Send bilder av de tilgjengelige delene av understellet", panel: "Send et bilde av hele delen og nærbilder av skaden",
  } },
  fi: { process: "Kunnostuksen työvaiheet", photos: {
    body: "Lähetä kuvat korivaurioista", paint: "Lähetä kuvat autosta ja maalattavista osista",
    bumper: "Lähetä kuvat vaurioituneesta puskurista", headlights: "Lähetä kuvat, joista näkyy ajovalojen kunto",
    frame: "Lähetä yleiskuva autosta ja kuvat vaurioituneista alueista", metal: "Lähetä kuvat vaurioituneesta metallista",
    underbody: "Lähetä kuvat pohjan kohdista, joihin pääsee käsiksi", panel: "Lähetä kuva koko osasta ja lähikuvat vauriosta",
  } },
  da: { details: "Renovering efter en konkret vurdering", process: "Sådan foregår arbejdet", photos: {
    body: "Send billeder af skaderne på karrosseriet", paint: "Send billeder af bilen og de dele, der skal lakeres",
    bumper: "Send billeder af den beskadigede kofanger", headlights: "Send billeder, der viser forlygternes tilstand",
    frame: "Send et oversigtsbillede af bilen og billeder af de beskadigede områder", metal: "Send billeder af det beskadigede metal",
    underbody: "Send billeder af de tilgængelige områder af undervognen", panel: "Send et billede af hele delen og nærbilleder af skaden",
  } },
  sv: { process: "Så går renoveringen till", photos: {
    body: "Skicka bilder på karosskadorna", paint: "Skicka bilder på bilen och delarna som ska lackeras",
    bumper: "Skicka bilder på den skadade stötfångaren", headlights: "Skicka bilder som visar strålkastarnas skick",
    frame: "Skicka en översiktsbild av bilen och bilder på de skadade områdena", metal: "Skicka bilder på den skadade metallen",
    underbody: "Skicka bilder på de delar av underredet som går att komma åt", panel: "Skicka en bild på hela delen och närbilder på skadan",
  } },
  sk: { details: "Renovácia podľa skutočného stavu", process: "Postup renovácie", photos: {
    body: "Pošlite fotografie poškodenia karosérie", paint: "Pošlite fotografie auta a dielov, ktoré chcete nalakovať",
    bumper: "Pošlite fotografie poškodeného nárazníka", headlights: "Pošlite fotografie, na ktorých vidno stav svetlometov",
    frame: "Pošlite celkový záber auta a fotografie poškodených miest", metal: "Pošlite fotografie poškodeného plechu",
    underbody: "Pošlite fotografie prístupných častí spodku auta", panel: "Pošlite fotografiu celého dielu a detailné zábery poškodenia",
  } },
  hu: { details: "Felújítás az állapot alapján", process: "A munka lépései", photos: {
    body: "Küldjön képeket a karosszéria sérüléseiről", paint: "Küldjön képeket az autóról és a fényezendő elemekről",
    bumper: "Küldjön képeket a sérült lökhárítóról", headlights: "Küldjön képeket a fényszórók állapotáról",
    frame: "Küldjön egy képet az egész autóról és képeket a sérült részekről", metal: "Küldjön képeket a sérült fémfelületről",
    underbody: "Küldjön képeket az alváz hozzáférhető részeiről", panel: "Küldjön képet az egész elemről és közeli képeket a sérülésről",
  } },
  bg: { details: "Възстановяване според състоянието", process: "Етапи на работата", photos: {
    body: "Изпратете снимки на повредите по каросерията", paint: "Изпратете снимки на автомобила и на детайлите за боядисване",
    bumper: "Изпратете снимки на повредената броня", headlights: "Изпратете снимки, на които се вижда състоянието на фаровете",
    frame: "Изпратете обща снимка на автомобила и снимки на повредените зони", metal: "Изпратете снимки на повредения метал",
    underbody: "Изпратете снимки на достъпните участъци от дъното на автомобила", panel: "Изпратете обща снимка на детайла и близки снимки на повредата",
  } },
  pt: { process: "Etapas do trabalho", photos: {
    body: "Envie fotografias dos danos na carroçaria", paint: "Envie fotografias do carro e das peças a pintar",
    bumper: "Envie fotografias do para-choques danificado", headlights: "Envie fotografias que mostrem o estado dos faróis",
    frame: "Envie uma fotografia geral do carro e imagens das zonas danificadas", metal: "Envie fotografias do metal danificado",
    underbody: "Envie fotografias das zonas acessíveis da parte inferior do carro", panel: "Envie uma fotografia da peça inteira e fotografias dos danos em pormenor",
  } },
  el: { process: "Τα στάδια αποκατάστασης", photos: {
    body: "Στείλτε φωτογραφίες των ζημιών στο αμάξωμα", paint: "Στείλτε φωτογραφίες του αυτοκινήτου και των μερών που θέλετε να βαφτούν",
    bumper: "Στείλτε φωτογραφίες του προφυλακτήρα που έχει υποστεί ζημιά", headlights: "Στείλτε φωτογραφίες που δείχνουν την κατάσταση των φαναριών",
    frame: "Στείλτε μια γενική φωτογραφία του αυτοκινήτου και φωτογραφίες των σημείων με ζημιές", metal: "Στείλτε φωτογραφίες του μετάλλου που έχει υποστεί ζημιά",
    underbody: "Στείλτε φωτογραφίες των προσβάσιμων σημείων στο κάτω μέρος του αυτοκινήτου", panel: "Στείλτε μια φωτογραφία ολόκληρου του εξαρτήματος και κοντινές λήψεις της ζημιάς",
  } },
  cs: { details: "Renovace podle skutečného stavu", process: "Postup renovace", photos: {
    body: "Pošlete fotografie poškození karoserie", paint: "Pošlete fotografie auta a dílů, které chcete nalakovat",
    bumper: "Pošlete fotografie poškozeného nárazníku", headlights: "Pošlete fotografie, na kterých je vidět stav světlometů",
    frame: "Pošlete celkový snímek auta a fotografie poškozených míst", metal: "Pošlete fotografie poškozeného plechu",
    underbody: "Pošlete fotografie přístupných míst na spodku auta", panel: "Pošlete snímek celého dílu a detailní fotografie poškození",
  } },
};

export const headlightSurfaceCheck: Record<Exclude<Locale, "es">, string> = {
  en: "We check the clarity and evenness of the restored outer surface and look for marks that are still visible.",
  ru: "Проверяем прозрачность и равномерность обработанной наружной поверхности фары и отмечаем оставшиеся видимые следы.",
  uk: "Перевіряємо прозорість і рівномірність обробленої зовнішньої поверхні фари та відзначаємо сліди, які ще видно.",
  de: "Wir prüfen die Klarheit und Gleichmäßigkeit der aufbereiteten Außenseite der Scheinwerferabdeckung und achten auf noch sichtbare Spuren.",
  fr: "Nous vérifions la transparence et l’uniformité de la surface extérieure rénovée du phare et repérons les traces encore visibles.",
  pl: "Sprawdzamy przejrzystość i jednolitość odnowionej zewnętrznej powierzchni klosza oraz ślady, które nadal są widoczne.",
  nl: "We controleren de helderheid en gelijkmatigheid van de herstelde buitenkant van de koplamp en letten op sporen die nog zichtbaar zijn.",
  it: "Controlliamo la trasparenza e l’uniformità della superficie esterna del faro dopo il ripristino e verifichiamo se restano segni visibili.",
  nb: "Vi sjekker klarhet og jevnhet på den behandlede utsiden av lykteglasset og ser etter merker som fortsatt er synlige.",
  fi: "Tarkistamme kunnostetun ajovalon ulkopinnan kirkkauden ja tasaisuuden sekä sen, jäikö pintaan näkyviä jälkiä.",
  da: "Vi kontrollerer klarheden og ensartetheden af forlygtens behandlede yderside og ser efter synlige mærker.",
  sv: "Vi kontrollerar att strålkastarens behandlade utsida är klar och jämn och ser efter märken som fortfarande syns.",
  sk: "Kontrolujeme čírosť a rovnomernosť obnovenej vonkajšej plochy svetlometu a všímame si zostávajúce viditeľné stopy.",
  hu: "Ellenőrizzük a felújított fényszóróbúra külső felületének átlátszóságát és egyenletességét, valamint a még látható nyomokat.",
  bg: "Проверяваме прозрачността и равномерността на възстановената външна повърхност на фара и оглеждаме за останали видими следи.",
  pt: "Verificamos a transparência e a uniformidade da superfície exterior recuperada do farol e observamos as marcas que ainda sejam visíveis.",
  el: "Ελέγχουμε τη διαύγεια και την ομοιομορφία της εξωτερικής επιφάνειας του φαναριού μετά την αποκατάσταση, καθώς και τυχόν ορατά σημάδια που απομένουν.",
  cs: "Kontrolujeme čirost a rovnoměrnost obnoveného vnějšího povrchu světlometu a také případné stopy, které zůstaly viditelné.",
};

export function getServicePhotoPrompt(locale: Locale, service: string | undefined) {
  const photos = serviceTopicCopy[locale].photos;
  switch (service) {
    case "body": case "paint": case "bumper": case "headlights":
    case "frame": case "metal": case "underbody":
      return photos[service];
    case "roof": case "quarter": case "tailgate": case "sills":
      return photos.panel;
    default:
      return undefined;
  }
}
