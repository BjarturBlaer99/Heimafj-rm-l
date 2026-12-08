# Vinnsluskrá Mín fjármál — drög

**Staða: drög, ekki samþykkt.** Skrifuð 8. desember 2026 út frá kóðanum á `main` og opinberu persónuverndarsíðunni. Allt sem er merkt **[ÓSTAÐFEST]** þarf ábyrgðaraðili að fletta upp og fylla út; það má ekki giska á það. Skjalið er ekki lögfræðiráðgjöf og staðfestir ekki samræmi við lög nr. 90/2018.

Skráin fylgir 30. gr. persónuverndarreglugerðarinnar: ábyrgðaraðili, tilgangur, flokkar skráðra og upplýsinga, viðtakendur, flutningur úr EES, varðveisla og öryggisráðstafanir.

## 1. Ábyrgðaraðili

| Atriði | Gildi |
| --- | --- |
| Ábyrgðaraðili | Bjartur Blær Gunnlaugsson (einstaklingur) |
| Tengiliður | bjarturbbg@gmail.com |
| Persónuverndarfulltrúi | Enginn tilnefndur. Ákvörðun og rökstuðningur: **[ÓSTAÐFEST]**, sjá áhættumat |
| Þjónusta | Vefurinn Mín fjármál, `https://minfjarmal.vercel.app` |
| iPhone-forrit | Til í kóða (`mobile/`) og notar sama gagnagrunn. Ekki gefið út í App Store eða TestFlight. Bæta þarf við skrána áður en því er dreift |
| Skrá síðast yfirfarin | **[ÓSTAÐFEST]** — dagsetning samþykktar |

## 2. Skráðir einstaklingar

- Notendur með aðgang.
- Fólk sem sendir erindi í tölvupósti án þess að eiga aðgang.
- Þriðju aðilar sem geta komið fram í færslulýsingum (til dæmis viðtakandi millifærslu). Þjónustan biður ekki um slíkt en getur ekki útilokað það.
- Aldursmörk: **[ÓSTAÐFEST]**. Skráningarformið spyr ekki um aldur og stefnan nefnir hann ekki.

## 3. Vinnsluaðgerðir

### 3.1 Aðgangur og auðkenning

| Atriði | Lýsing |
| --- | --- |
| Tilgangur | Stofna aðgang, skrá notanda inn, staðfesta netfang, endurstilla lykilorð |
| Upplýsingar | Netfang, nafn eða gælunafn, lykilorð (geymt sem tætigildi hjá Supabase Auth, aldrei í forritinu), tímastimplar innskráningar, lotukökur, útgáfa persónuverndarstefnu við skráningu (`privacy_notice_version`) |
| Grundvöllur | Samningur um notkun þjónustunnar (6. gr. 1. mgr. b) |
| Kerfi | Supabase Auth; lotukökur í vafra; Vercel keyrir vefþjóninn |
| Viðtakendur | Supabase, Vercel, tölvupóstþjónusta sem sendir staðfestingar- og endurstillingarpóst: **[ÓSTAÐFEST]** hvaða SMTP-þjónusta er notuð |
| Varðveisla | Meðan aðgangur er til. Óvirkum aðgöngum er ekki eytt sjálfkrafa |

### 3.2 Fjármálagögn notanda

| Atriði | Lýsing |
| --- | --- |
| Tilgangur | Vista skráningar og reikna yfirlit, áætlanir, reikninga og sparnað |
| Upplýsingar | Upphæðir, dagsetningar, lýsingar, flokkar, áætlanir, reikningar og greiðslur þeirra, sparnaðarstaða og framlög, markmið, sparnaðarstillingar (`savings_preferences`) |
| Töflur | `profiles`, `categories`, `transactions`, `budgets`, `bills`, `bill_payments`, `savings_buckets`, `savings_bucket_entries`, `savings_goals`, `savings_contributions` |
| Sérstakir flokkar | Ekki beðið um þá, en frjáls texti í lýsingum getur gefið til kynna heilsu, trú eða stéttarfélagsaðild. Sjá áhættumat |
| Grundvöllur | Samningur. Ef lýsingar teljast sérstakir flokkar þarf að auki heimild samkvæmt 9. gr.: **[ÓSTAÐFEST]** niðurstaða |
| Kerfi | Supabase Postgres með RLS; gögn fara um vefþjón Vercel við lestur og skrif |
| Varðveisla | Þar til notandi eyðir færslu eða aðgangi er eytt. Afrit: **[ÓSTAÐFEST]** |

### 3.3 Innflutningur úr skrá

| Atriði | Lýsing |
| --- | --- |
| Tilgangur | Flytja útgjöld úr banka- eða töflureiknisskrá |
| Upplýsingar | Upphæðir, dagsetningar og lýsingar úr skránni, allt að 1.000 samþykktar línur |
| Framkvæmd | Skráin er lesin í vafranum. Lesnar færslur eru sendar á vefþjóninn til tvítekningarathugunar, líka áður en notandi staðfestir. Aðeins valdar færslur eru vistaðar. Upprunalega skráin er ekki geymd |
| Á tæki notanda | Dálkastillingar og flokkunarreglur í `localStorage`, bundnar við aðgang, geta innihaldið texta úr lýsingum. Notandi getur hreinsað þær |
| Grundvöllur | Samningur |
| Varðveisla | Óvistaðar færslur eru ekki geymdar í gagnagrunni. Hvort þær sjást í annálum Vercel: **[ÓSTAÐFEST]** |

### 3.4 Gagnaútflutningur

| Atriði | Lýsing |
| --- | --- |
| Tilgangur | Aðgangs- og flutningsréttur notanda |
| Upplýsingar | JSON með öllum töflum notandans og takmörkuðum aðgangsupplýsingum; CSV með færslum |
| Framkvæmd | `GET /api/data/export`, bundið við staðfestan notanda, ekki sett í skyndiminni, mistekst í heild ef lestur bregst |
| Grundvöllur | Lagaskylda (15. og 20. gr.) |
| Varðveisla | Skráin er ekki geymd á þjóninum |

### 3.5 Eyðingarbeiðnir og önnur réttindi

| Atriði | Lýsing |
| --- | --- |
| Tilgangur | Afgreiða beiðnir um eyðingu, aðgang, leiðréttingu, takmörkun og andmæli |
| Upplýsingar | `account_deletion_request` í lýsigögnum aðgangs (staða og tími); erindi í tölvupósti; beiðnaskrá ábyrgðaraðila |
| Framkvæmd | Handvirk. Engin sjálfvirk tilkynning eða eyðing. Eyðing Auth-notanda eyðir tengdum gögnum með erlendum lyklum |
| Grundvöllur | Lagaskylda |
| Hver afgreiðir og hve oft | **[ÓSTAÐFEST]** — nafn, tíðni yfirferðar og hvar beiðnaskrá er geymd |
| Varðveisla beiðnaskrár | **[ÓSTAÐFEST]** |

### 3.6 Aðstoð í tölvupósti

| Atriði | Lýsing |
| --- | --- |
| Tilgangur | Svara fyrirspurnum |
| Upplýsingar | Netfang sendanda og efni erindis |
| Grundvöllur | Samningur eða lögmætir hagsmunir af því að svara erindum |
| Kerfi | Gmail-pósthólf ábyrgðaraðila. Tegund þjónustu, skilmálar og vistunarstaður: **[ÓSTAÐFEST]** |
| Varðveisla | **[ÓSTAÐFEST]** |

### 3.7 Rekstur og öryggi

| Atriði | Lýsing |
| --- | --- |
| Tilgangur | Halda þjónustunni gangandi, greina villur, verjast misnotkun |
| Upplýsingar | IP-tala, tími, vafraupplýsingar, slóðir og villur í annálum þjónustuveitenda |
| Grundvöllur | Lögmætir hagsmunir (6. gr. 1. mgr. f). Hagsmunamat: sjá áhættumat |
| Kerfi | Annálar Vercel og Supabase. Forritið sjálft skráir aðeins villur frá opinberum markaðsgagnaveitum, án notendagagna |
| Varðveisla | **[ÓSTAÐFEST]** eftir tegund annála og áskrift |

### 3.8 Valfrjáls gröf frá TradingView

| Atriði | Lýsing |
| --- | --- |
| Tilgangur | Sýna markaðsgröf þegar notandi velur það |
| Upplýsingar | IP-tala og tengiupplýsingar vafra fara til TradingView. Engin fjármálagögn notanda |
| Grundvöllur | Samþykki, afturkallanlegt. Valið geymt í vafra í allt að 180 daga |
| Viðtakandi | TradingView, sjálfstæður ábyrgðaraðili að því sem hann fær. Staðsetning og flutningur: **[ÓSTAÐFEST]** |

### 3.9 Stillingar á tæki notanda

Útlit (ljóst/dökkt), staða uppsetningarlista, innflutningsstillingar og TradingView-val eru geymd í `localStorage` í vafranum. Þau berast ekki til þjónsins og fylgja ekki útflutningi.

### 3.10 Opinber markaðsgögn — ekki vinnsla persónuupplýsinga

Vefþjónninn sækir opinberar tölur frá Hagstofu Íslands, Seðlabanka Íslands og lce.is. Engin notendagögn eru send með þeim fyrirspurnum. Skráð hér til að ljóst sé að þetta var skoðað.

## 4. Vinnsluaðilar og viðtakendur

| Aðili | Hlutverk | Áskrift | Vinnslusamningur | Vistunarstaður | Flutningur úr EES og verndarráðstöfun |
| --- | --- | --- | --- | --- | --- |
| Supabase | Gagnagrunnur og auðkenning (verkefni `gtgqxgddlqcvspegvxzt`) | **[ÓSTAÐFEST]** — Free í september 2026 | **[ÓSTAÐFEST]** | **[ÓSTAÐFEST]** | **[ÓSTAÐFEST]** |
| Vercel | Hýsing og keyrsla vefs (verkefni `supabase-personal-finance`) | **[ÓSTAÐFEST]** | **[ÓSTAÐFEST]** — í september gilti samningurinn aðeins fyrir Pro/Enterprise | **[ÓSTAÐFEST]** — svar barst frá `dub1` (Dublin) 8. desember, en það segir ekki hvar föll keyra eða annálar liggja | **[ÓSTAÐFEST]** |
| Sendandi kerfispósts (SMTP) | Staðfestingar- og endurstillingarpóstur | **[ÓSTAÐFEST]** | **[ÓSTAÐFEST]** | **[ÓSTAÐFEST]** | **[ÓSTAÐFEST]** |
| Google (Gmail) | Pósthólf fyrir erindi | **[ÓSTAÐFEST]** | **[ÓSTAÐFEST]** | **[ÓSTAÐFEST]** | **[ÓSTAÐFEST]** |
| GitHub | Hýsir frumkóða. Engin notendagögn eiga að vera í geymslunni | — | Á ekki við | — | — |
| TradingView | Sjálfstæður viðtakandi eftir samþykki | — | Á ekki við | **[ÓSTAÐFEST]** | **[ÓSTAÐFEST]** |

Undirvinnsluaðilar Supabase og Vercel: **[ÓSTAÐFEST]** — vísa í gildandi lista hvors um sig og skrá dagsetningu yfirferðar.

## 5. Varðveisla — samantekt

| Gögn | Tími | Staða |
| --- | --- | --- |
| Aðgangur og fjármálagögn | Meðan aðgangur er til eða þar til notandi eyðir | Í samræmi við kóða |
| Óvirkir aðgangar | Ekki eytt sjálfkrafa | Ákveða hvort setja eigi reglu: **[ÓSTAÐFEST]** |
| Öryggisafrit gagnagrunns | **[ÓSTAÐFEST]** | Fer í `PRIVACY_BACKUP_RETENTION` |
| Rekstrar- og öryggisannálar | **[ÓSTAÐFEST]** | Fer í `PRIVACY_LOG_RETENTION` |
| Erindi og beiðnaskrá | **[ÓSTAÐFEST]** | Fer í `PRIVACY_SUPPORT_RETENTION` |

## 6. Öryggisráðstafanir

**Í kóða og staðfest þar:**

- RLS á öllum tíu töflum og samsettir erlendir lyklar sem para eiganda og tengda færslu.
- Þjónninn staðfestir undirritaðar lotuupplýsingar í hverri einkabeiðni; óheimilar API-beiðnir fá 401.
- Auðkenning hjá Supabase; forritið geymir engin lykilorð í læsilegu formi. Lykilorðakröfur í `lib/password-policy.ts`.
- HTTPS með HSTS, CSP án `unsafe-eval` í framleiðslu (en með `unsafe-inline`), `X-Frame-Options: DENY`, takmörkuð `Permissions-Policy`.
- Staðfestingartenglar: engin opin áframsending, `no-store` og `no-referrer` á `/auth/callback`.
- Engir mælinga- eða auglýsingakóðar. Ytra efni aðeins eftir val notanda.
- Aðskilin þróunar- og framleiðsluverkefni í Supabase.
- Útflutningur ver gegn formúluinnspýtingu í CSV og mistekst frekar en að skila hluta gagna.

**Rekstrarlegar, þarf að staðfesta:**

- Tvíþátta auðkenning á Supabase, Vercel, GitHub og pósthólfi: **[ÓSTAÐFEST]**
- Hverjir hafa stjórnandaaðgang að framleiðslugagnagrunni: **[ÓSTAÐFEST]**. Stjórnandi getur lesið öll gögn; RLS ver aðeins gegn öðrum notendum.
- Afrit og prófuð endurheimt: **[ÓSTAÐFEST]**
- Verklag við öryggisatvik og 72 klukkustunda tilkynning til Persónuverndar: lýst í `privacy-launch-readiness.md`, ekki æft.
- Tveggja notenda aðgangspróf á raunverulegu prófunarumhverfi: ógert.

## 7. Það sem vantar áður en skráin telst fullgerð

1. Fylla út alla **[ÓSTAÐFEST]** reiti með gögnum úr stjórnborðum og samningum, og geyma sönnun (skjámynd eða samningsútgáfu) utan geymslunnar.
2. Ákveða aldursmörk og varðveislureglur.
3. Ljúka [áhættumatinu](ahaettumat-drog.md) og færa niðurstöðu um MÁP og persónuverndarfulltrúa hingað.
4. Dagsetja og samþykkja skrána, og yfirfara hana þegar vinnsla breytist (til dæmis við útgáfu iPhone-forritsins).
