// Issue #101 — Områdeguide Japan. Kurateret indhold; se src/lib/area-guides.ts.
// approved: false ⇒ vises KUN i preview som udkast. Sættes til true i en PR,
// når teksten er godkendt (godkendelsesdokument 2026-12-01).

import type { AreaGuide } from "@/lib/area-guides";

export const JAPAN_AREA_GUIDES: readonly AreaGuide[] = [
  {
    "slug": "tokyo",
    "country": "Japan",
    "name": "Tokyo",
    "aliases": [
      "Tokyo",
      "Tokyo, Japan",
      "Tokio",
      "Shinjuku",
      "Shibuya",
      "Asakusa",
      "Ginza"
    ],
    "intro": "Tokyo er en by af kontraster. Skyskrabere og neonlys ligger side om side med stille templer, små gyder og grønne parker, og hvert kvarter har sin egen stemning. Byen er overraskende rolig og velorganiseret, og med metroen kommer I nemt rundt.",
    "experiences": [
      "Sensō-ji i Asakusa, Tokyos ældste tempel – helst tidligt om morgenen",
      "Gamle træhuse og små værksteder i kvarteret Yanaka",
      "Shibuyas berømte fodgængerfelt og Shinjuku om aftenen med neon og små barer i Golden Gai",
      "TeamLab Planets, hvor I går barfodet gennem lys, vand og spejle"
    ],
    "approved": false
  },
  {
    "slug": "kyoto",
    "country": "Japan",
    "name": "Kyoto",
    "aliases": [
      "Kyoto",
      "Kyoto, Japan",
      "Gion",
      "Arashiyama"
    ],
    "intro": "Kyoto er det klassiske Japan. Byen var kejserlig hovedstad i over tusind år, og her finder I templer, træhuse, haver og historiske gader i et roligere tempo end i Tokyo.",
    "experiences": [
      "Fushimi Inari, hvor tusindvis af røde torii-porte snor sig op ad bjerget – start tidligt",
      "Den gyldne pavillon Kinkaku-ji og bambusskoven i Arashiyama",
      "De gamle gader Ninenzaka og Sannenzaka ned mod Gion, hvor I med lidt held ser en geiko om aftenen",
      "En traditionel teceremoni, fx i teområdet Uji"
    ],
    "note": "Nara og Osaka ligger tæt på og passer fint som dagsture.",
    "approved": false
  },
  {
    "slug": "osaka",
    "country": "Japan",
    "name": "Osaka",
    "aliases": [
      "Osaka",
      "Osaka, Japan",
      "Namba",
      "Umeda",
      "Dotonbori"
    ],
    "intro": "Osaka kaldes Japans madby. Stemningen er mere afslappet og uformel end i Tokyo, og aftenerne foregår gerne i små gadekøkkener og barer under neonlyset.",
    "experiences": [
      "Dotonbori med neonskilte og gadekøkkener – smag takoyaki og kushikatsu",
      "Kuromon-markedet med fisk, frugt og lokale retter",
      "Osaka Castle i en stor park med voldgrave og stenmure",
      "Det ældre, livlige kvarter Shinsekai"
    ],
    "note": "Med børn: Universal Studios Japan ligger i Osaka.",
    "approved": false
  },
  {
    "slug": "fuji",
    "country": "Japan",
    "name": "Mt. Fuji og Fuji-søerne",
    "aliases": [
      "Kawaguchiko",
      "Fujikawaguchiko",
      "Fuji",
      "Mt. Fuji",
      "Mount Fuji",
      "Yamanashi",
      "Gotemba",
      "Gotemba, Japan",
      "Fujiyoshida"
    ],
    "intro": "Ved foden af Mt. Fuji sænkes tempoet, og naturen får lov at fylde. Området omkring Kawaguchiko-søen er en af de fem Fuji-søer, med onsen-hoteller, stille landsbyer og – når vejret tillader det – udsigt direkte til bjerget.",
    "experiences": [
      "En cykeltur rundt om søen",
      "Udsigten fra Chureito-pagoden med Fuji i baggrunden",
      "Skoven Aokigahara og de nærliggende lavahuler",
      "Et varmt bad i en onsen efter en dag i naturen"
    ],
    "note": "Fuji gemmer sig ofte i skyer, især om sommeren. Klare morgener giver den bedste chance for udsigt.",
    "approved": false
  },
  {
    "slug": "kanazawa",
    "country": "Japan",
    "name": "Kanazawa",
    "aliases": [
      "Kanazawa",
      "Kanazawa, Japan"
    ],
    "intro": "Kanazawa er en historisk by med velbevarede geisha- og samuraikvarterer. Byen er roligere end Tokyo og Kyoto og fungerer godt som et pusterum mellem de to.",
    "experiences": [
      "Kenrokuen, regnet for en af Japans tre smukkeste haver",
      "Geishakvarteret Higashi Chaya med gamle tehuse",
      "Samuraikvarteret Nagamachi",
      "Omicho-markedet og byens friske fisk og skaldyr"
    ],
    "approved": false
  },
  {
    "slug": "hiroshima",
    "country": "Japan",
    "name": "Hiroshima",
    "aliases": [
      "Hiroshima",
      "Hiroshima, Japan"
    ],
    "intro": "Hiroshima er i dag en levende, grøn by ved vandet, men også et sted med en stærk historie. Mange bruger byen som base for et besøg på øen Miyajima.",
    "experiences": [
      "Fredsparken med Atombombe-kuplen og Fredsmuseet",
      "Hiroshima-style okonomiyaki med kål og nudler, stegt på en varm plade",
      "Dagstur med færge til Miyajima"
    ],
    "approved": false
  },
  {
    "slug": "miyajima",
    "country": "Japan",
    "name": "Miyajima",
    "aliases": [
      "Miyajima",
      "Itsukushima"
    ],
    "intro": "Miyajima er en naturskøn ø en kort færgetur fra Hiroshima. Øen er kendt for Itsukushima-helligdommen, hvis store røde torii-port står ude i vandet ved højvande.",
    "experiences": [
      "Itsukushima-helligdommen og den svævende torii-port",
      "Svævebane op på bjerget Misen med udsigt over øerne i Seto-indlandshavet",
      "En aftentur, når dagsturisterne er taget hjem"
    ],
    "note": "Torii-porten ser kun ud til at svæve ved højvande – tidevandstider kan tjekkes lokalt.",
    "approved": false
  },
  {
    "slug": "nara",
    "country": "Japan",
    "name": "Nara",
    "aliases": [
      "Nara",
      "Nara, Japan"
    ],
    "intro": "Nara var Japans første faste hovedstad og er i dag en rolig by fuld af templer og parker. Byen er mest kendt for de fritgående hjorte, der bevæger sig frit mellem templerne.",
    "experiences": [
      "Tōdai-ji med en af verdens største træbygninger og en kæmpe Buddha i bronze",
      "Nara-parken og de fritgående hjorte",
      "Helligdommen Kasuga Taisha med hundredvis af stenlanterner"
    ],
    "note": "Under en time med tog fra Kyoto – oplagt som dagstur.",
    "approved": false
  },
  {
    "slug": "ishigaki",
    "country": "Japan",
    "name": "Ishigaki og Yaeyama-øerne",
    "aliases": [
      "Ishigaki",
      "Ishigaki, Japan",
      "Yaeyama",
      "Taketomi"
    ],
    "intro": "Langt mod syd ligger Ishigaki, en subtropisk ø i Okinawa-regionen. Her handler det om hvide strande, klart vand og koralrev – en rolig afslutning efter storbyerne.",
    "experiences": [
      "Kabira-bugten med turkis vand og glasbundsbåde",
      "Snorkling ved koralrev, hvor I om sommeren og det tidlige efterår har gode chancer for at se mantaer",
      "En kort færgetur til Taketomi med røde tegltage og hvide sandveje"
    ],
    "note": "Mantaer er vilde dyr og kan aldrig garanteres.",
    "approved": false
  },
  {
    "slug": "okinawa",
    "country": "Japan",
    "name": "Okinawa (hovedøen)",
    "aliases": [
      "Okinawa",
      "Naha",
      "Okinawa, Japan"
    ],
    "intro": "Okinawa er Japans sydligste præfektur med et varmt klima, strande og en kultur, der adskiller sig fra resten af landet. Hovedøen kombinerer byliv i Naha med rolige kyststrækninger.",
    "experiences": [
      "Kokusai-dori i Naha med markeder og lokale specialiteter",
      "Strande og snorkling langs kysten",
      "Okinawas eget køkken, fx Okinawa-soba"
    ],
    "approved": false
  },
  {
    "slug": "hakone",
    "country": "Japan",
    "name": "Hakone",
    "aliases": [
      "Hakone",
      "Hakone, Japan",
      "Gora",
      "Lake Ashi",
      "Ashinoko"
    ],
    "intro": "Hakone er et bjergrigt onsen-område nær Mt. Fuji og et klassisk sted at bo på en traditionel ryokan. Her er vulkansk aktivitet, skove, søer og – på klare dage – udsigt til Fuji.",
    "experiences": [
      "Sejltur på Ashi-søen og den røde torii-port ved Hakone-helligdommen",
      "Svævebane over det vulkanske område Owakudani",
      "Hakone Open-Air Museum med skulpturer i landskabet",
      "En aften på en ryokan med onsen og japansk middag"
    ],
    "approved": false
  },
  {
    "slug": "takayama",
    "country": "Japan",
    "name": "Takayama",
    "aliases": [
      "Takayama",
      "Hida",
      "Hida-Takayama"
    ],
    "intro": "Takayama ligger i de japanske alper og har en af Japans bedst bevarede gamle bydele. Træhuse, små sake-bryggerier og morgenmarkeder giver byen en hyggelig, rolig stemning.",
    "experiences": [
      "Den gamle bydel Sanmachi Suji med træhuse og sake-bryggerier",
      "Morgenmarkedet langs floden",
      "Frilandsmuseet Hida no Sato",
      "Hida-oksekød, regionens specialitet"
    ],
    "note": "Shirakawa-go ligger tæt på og passer godt som udflugt.",
    "approved": false
  },
  {
    "slug": "shirakawa-go",
    "country": "Japan",
    "name": "Shirakawa-go",
    "aliases": [
      "Shirakawa-go",
      "Shirakawago",
      "Ogimachi",
      "Gokayama"
    ],
    "intro": "Shirakawa-go er en landsby i bjergene, kendt for sine gassho-zukuri-huse med stejle stråtage, bygget til at klare den tunge sne. Landsbyen har siden 1995 været på UNESCOs verdensarvsliste.",
    "experiences": [
      "En gåtur mellem de gamle stråtækte huse i Ogimachi",
      "Udsigten over landsbyen fra udsigtspunktet over byen",
      "Et af husene, der er åbne som museum"
    ],
    "approved": false
  },
  {
    "slug": "toyama",
    "country": "Japan",
    "name": "Toyama og Tateyama Kurobe Alpine Route",
    "aliases": [
      "Toyama",
      "Toyama, Japan",
      "Tateyama",
      "Kurobe",
      "Alpine Route"
    ],
    "intro": "Toyama ligger ved Japanhavet med de japanske alper i ryggen. Byen er udgangspunkt for Tateyama Kurobe Alpine Route, en spektakulær rute med tog, bus og svævebaner gennem højfjeldet.",
    "experiences": [
      "Tateyama Kurobe Alpine Route gennem alperne",
      "Om foråret: de høje snevægge ved Yuki no Otani",
      "Frisk fisk og skaldyr fra Toyama-bugten"
    ],
    "note": "Alpine Route er åben fra midten af april til slutningen af november.",
    "approved": false
  },
  {
    "slug": "matsumoto",
    "country": "Japan",
    "name": "Matsumoto",
    "aliases": [
      "Matsumoto",
      "Matsumoto, Japan"
    ],
    "intro": "Matsumoto er en charmerende by i de japanske alper, mest kendt for sin sorte borg – en af kun fem borge i Japan, der er udnævnt til nationalskat. Byen er en god port til bjergene.",
    "experiences": [
      "Matsumoto-borgen og parken omkring den",
      "De gamle handelsgader Nakamachi og Nawate",
      "Udflugter ud i de japanske alper"
    ],
    "approved": false
  },
  {
    "slug": "kiso",
    "country": "Japan",
    "name": "Kiso-dalen (Magome og Tsumago)",
    "aliases": [
      "Kiso",
      "Kiso Valley",
      "Magome",
      "Tsumago",
      "Nakasendo"
    ],
    "intro": "I Kiso-dalen går den gamle Nakasendo-handelsvej, der i Edo-tiden forbandt Tokyo og Kyoto. Poststationerne Magome og Tsumago er bevaret med træhuse og stenbelagte gader.",
    "experiences": [
      "Vandreturen mellem Magome og Tsumago, ca. 8 km og omkring 3 timer",
      "En nat på en traditionel kro i en af poststationerne",
      "Tsumago om aftenen, når lanterne lyser gaderne op"
    ],
    "approved": false
  },
  {
    "slug": "kobe",
    "country": "Japan",
    "name": "Kobe",
    "aliases": [
      "Kobe",
      "Kobe, Japan"
    ],
    "intro": "Kobe er en åben havneby mellem bjerge og hav, kendt for sit kosmopolitiske præg og det berømte Kobe-oksekød.",
    "experiences": [
      "Kobe-oksekød på en af byens teppanyaki-restauranter",
      "Havneområdet og Harborland om aftenen",
      "Kvarteret Kitano med gamle vestlige huse",
      "Onsen-byen Arima i bjergene bag Kobe"
    ],
    "approved": false
  },
  {
    "slug": "himeji",
    "country": "Japan",
    "name": "Himeji",
    "aliases": [
      "Himeji"
    ],
    "intro": "Himeji er kendt for Himeji-borgen, ofte kaldt Japans smukkeste borg. Den hvide borg er på UNESCOs verdensarvsliste og en af kun fem borge, der er udnævnt til nationalskat.",
    "experiences": [
      "Himeji-borgen og dens borgområde",
      "Haven Kōko-en ved siden af borgen"
    ],
    "note": "Passer godt som stop på togrejsen mellem Kyoto/Osaka og Hiroshima.",
    "approved": false
  },
  {
    "slug": "nikko",
    "country": "Japan",
    "name": "Nikko",
    "aliases": [
      "Nikko",
      "Nikkō"
    ],
    "intro": "Nikko ligger i bjergene nord for Tokyo og er kendt for de rigt udsmykkede templer og helligdomme omgivet af skov. Tōshō-gū, mausoleet for shogunen Tokugawa Ieyasu, er på UNESCOs verdensarvsliste.",
    "experiences": [
      "Tōshō-gū og de omkringliggende templer",
      "Natur, vandfald og søer i nationalparken",
      "Onsen i bjergene"
    ],
    "approved": false
  },
  {
    "slug": "kamakura",
    "country": "Japan",
    "name": "Kamakura",
    "aliases": [
      "Kamakura"
    ],
    "intro": "Kamakura er en tidligere hovedstad ved kysten syd for Tokyo, med templer, skovklædte stier og en afslappet strandby-stemning.",
    "experiences": [
      "Den store Buddha i bronze ved Kōtoku-in",
      "Templer og vandrestier mellem de skovklædte bakker",
      "Shoppinggaden Komachi-dori"
    ],
    "note": "Oplagt dagstur fra Tokyo.",
    "approved": false
  },
  {
    "slug": "koyasan",
    "country": "Japan",
    "name": "Koyasan",
    "aliases": [
      "Koyasan",
      "Mount Koya",
      "Mt. Koya",
      "Koya"
    ],
    "intro": "Koyasan er et helligt bjerg og centrum for Shingon-buddhismen, grundlagt af munken Kōbō Daishi. Her kan I overnatte i et tempel og opleve munkenes hverdag tæt på.",
    "experiences": [
      "En nat i et tempel med vegetarisk munkekøkken (shojin ryori)",
      "Munkenes morgenbøn",
      "Okunoin, en stemningsfuld skovkirkegård med tusindvis af gravsten og lanterner"
    ],
    "note": "Overnatning i tempel er enkel – det er oplevelsen, ikke luksus, der er pointen.",
    "approved": false
  },
  {
    "slug": "naoshima",
    "country": "Japan",
    "name": "Naoshima",
    "aliases": [
      "Naoshima"
    ],
    "intro": "Naoshima er en lille ø i Seto-indlandshavet, der er blevet kendt som Japans kunstø. Moderne kunst og arkitektur er placeret i landskabet og i de gamle landsbyer.",
    "experiences": [
      "Chichu Art Museum, bygget ind i bakken",
      "Kunstprojekterne i landsbyen Honmura",
      "Udendørs kunst langs kysten"
    ],
    "note": "Mange museer har lukket mandag.",
    "approved": false
  },
  {
    "slug": "tsuruga",
    "country": "Japan",
    "name": "Tsuruga",
    "aliases": [
      "Tsuruga",
      "Tsuruga, Japan"
    ],
    "intro": "Tsuruga er en havneby ved Japanhavet og siden 2024 endestation for Hokuriku-shinkansen. Byen er rolig og lidt uden for de klassiske turistruter.",
    "experiences": [
      "Kehi Jingu, en af regionens vigtigste helligdomme med en stor torii-port i træ",
      "Fyrretræsskoven og stranden ved Kehi no Matsubara",
      "Frisk fisk og skaldyr fra havnen"
    ],
    "approved": false
  },
  {
    "slug": "sapporo",
    "country": "Japan",
    "name": "Sapporo og Hokkaido",
    "aliases": [
      "Sapporo",
      "Hokkaido",
      "Niseko",
      "Otaru"
    ],
    "intro": "Hokkaido er Japans nordligste store ø med vide landskaber, et køligere klima og en stærk madkultur. Sapporo er øens største by og et godt udgangspunkt.",
    "experiences": [
      "Sapporos ramen og friske skaldyr",
      "Kanalbyen Otaru",
      "Om vinteren: sne, ski og Sapporo Snow Festival i februar"
    ],
    "approved": false
  },
];
