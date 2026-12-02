// Issue #101: Områdeguide Japan. Kurateret indhold; se src/lib/area-guides.ts.
// v2 (2026-12-02): rettelser fra Christian (Japan-ekspert) og Mille (tone) indarbejdet.
// approved: true betyder, at teksten er godkendt til production. Ingen tankestreger (testet).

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
      "Sensō-ji i Asakusa, Tokyos ældste tempel. Kom helst tidligt om morgenen.",
      "Tsukiji Outer Market om formiddagen, hvor I kan gå på opdagelse i de smalle markedsgader og smage frisk sushi eller japansk omelet.",
      "Gamle træhuse og små værksteder i kvarteret Yanaka.",
      "Shibuyas berømte fodgængerfelt og Shinjuku om aftenen med neon og små barer i Golden Gai.",
      "Tokyo Tower og Zōjō-ji-templet lige ved siden af, hvor det røde tårn rejser sig bag de gamle bygninger."
    ],
    "approved": true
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
      "Fushimi Inari, hvor tusindvis af røde torii-porte snor sig op ad bjerget. Start tidligt.",
      "Den gyldne pavillon Kinkaku-ji og bambusskoven i Arashiyama.",
      "Kiyomizu-dera med sin store træterrasse og udsigt over Kyoto. Herfra kan I gå ned ad de gamle gader Sannenzaka og Ninenzaka og videre til Gions traditionelle tehuse, hvor I med lidt held ser en geiko, som geishaerne kaldes i Kyoto.",
      "Nishiki-markedet, kendt som Kyotos køkken, med små madbutikker og lokale specialiteter som yuba og japansk rulleomelet.",
      "En traditionel teceremoni, fx i teområdet Uji."
    ],
    "note": "Nara og Osaka ligger tæt på og passer fint som dagsture.",
    "approved": true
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
    "intro": "Ved foden af Mt. Fuji sænkes tempoet, og naturen får lov at fylde. Kawaguchiko-søen er en af de fem Fuji-søer, og her finder I stille landsbyer, onsen-hoteller og, når vejret tillader det, udsigt direkte til bjerget. En onsen er et varmt bad med vand fra naturlige kilder, og et bad efter en dag i naturen er en klassisk japansk oplevelse.",
    "experiences": [
      "En cykeltur langs Kawaguchiko-søen med stop ved Oishi Park på nordbredden, hvor blomsterne skifter med årstiden.",
      "Chureito-pagoden med udsigt over byen og, på klare dage, Mt. Fuji i baggrunden.",
      "Itchiku Kubota-museet med kunstnerens håndfarvede kimonoer og de landskaber, han har skabt på stoffet.",
      "Skoven Aokigahara og de nærliggende lavahuler."
    ],
    "note": "Fuji gemmer sig ofte i skyer, især om sommeren. Klare morgener giver den bedste chance for udsigt.",
    "approved": true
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
      "Dotonbori med neonskilte langs kanalen og takoyaki, små dejkugler med blæksprutte. Lige i nærheden ligger det lille Hōzenji-tempel og de smalle gyder omkring det.",
      "Shinsekai med det gamle Tsūtenkaku-tårn og små spisesteder, hvor I kan smage kushikatsu, sprødstegte spyd med kød, fisk eller grøntsager.",
      "Kuromon-markedet med fisk, frugt og lokale retter.",
      "Osaka Castle i en stor park med voldgrave og stenmure.",
      "Umeda Sky Building med udsigt over byen fra den åbne tagterrasse, særligt flot når byens lys tændes."
    ],
    "note": "En dagstur til Nara tager cirka 40 minutter med tog fra Osaka-Namba. Med børn ligger Universal Studios Japan også i Osaka.",
    "approved": true
  },
  {
    "slug": "kanazawa",
    "country": "Japan",
    "name": "Kanazawa",
    "aliases": [
      "Kanazawa",
      "Kanazawa, Japan"
    ],
    "intro": "Kanazawa er en historisk by med velbevarede geisha- og samuraikvarterer, og her oplever I et mere lokalt Japan. Byen er roligere end Tokyo og Kyoto og fungerer godt som et pusterum mellem de to.",
    "experiences": [
      "Kenrokuen, regnet for en af Japans tre smukkeste haver, og slotsparken ved siden af.",
      "Geishakvarteret Higashi Chaya med gamle tehuse.",
      "Samuraikvarteret Nagamachi, hvor I kan besøge Nomura-familiens gamle samuraihus med en lille japansk have.",
      "Et bladguldsværksted, hvor I kan prøve byens traditionelle håndværk og dekorere fx et par spisepinde med bladguld.",
      "Omicho-markedet med friske fisk og skaldyr, og byens egen Kanazawa-curry."
    ],
    "note": "Shirakawa-go ligger cirka 1 time og 20 minutter med direkte bus fra Kanazawa og er en oplagt dagstur.",
    "approved": true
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
    "intro": "Takayama ligger i de japanske alper og har en af Japans bedst bevarede gamle bydele. Træhuse, små sakebryggerier og morgenmarkeder giver byen en hyggelig, rolig stemning.",
    "experiences": [
      "Den gamle bydel Sanmachi Suji med købmandshuse og sakebryggerier.",
      "Takayama Jinya, det tidligere administrationssæde fra Edo-perioden, hvor I kan gå gennem de gamle rum med tatamimåtter.",
      "Miyagawa-morgenmarkedet langs floden, hvor boderne sælger lokale råvarer og små håndværksprodukter.",
      "Frilandsmuseet Hida no Sato.",
      "Hida-oksekød, regionens specialitet."
    ],
    "note": "Shirakawa-go ligger cirka 50 minutter med direkte bus fra Takayama og er en oplagt dagstur.",
    "approved": true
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
    "intro": "Toyama ligger ved kysten til Det Japanske Hav med de japanske alper i ryggen, cirka 2 timer fra Tokyo med shinkansen. Byen er udgangspunkt for Tateyama Kurobe Alpine Route, en spektakulær rute med tog, bus og svævebaner gennem højfjeldet.",
    "experiences": [
      "Alpine Route med stop ved Kurobe-dæmningen og Murodo, hvor I kan gå en kort tur til den lille vulkansø Mikurigaike, når stien er fri for sne.",
      "De høje snevægge ved Yuki no Otani, som normalt kan opleves fra midten af april til sidst i juni.",
      "Toyama Glass Art Museum med moderne glaskunst i en bygning tegnet af den japanske arkitekt Kengo Kuma.",
      "Frisk fisk og skaldyr fra Toyama-bugten."
    ],
    "note": "Alpine Route er åben fra midten af april til slutningen af november.",
    "approved": true
  },
  {
    "slug": "matsumoto",
    "country": "Japan",
    "name": "Matsumoto",
    "aliases": [
      "Matsumoto",
      "Matsumoto, Japan"
    ],
    "intro": "Matsumoto er en charmerende by i de japanske alper, mest kendt for sin sorte borg, en af kun fem borge i Japan, der er udnævnt til nationalskat. Byen er en god port til bjergene.",
    "experiences": [
      "Matsumoto-borgen og parken omkring den.",
      "De gamle handelsgader Nakamachi og Nawate.",
      "Matsumoto City Museum of Art med værker af Yayoi Kusama, der er født i byen og kendt for sine farverige prikmønstre.",
      "En dagstur til Kamikochi, hvor I kan gå langs Azusa-floden ved Kappa-broen med udsigt til de japanske alper."
    ],
    "note": "Kamikochi er normalt åbent fra midten af april til midten af november.",
    "approved": true
  },
  {
    "slug": "tsuruga",
    "country": "Japan",
    "name": "Tsuruga",
    "aliases": [
      "Tsuruga",
      "Tsuruga, Japan"
    ],
    "intro": "Tsuruga er en rolig havneby ved Det Japanske Hav og siden 2024 endestation for Hokuriku-shinkansen. Byen ligger lidt uden for de klassiske turistruter.",
    "experiences": [
      "Port of Humanity Tsuruga Museum ved havnen, der fortæller historien om de polske forældreløse børn og jødiske flygtninge, der fandt vej til Japan via Tsuruga.",
      "Kehi Jingu, en af regionens vigtigste helligdomme med en stor torii-port i træ.",
      "Fyrretræsskoven og stranden ved Kehi no Matsubara.",
      "Fiskemarkedet Nihonkai Sakanamachi, hvor I kan se dagens fangst og spise frokost på et af de små spisesteder."
    ],
    "approved": true
  },
  {
    "slug": "kobe",
    "country": "Japan",
    "name": "Kobe",
    "aliases": [
      "Kobe",
      "Kobe, Japan"
    ],
    "intro": "Kobe er en åben havneby, der ligger smukt mellem Rokko-bjergene og havet. Byen er kendt for sit berømte Kobe-oksekød og for gamle vestlige huse fra tiden, hvor havnen åbnede for udlandet.",
    "experiences": [
      "Kobe-oksekød på en af byens teppanyaki-restauranter.",
      "En gåtur forbi Kitanos gamle vestlige huse og svævebanen op til Nunobikis urte- og blomsterhaver med udsigt over byen og havnen.",
      "Sakekvarteret Nada, hvor I på et bryggerimuseum kan lære, hvordan japansk sake bliver brygget, og flere steder smage den.",
      "Onsen-byen Arima i bjergene bag Kobe."
    ],
    "approved": true
  },
  {
    "slug": "hiroshima",
    "country": "Japan",
    "name": "Hiroshima",
    "aliases": [
      "Hiroshima",
      "Hiroshima, Japan"
    ],
    "intro": "Hiroshima er i dag en levende, grøn by ved vandet og samtidig et sted med en stærk historie. Byen er også den naturlige base for et besøg på den smukke ø Miyajima.",
    "experiences": [
      "Fredsparken med Atombombe-kuplen og Fredsmuseet.",
      "Shukkeien-haven, hvor små broer og stier snor sig rundt om dammen midt i byen.",
      "Hiroshima-style okonomiyaki med kål og nudler, stegt på en varm plade.",
      "En dagstur med færge til Miyajima, hvor I kan besøge Itsukushima-helligdommen og se den røde torii-port, der ved højvande ser ud til at svæve på vandet."
    ],
    "approved": true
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
    "intro": "Langt mod syd i Okinawa-øerne ligger Ishigaki, en subtropisk ø med hvide strande, turkis vand og koralrev. Her er tempoet roligt og stemningen helt anderledes end i storbyerne, et sted at slappe af efter de mange indtryk.",
    "experiences": [
      "Kabira-bugten med turkis vand og glasbundsbåde.",
      "Snorkling ved koralrev, hvor I om sommeren og det tidlige efterår har gode chancer for at se mantarokker.",
      "En kort færgetur til den lille ø Taketomi, hvor tiden står stille, med hvide sandveje og stille strande."
    ],
    "note": "Mantarokker er vilde dyr, og man kan aldrig være sikker på at se dem.",
    "approved": true
  },
  {
    "slug": "miyajima",
    "country": "Japan",
    "name": "Miyajima",
    "aliases": [
      "Miyajima",
      "Itsukushima"
    ],
    "intro": "Miyajima er en naturskøn ø en kort færgetur fra Hiroshima. Øen er kendt for Itsukushima-helligdommen, hvis store røde torii-port står ude i vandet ved højvande, og for de tamme hjorte, der går frit rundt mellem templer og gader.",
    "experiences": [
      "Itsukushima-helligdommen og den svævende torii-port.",
      "Daishō-in-templet ved foden af bjerget Misen.",
      "Svævebanen til udsigtspunktet Shishiiwa med udsigt over øerne i Seto-indlandshavet. Herfra er der cirka 30 minutters gang til toppen af Misen.",
      "En aftentur, når dagsturisterne er taget hjem. Særligt dejligt, hvis I overnatter på øen."
    ],
    "note": "Torii-porten ser kun ud til at svæve ved højvande. Tidevandstider kan tjekkes lokalt.",
    "approved": true
  },
  {
    "slug": "nara",
    "country": "Japan",
    "name": "Nara",
    "aliases": [
      "Nara",
      "Nara, Japan"
    ],
    "intro": "Nara var Japans hovedstad fra 710 til 784 og er i dag en rolig by fuld af templer og parker. Byen er mest kendt for de fritgående hjorte, der bevæger sig frit mellem templerne.",
    "experiences": [
      "Tōdai-ji med en af verdens største træbygninger og en kæmpe Buddha i bronze.",
      "Nara-parken og de fritgående hjorte.",
      "Helligdommen Kasuga Taisha med hundredvis af stenlanterner.",
      "Det gamle købmandskvarter Naramachi med traditionelle byhuse og små butikker."
    ],
    "note": "Nara ligger under en time med tog fra både Kyoto og Osaka og er oplagt som dagstur.",
    "approved": true
  },
  {
    "slug": "okinawa",
    "country": "Japan",
    "name": "Okinawa hovedøen",
    "aliases": [
      "Okinawa",
      "Naha",
      "Okinawa, Japan",
      "Chatan"
    ],
    "intro": "Okinawa-øerne er Japans sydligste præfektur med varmt klima, hav og en kultur, der adskiller sig fra resten af landet. Hovedøen er den største og mest varierede af øerne: byliv og historie i Naha, og længere mod nord de fineste strande. Ishigaki længere mod syd er mere stille og ren ø-idyl.",
    "experiences": [
      "Shurijo Slotspark i Naha, hvor I kan lære om Ryūkyū-kongeriget og Okinawas historie.",
      "Byen Chatan med American Village ved vandet, særligt hyggelig ved solnedgang.",
      "De fineste strande på den nordlige del af øen. I Naha selv er der ikke de store strande.",
      "En dagstur eller et par overnatninger på Kerama-øerne, fx Tokashiki, Zamami eller Aka, med det klare Kerama-blå vand. Med hurtigbåd fra Naha tager turen omkring 40 til 50 minutter.",
      "Med børn: Churaumi-akvariet i Motobu."
    ],
    "approved": true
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
    "intro": "Hakone er et bjergrigt onsen-område nær Mt. Fuji og et klassisk sted at bo på en traditionel ryokan, et japansk gæstehus med tatamimåtter, futonsenge og ofte eget onsen-bad. Her er vulkansk aktivitet, skove, søer og, på klare dage, udsigt til Fuji.",
    "experiences": [
      "Sejltur på Ashi-søen og den røde torii-port ved Hakone-helligdommen.",
      "Svævebane over det vulkanske område Owakudani.",
      "Hakone Open-Air Museum med skulpturer i landskabet.",
      "En aften på en ryokan med onsen og japansk middag."
    ],
    "approved": true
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
    "intro": "Shirakawa-go er en landsby i bjergene, kendt for sine gassho-zukuri-huse med stejle stråtage, bygget til at klare den tunge sne. Landsbyen har siden 1995 været på UNESCOs verdensarvsliste og føles som at træde ind i et andet Japan.",
    "experiences": [
      "En gåtur mellem de gamle stråtækte huse i Ogimachi, hvor rismarker og bjerge omgiver landsbyen.",
      "Udsigten fra udsigtspunktet over landsbyen, særligt smuk når tagene er dækket af sne.",
      "Et af de gamle bondehuse, der er åbne som museum, hvor I kan se, hvordan familierne levede under de store tage.",
      "En nat i et traditionelt bondehus, når dagsturisterne er taget hjem og landsbyen bliver stille."
    ],
    "note": "Shirakawa-go ligger cirka 1 time og 20 minutter med bus fra Kanazawa og 50 minutter fra Takayama.",
    "approved": true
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
      "Vandreturen mellem Magome og Tsumago, cirka 8 km og omkring 3 timer.",
      "En nat på en traditionel kro i en af poststationerne.",
      "Tsumago om aftenen, når lanterne lyser gaderne op."
    ],
    "approved": true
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
      "Himeji-borgen og dens borgområde.",
      "Haven Kōko-en ved siden af borgen.",
      "Svævebanen op på Shōsha-bjerget og en gåtur til Engyō-ji-templet i skoven, hvis I har en overnatning og tid til mere end borgen."
    ],
    "note": "Passer godt som stop på togrejsen mellem Kyoto eller Osaka og Hiroshima.",
    "approved": true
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
      "Tōshō-gū og de omkringliggende templer.",
      "Natur, vandfald og søer i nationalparken.",
      "Onsen i bjergene."
    ],
    "approved": true
  },
  {
    "slug": "kamakura",
    "country": "Japan",
    "name": "Kamakura",
    "aliases": [
      "Kamakura"
    ],
    "intro": "Kamakura er en tidligere hovedstad ved kysten syd for Tokyo, med templer, skovklædte stier og en afslappet strandbystemning.",
    "experiences": [
      "Den store Buddha i bronze ved Kōtoku-in.",
      "Hase-dera-templet med have og udsigt mod kysten.",
      "En gåtur ved Yuigahama-stranden.",
      "Shoppinggaden Komachi-dori."
    ],
    "note": "Oplagt dagstur fra Tokyo.",
    "approved": true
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
      "En nat i et tempel med vegetarisk munkekøkken, shojin ryori.",
      "Munkenes morgenbøn.",
      "Okunoin, en stemningsfuld skovkirkegård med tusindvis af gravsten og lanterner."
    ],
    "note": "Overnatning i tempel er enkel. Det er oplevelsen, ikke luksus, der er pointen.",
    "approved": true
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
      "Chichu Art Museum, bygget ind i bakken.",
      "Naoshima New Museum of Art, tegnet af den japanske arkitekt Tadao Ando.",
      "Kunstprojekterne i landsbyen Honmura.",
      "Udendørs kunst langs kysten."
    ],
    "note": "Tjek museernes åbningsdage før besøget, og reservér tid til Chichu Art Museum på forhånd. Mange museer holder lukket om mandagen.",
    "approved": true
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
      "Sapporos ramen og friske skaldyr.",
      "En dagstur til kanalbyen Otaru.",
      "Om vinteren: sne, ski og Sapporo Snow Festival i februar."
    ],
    "approved": true
  },
];
