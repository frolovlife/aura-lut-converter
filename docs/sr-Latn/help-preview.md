# Vizuelna provera i izbor LUT-ova

Ugrađeni modul **Vizuelni monitor** omogućava da procenite rad bilo kog dodatog LUT-a u realnom vremenu još pre konverzije — kako na profesionalnim kontrolnim tabelama, tako i na vašim sopstvenim fotografijama.

## Kontrolne tabele i sopstvene fotografije

* **9 ugrađenih kontrolnih tabela.** Birajte u galeriji desnog panela specijalizovane tabele za brzu dijagnostiku ekspozicije, kontrasta, balansa bele, tonova kože, glatkoće gradijenata i opsega boja. Pređite kursorom preko ikone <span data-icon="tipInfo"></span> pored sličice da biste videli savet na šta tačno treba obratiti pažnju.
* **Dodavanje sopstvenih fotografija.** Kliknite na dugme **«+ Foto»** u pododeljku **«Moje fotografije»** desnog panela ili prevucite do **15 slika** direktno u galeriju. Vaše fotografije se ne šalju na internet i obrađuju se na **GPU-u (WebGL2)** u realnom vremenu. Po želji ih možete sačuvati između sesija u [podešavanjima](help-settings.md). Snimci rezolucije iznad **4K (3840 px)** pri učitavanju se smanjuju na ovu granicu.
* **Izbor opsega boja pregleda.** U podešavanjima možete prebacivati između **sRGB** i **Display P3** (ako vaš monitor i pregledač podržavaju prošireni opseg boja). Više o radu sa oba opsega možete pročitati na stranici o [podešavanjima programa](help-settings.md).

## Režimi poređenja

* **Uključivanje prikaza i izbor režima.** Podrazumevano je vizuelni monitor isključen — uključite ga prekidačem dole levo u oblasti prikaza i izaberite jedan od tri režima: **«Zavesa»** (podeljeni prikaz sa pokretnom zavesom), **«LUT»** (LUT preko cele oblasti prikaza) ili **«Original»** (izvorna slika preko cele oblasti prikaza).
* **Intenzitet LUT-a (0–100%).** Klizač ispod prozora prikaza glatko podešava jačinu delovanja LUT-a. Dvostruki klik na natpis ili procentualnu vrednost vraća jačinu na 100%.
* **Brzi snimak poređenja.** Kliknite na dugme **«Sačuvaj snimak»** ispod prozora prikaza da biste sačuvali trenutni kadar poređenja u **JPG** ili **PNG**.
* **Prečice na tastaturi.** Za brzo listanje LUT-ova, prebacivanje tabela i fotografija, promenu režima prikaza i čuvanje snimaka predviđene su kombinacije tastera. Kompletan podsetnik možete pogledati u stavci **Prečice na tastaturi** glavnog menija.

> [!TIP]
> **Ušteda resursa na slabijim računarima:** ako radite na sporijem računaru ili jednostavno listate i sortirate veliki red datoteka bez potrebe da gledate svaku od njih, isključite prikaz i uključujte ga samo kada želite da pogledate rad konkretnog LUT-a na listi. Time se uklanja opterećenje izazvano čestim ponovnim iscrtavanjem 4K fotografija i učitavanjem teških tabela sa diska (**Hald CLUT Level 12/16**, **.CUBE 256³**), pri čijem otvaranju se prozor pregleda na 1–2 sekunde zatamnjuje sa centralnim indikatorom čekanja.