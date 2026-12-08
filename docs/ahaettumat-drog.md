# Áhættumat persónuverndar fyrir Mín fjármál — drög

**Staða: drög, ekki samþykkt.** Skrifað 8. desember 2026 út frá kóðanum á `main`. Matið á líkum og alvarleika er tillaga til umræðu; ábyrgðaraðili þarf að yfirfara það, leiðrétta og samþykkja. Atriði merkt **[ÓSTAÐFEST]** byggjast á staðreyndum sem ekki hafa verið sóttar úr stjórnborðum eða samningum. Skjalið er ekki lögfræðiráðgjöf.

Fylgiskjal: [drög að vinnsluskrá](vinnsluskra-drog.md).

## 1. Umfang

Matið nær til vefsins Mín fjármál eins og hann er í framleiðslu: aðgangs, fjármálaskráninga, innflutnings, útflutnings, eyðingarbeiðna, tölvupóstsamskipta og valfrjálsra TradingView-grafa. iPhone-forritið er utan matsins þar til því er dreift; þá þarf að bæta við geymslu lotu á tæki og útflutningi skráa á síma.

Fjöldi notenda: **[ÓSTAÐFEST]** — fletta upp í Supabase Auth. Umfangið skiptir máli fyrir niðurstöðuna í 4. kafla.

## 2. Kvarði

- **Líkur:** litlar / miðlungs / miklar.
- **Alvarleiki** fyrir einstaklinginn: lítill (óþægindi) / miðlungs (verulegt óhagræði, upplýsingar um fjárhag berast öðrum) / mikill (fjárhagslegt tjón, mismunun, viðkvæmar upplýsingar opinberast).
- **Áhætta** er metin eftir að núverandi ráðstafanir eru teknar með.

## 3. Áhættuþættir

| # | Áhætta | Núverandi ráðstafanir | Líkur | Alvarleiki | Eftirstæð áhætta | Tillaga |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Notandi sér gögn annars notanda | RLS á öllum töflum, samsettir eigandalyklar, staðfesting notanda í hverri beiðni, einkagögn ekki í sameiginlegu skyndiminni, staðbundin PostgreSQL-próf | Litlar | Mikill | Miðlungs | Ljúka tveggja notenda prófi á raunverulegu Supabase-prófunarumhverfi og staðfesta að framleiðsluskemað sé það sama og í geymslunni |
| 2 | Stjórnandaaðgangur misnotaður eða honum stolið (Supabase, Vercel, GitHub, pósthólf) | Engir leynilyklar í geymslunni; þjónustulykill ekki notaður í vafra | Miðlungs **[ÓSTAÐFEST]** | Mikill | Há þar til staðfest | Kveikja á tvíþátta auðkenningu alls staðar, skrá hverjir hafa aðgang, nota sterk einkvæm lykilorð |
| 3 | Gögn glatast: engin afrit eða óprófuð endurheimt | Í september sýndi stjórnborðið Free-áskrift og engin afrit | Miðlungs **[ÓSTAÐFEST]** | Miðlungs | Há þar til staðfest | Staðfesta áskrift og afritun, prófa endurheimt, skrá niðurstöðu. Free-verkefni geta líka verið sett í bið við litla notkun: **[ÓSTAÐFEST]** hvort það á við |
| 4 | Viðkvæmar upplýsingar í færslulýsingum (heilsa, trú, stéttarfélag) eru unnar án viðeigandi heimildar eða í andstöðu við skilmála hýsingaraðila | Stefnan og innflutningurinn vara við; notandi getur breytt lýsingum fyrir innflutning | Miklar (bankalýsingar innihalda oft nöfn viðtakenda) | Miðlungs til mikill | Há | Taka skriflega afstöðu: er þetta vinnsla sérstakra flokka, og leyfa skilmálar Vercel og Supabase hana? Íhuga að stytta eða sleppa lýsingum í tvítekningarathugun á þjóninum, til dæmis með því að senda tætigildi í stað texta |
| 5 | Enginn gildur vinnslusamningur við Vercel, Supabase eða póstþjónustu | Enginn staðfestur | Miklar **[ÓSTAÐFEST]** | Miðlungs (fyrst og fremst lagaleg áhætta ábyrgðaraðila) | Há | Ganga frá samningum og geyma útgáfu og dagsetningu |
| 6 | Flutningur úr EES án gildra verndarráðstafana | Engar staðfestar | **[ÓSTAÐFEST]** | Miðlungs | Óþekkt | Staðfesta svæði og hvaða ráðstöfun hvor aðili byggir á; birta í `PRIVACY_TRANSFER_SAFEGUARDS` |
| 7 | Eyðingarbeiðni fer fram hjá ábyrgðaraðila og frestur rennur út | Beiðni er vistuð og notandi sér stöðuna; engin tilkynning er send | Miklar án fastrar yfirferðar | Miðlungs | Há | Föst yfirferð (til dæmis vikuleg) á Auth-notendum og pósthólfi, beiðnaskrá, ein prófuð eyðing á tilbúnum aðgangi. Til lengri tíma: sjálfvirk tilkynning til ábyrgðaraðila |
| 8 | Röngum aðgangi eytt, eða eytt eftir að beiðni var afturkölluð | Verklag í `account-data-operations.md` segir að athuga beiðni aftur rétt fyrir eyðingu | Litlar | Mikill (óafturkræft án afrita) | Miðlungs | Fylgja verklaginu, bjóða útflutning fyrst, hafa afrit |
| 9 | Eyddum gögnum skilað aftur við endurheimt úr afriti | Verklag nefnt í `privacy-launch-readiness.md` | Litlar | Miðlungs | Lág til miðlungs | Halda lágmarksskrá yfir afgreiddar eyðingar og endurtaka þær eftir endurheimt |
| 10 | Erindi með fjárhagsupplýsingum liggja í persónulegu pósthólfi | Stefnan biður fólk að senda ekki bankaskrár eða lykilorð | Miðlungs | Miðlungs | Miðlungs | Sérstakt netfang eða merking, tvíþátta auðkenning, varðveisluregla og regluleg hreinsun |
| 11 | Persónuupplýsingar í annálum þjónustuveitenda umfram það sem lýst er | Forritið skráir sjálft aðeins villur markaðsgagnaveitna; staðfestingartenglar eru ekki skráðir | Litlar | Lítill til miðlungs | Lág | Staðfesta varðveislutíma annála og hvort beiðnabolir (innflutningsfærslur) sjáist í þeim |
| 12 | Aðgangi notanda stolið með giskuðu eða endurnýttu lykilorði | Lykilorðakröfur; auðkenning og hraðatakmarkanir hjá Supabase **[ÓSTAÐFEST]** stillingar; engin tvíþátta auðkenning fyrir notendur | Miðlungs | Miðlungs | Miðlungs | Staðfesta hraðatakmarkanir og vernd gegn lekum lykilorðum í Supabase Auth; íhuga tvíþátta auðkenningu síðar |
| 13 | Skriftuinnspýting (XSS) les gögn notanda | React-úttak er sjálfgefið öruggt, CSP takmarkar uppruna, engin þriðja aðila forskrift | Litlar | Mikill | Lág til miðlungs | CSP leyfir enn `unsafe-inline`; nonce-byggð stefna væri sterkari en er ekki forsenda útgáfu |
| 14 | TradingView fær IP-tölu án samþykkis | Efnið er ekki búið til fyrr en notandi velur; afturköllun fjarlægir það; valið rennur út eftir 180 daga | Litlar | Lítill | Lág | Staðfesta í venjulegum Safari og Chrome að ekkert hlaðist fyrir samþykki |
| 15 | Sameiginlegt tæki: innflutningsreglur með lýsingatexta sitja eftir í vafra | Bundnar við aðgang, hægt að hreinsa | Litlar | Lítill | Lág | Engin frekari aðgerð; nefnt í stefnu |
| 16 | Börn skrá sig án þess að það sé ætlunin | Engin aldursmörk eða aldursyfirlýsing | Litlar | Miðlungs | Miðlungs | Ákveða aldursmörk og setja þau í stefnu og skráningarform |
| 17 | Stefnan lofar tilkynningu um verulegar breytingar en engin leið er til þess | `privacy_notice_version` er vistað við skráningu | Miklar ef stefnan breytist | Lítill | Miðlungs | Ákveða leið (tölvupóstur eða borði við innskráningu) áður en reitirnir fimm eru fylltir, því það er veruleg breyting |

## 4. Þarf mat á áhrifum á persónuvernd (MÁP)?

Þetta er ákvörðun ábyrgðaraðila. Hér eru rökin sem liggja fyrir, í báðar áttir.

**Bendir til þess að MÁP sé ekki skylt:**

- Engin sjálfvirk ákvarðanataka, lánshæfismat eða gerð persónusniða.
- Notandinn skráir gögnin sjálfur fyrir sjálfan sig; þeim er ekki miðlað, þau eru ekki seld og ekki samkeyrð við önnur gögn.
- Engin bankatenging, engar kennitölur, engin kortanúmer.
- Engin kerfisbundin vöktun.

**Bendir til þess að MÁP geti verið skylt eða skynsamlegt:**

- Fjárhagsupplýsingar eru taldar viðkvæms eðlis í leiðbeiningum evrópskra persónuverndaryfirvalda, þótt þær séu ekki sérstakur flokkur í lögunum.
- Lýsingar geta í reynd innihaldið upplýsingar úr sérstökum flokkum (áhætta 4).
- Ef notendum fjölgar verulega breytist matið á umfangi.

**Næstu skref:** bera vinnsluna saman við skrá Persónuverndar yfir vinnsluaðgerðir sem krefjast MÁP og við viðmið evrópsku leiðbeininganna (að jafnaði þarf MÁP ef tvö eða fleiri viðmið eiga við). Skrá niðurstöðuna og rökin hér, líka ef niðurstaðan er að MÁP sé óþarft. Ef vafi er, borgar sig að spyrja Persónuvernd eða lögfræðing.

Niðurstaða: **[ÓSTAÐFEST]** — dagsetning, ákvörðun og rök.

## 5. Persónuverndarfulltrúi

Skylda til að tilnefna fulltrúa á við um stjórnvöld og þá sem hafa að meginstarfsemi umfangsmikla, reglubundna vöktun eða umfangsmikla vinnslu sérstakra flokka. Hvorugt virðist eiga við um lítinn vef rekinn af einstaklingi, en ákvörðunina og rökin þarf að skrá.

Niðurstaða: **[ÓSTAÐFEST]**

## 6. Hagsmunamat vegna rekstrar- og öryggisannála

Vinnsla í 3.7 í vinnsluskrá byggist á lögmætum hagsmunum og þarf því skráð mat:

- **Hagsmunir:** að halda þjónustunni öruggri og gangandi og greina misnotkun.
- **Nauðsyn:** annálar þjónustuveitenda eru hefðbundin og takmörkuð leið; forritið bætir engum notendagögnum í þá sjálft.
- **Vægi réttinda notenda:** IP-tala og tæknigögn í takmarkaðan tíma; notendur mega búast við slíku. Varðveislutíminn ræður miklu um niðurstöðuna og er enn **[ÓSTAÐFEST]**.

Niðurstaða: **[ÓSTAÐFEST]** þar til varðveislutími liggur fyrir.

## 7. Forgangsröðun

Áhættur með háa eftirstæða áhættu, í þeirri röð sem lagt er til að taka þær:

1. **Stjórnandaaðgangur (2):** tvíþátta auðkenning á öllum fjórum þjónustum. Fljótgert.
2. **Afrit (3):** staðfesta áskrift og prófa endurheimt.
3. **Eyðingarbeiðnir (7):** föst yfirferð og beiðnaskrá.
4. **Vinnslusamningar og flutningur (5, 6):** samningar, svæði, verndarráðstafanir.
5. **Viðkvæmar lýsingar (4):** skrifleg afstaða; mögulega kóðabreyting í tvítekningarathugun.

Þar á eftir koma aldursmörk (16), tilkynning um breytingar á stefnu (17), tveggja notenda prófið (1) og pósthólfið (10).

## 8. Samþykkt og endurskoðun

| Atriði | Gildi |
| --- | --- |
| Yfirfarið og samþykkt af | **[ÓSTAÐFEST]** |
| Dagsetning | **[ÓSTAÐFEST]** |
| Eftirstæð áhætta sem er samþykkt | **[ÓSTAÐFEST]** |
| Næsta endurskoðun | Við breytingu á vinnslu (til dæmis útgáfu iPhone-forrits, bankatengingu eða nýjum þjónustuaðila) og að minnsta kosti árlega |
