# Întrebări frecvente (FAQ)

<details>
<summary>Fotografiile și&nbsp;LUT-urile mele sunt încărcate pe&nbsp;vreun server?</summary>

Nu. Toată procesarea, generarea tabelelor, randarea previzualizării și&nbsp;arhivarea ZIP au&nbsp;loc exclusiv în&nbsp;memoria operativă a&nbsp;browserului tău. Fișierele și&nbsp;preseturile tale proprii nu&nbsp;părăsesc niciodată computerul.
</details>

<details>
<summary>Ce&nbsp;nivel Hald CLUT și&nbsp;ce&nbsp;dimensiune a&nbsp;LUT-ului de&nbsp;ieșire să&nbsp;aleg?</summary>

Pentru&nbsp;marea majoritate a&nbsp;sarcinilor de&nbsp;prelucrare foto și&nbsp;video este optim să&nbsp;generezi un&nbsp;etalon **Level&nbsp;8 (512×512&nbsp;px)** și&nbsp;să&nbsp;alegi grila **33×33×33** la&nbsp;conversie. Dacă lucrezi cu&nbsp;tranziții fine ale cerului sau material logaritmic (Log) în&nbsp;proiecte cinematografice, folosește **Level&nbsp;12** sau **Level&nbsp;16** și&nbsp;grila de&nbsp;ieșire **65×65×65**.
</details>

<details>
<summary>De&nbsp;ce să&nbsp;folosesc PNG pe&nbsp;16&nbsp;biți în&nbsp;loc de&nbsp;PNG obișnuit pe&nbsp;8&nbsp;biți sau JPEG pentru&nbsp;Hald CLUT?</summary>

O&nbsp;imagine pe&nbsp;8&nbsp;biți stochează doar 256&nbsp;de&nbsp;niveluri de&nbsp;luminozitate per&nbsp;canal&nbsp;— la&nbsp;crearea unui LUT dens (**Level&nbsp;8** și&nbsp;peste), acest lucru este insuficient, ducând la&nbsp;apariția treptelor vizibile (banding) pe&nbsp;tranzițiile fine ale cerului și&nbsp;pielii. De&nbsp;asemenea, este strict interzis să&nbsp;salvezi Hald CLUT în&nbsp;format **JPEG**, deoarece compresia cu&nbsp;pierderi distorsionează valorile exacte ale pixelilor și&nbsp;distruge cubul de&nbsp;culoare. Folosește exclusiv **format PNG sau TIFF pe&nbsp;16&nbsp;biți fără pierderi**.
</details>

<details>
<summary>De&nbsp;ce a&nbsp;apărut un&nbsp;avertisment de&nbsp;vignetare, zgomot sau claritate la&nbsp;încărcarea unui Hald CLUT?</summary>

Un&nbsp;3D&nbsp;LUT stochează doar transformarea globală a&nbsp;culorilor («ce culoare intră&nbsp;→ ce&nbsp;culoare iese») și&nbsp;nu&nbsp;poate reproduce fizic efecte locale&nbsp;— vignetare, granulație de&nbsp;film, claritate (sharpening), Texture, Clarity sau Dehaze. Dacă aceste glisoare nu&nbsp;au&nbsp;fost dezactivate în&nbsp;Lightroom, Camera Raw sau Capture One înainte de&nbsp;exportul tabelei Hald, ele se&nbsp;vor transforma în&nbsp;pete aleatorii de&nbsp;culoare și&nbsp;artefacte. Convertorul te&nbsp;avertizează asupra acestui lucru înainte de&nbsp;a&nbsp;începe.
</details>

<details>
<summary>De&nbsp;ce verificarea defectelor mai greșește uneori?</summary>

La&nbsp;resalvarea fișierelor **.CUBE** sau **.3DL** existente cu&nbsp;o&nbsp;schimbare bruscă a&nbsp;densității grilei (de&nbsp;exemplu, de&nbsp;la&nbsp;**17³** la&nbsp;**65³**) sau cu&nbsp;curbe artistice extrem de&nbsp;contrastante, interpolarea matematică poate părea algoritmului drept microcontrast sau granulație. Totuși, în&nbsp;marea majoritate a&nbsp;cazurilor funcționează foarte precis, iar algoritmul este perfecționat continuu.
</details>

<details>
<summary>De&nbsp;ce fișierul meu .VLT a&nbsp;primit un&nbsp;nume scurt de&nbsp;8&nbsp;caractere și&nbsp;grilă 17³?</summary>

Dimensiunea compactă a&nbsp;cubului **17³** și&nbsp;numele scurte în&nbsp;standardul **8.3** (până la&nbsp;8&nbsp;caractere latine fără spații) sunt cerințe tehnice ale camerelor mai vechi din seriile **Panasonic VariCam și&nbsp;Lumix**, care sunt încă utilizate pe&nbsp;scară largă la&nbsp;filmări. Pentru&nbsp;ca firmware-ul acestor camere să&nbsp;recunoască fișierul fără probleme de&nbsp;pe&nbsp;cardul de&nbsp;memorie, convertorul adaptează automat numele și&nbsp;densitatea grilei la&nbsp;acest standard.
</details>

<details>
<summary>De&nbsp;ce sunt omise unele fișiere cu&nbsp;starea «Deja .CUBE 33³»?</summary>

Dacă fișierul de&nbsp;intrare are deja exact același format și&nbsp;aceeași dimensiune de&nbsp;grilă selectate la&nbsp;ieșire (de&nbsp;exemplu, convertești **.CUBE 33³** în&nbsp;**.CUBE 33³**), convertorul îl omite pentru&nbsp;a&nbsp;nu&nbsp;rescrie inutil un&nbsp;fișier identic. Dacă dorești să&nbsp;salvezi tabela în&nbsp;alt format sau să&nbsp;schimbi densitatea cubului, alege formatul sau dimensiunea de&nbsp;grilă corespunzătoare.
</details>

<details>
<summary>De&nbsp;ce culorile din previzualizare pot diferi ușor față de&nbsp;editorul meu video sau player?</summary>

Afișarea este influențată de&nbsp;gama de&nbsp;culori a&nbsp;monitorului tău (**sRGB** sau **Display P3**&nbsp;— comutabilă în&nbsp;antetul convertorului) și&nbsp;de&nbsp;spațiul de&nbsp;culoare al&nbsp;materialului sursă (**Rec.709** față de&nbsp;**Log / HLG / PQ**). Convertorul aplică LUT-ul direct în&nbsp;spațiul gamei selectate, fără deplasări gamma ascunse ale sistemului sau ajustări suplimentare de&nbsp;culoare ale editorului.
</details>

<details>
<summary>De&nbsp;ce are nevoie OBS Studio de&nbsp;formatul OBS CLUT, dacă înțelege deja .CUBE?</summary>

Formatul **OBS CLUT** este o&nbsp;textură nativă pentru&nbsp;OBS Studio de&nbsp;**512×512&nbsp;px** (grilă 64³), încărcată direct în&nbsp;memoria video fără parsarea coordonatelor text și&nbsp;recalcularea grilei. În&nbsp;practică, acest lucru oferă trei avantaje:
1. **Pornire și&nbsp;schimbare instantanee a&nbsp;scenelor** fără micro-întreruperi, chiar și&nbsp;atunci când pe&nbsp;surse sunt active mai multe LUT-uri complexe.
2. **Densitate mai mare a&nbsp;tabelei (64³)** comparativ cu&nbsp;fișierele standard **.CUBE** (33³), eliminând treptele pe&nbsp;gradienții fini ai fundalului sau iluminării streamerului.
3. **Încărcare mai mică a&nbsp;GPU-ului în&nbsp;timp real:** textura 2D&nbsp;nativă în&nbsp;format PNG/RGBA este citită de&nbsp;shader-ul OBS direct cu&nbsp;filtrare biliniară hardware, ceea ce se&nbsp;simte mai ales pe&nbsp;computerele mai modeste și&nbsp;laptopurile cu&nbsp;grafică integrată.
</details>

<details>
<summary>Se&nbsp;poate transfera un&nbsp;preset din Lightroom sau Photoshop în&nbsp;formatul pentru&nbsp;OBS Studio?</summary>

Da, și&nbsp;fără dublă conversie: în&nbsp;generator selectează direct etalonul **OBS CLUT (512×512&nbsp;px)**, aplică peste el&nbsp;presetul tău în&nbsp;Lightroom sau Photoshop și&nbsp;exportă-l ca&nbsp;PNG pe&nbsp;16&nbsp;biți&nbsp;— fișierul obținut este gata de&nbsp;utilizare în&nbsp;filtrul «Aplică LUT» din OBS Studio. Mai multe detalii despre transferul corect al&nbsp;preseturilor găsești în&nbsp;articolele despre [Lightroom](help-lightroom.md) și&nbsp;[Photoshop](help-photoshop.md).
</details>

<details>
<summary>De&nbsp;ce 1D&nbsp;LUT-urile mele sunt convertite într-un cub 3D&nbsp;de&nbsp;65³?</summary>

Formatele **.3DL**, **.VLT**, **Hald CLUT** și&nbsp;**OBS CLUT** sunt prin natura lor tridimensionale (3D). Pentru&nbsp;a&nbsp;putea folosi curbele tale 1D&nbsp;în&nbsp;orice programe, camere și&nbsp;playere de&nbsp;streaming fără cea mai mică pierdere a&nbsp;fineții tranzițiilor tonale, convertorul extinde automat tabela 1D&nbsp;într-un cub 3D&nbsp;dens de&nbsp;**65×65×65**.
</details>

<details>
<summary>De&nbsp;ce unele dintre 1D&nbsp;LUT-urile mele nu&nbsp;sunt recunoscute corect?</summary>

Diferite programe și&nbsp;calibratoare pot utiliza aceeași extensie de&nbsp;fișier (de&nbsp;exemplu, **.lut**, **.1dl** sau **.1dlut**) pentru&nbsp;formate structural diferite&nbsp;— de&nbsp;la&nbsp;tabele text Iridas la&nbsp;fișiere binare proprietare, curbe cu&nbsp;anteturi nestandard sau tabele cu&nbsp;shaper încorporat. Din cauza lipsei unui standard unic pentru&nbsp;aceste extensii, un&nbsp;parser universal nu&nbsp;poate identifica întotdeauna fără echivoc un&nbsp;dialect rar. În&nbsp;astfel de&nbsp;cazuri se&nbsp;recomandă exportul prealabil al&nbsp;tabelei din programul sursă în&nbsp;formatul standard **.CUBE**.
</details>
