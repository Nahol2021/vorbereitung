/* Geschichte 9 · Test Erster Weltkrieg (Mo., 21.12.2026, ca. 15 Minuten).
   Quellen: Hinweisblatt „14_Hinweise zum Test“, Zeitstrahl „12b“, Notizen 10a (Großmächte), 10b (Blankoscheck-Telegramm),
   10c (Historiker + Kriterien-Tafel), Arbeitsblatt „Kriegsschuldfrage“ (Münkler, Clark, Mombauer).
   Alles in eigenen Worten – keine Arbeitsblatt-Texte, keine Mitschüler-Namen. Kleine Ergänzungen sind als „gut zu wissen“ markiert. */
AV.inhalte["geschichte9-dez"] = {
  tipp: "Der Test dauert **ca. 15 Minuten** und hat zwei Teile: **1. Zeitstrahl** (zu ausgewählten Ereignissen: wann? was? welche Folgen?) und **2. Kriegsschuldfrage** (Sarajevo, Blankoscheck, Historiker, eigenes Urteil mit Pro und Kontra).",
  lernplan: [
    "**Zeitstrahl** 1914–1918: die sieben Abschnitte und ihre Daten",
    "**Ereignis erklären** in drei Schritten: Einordnung → Was passiert? → Folgen für den Kriegsverlauf",
    "**Fachbegriffe** sicher erklären",
    "**Julikrise**: Anlass, Ursachen, Ziele der Großmächte, Blankoscheck",
    "**Kriegsschuldfrage**: Münkler, Clark, Mombauer – wer sagt was und warum?",
    "**Urteilen**: Stellung beziehen, Pro und Kontra abwägen",
    "**Probetest** unter Zeit (15 Minuten)"
  ],
  abschnitte: [
    /* ============ 1 Zeitstrahl ============ */
    {
      id: "zeitstrahl", titel: "Zeitstrahl", kurz: "1914–1918 im Überblick", symbol: "1",
      bloecke: [
        { typ: "regel", titel: "Der Krieg in sieben Abschnitten", html: "Merk dir zuerst die **Überschriften**, dann die Daten:<br>**Juni–Aug. 1914** Weg in den Krieg · **1** 1914 Krieg an zwei Fronten · **2** 1914/15 Ausweitung zum Weltkrieg · **3** 1915 Moderne Kriegsführung · **4** 1916 Materialschlachten · **5** 1917 Revolution in Russland · **6** 1917 Kriegseintritt der USA · **7** 1918 Ende des Krieges.<br>Zwei <b>Wendepunkte</b>: 1917 (USA kommen dazu, Russland fällt weg) und 1918 (Matrosen weigern sich, Kaiser dankt ab)." },
        { typ: "tafel", titel: "Die wichtigsten Daten", kopf: ["Wann", "Was → Folge"], zeilen: [
          ["28.6.1914", "Attentat von Sarajevo → <i>Anlass für den Krieg</i>"],
          ["5./6.7.1914", "deutscher Blankoscheck an Österreich-Ungarn → <i>Österreich-Ungarn kann hart gegen Serbien vorgehen</i>"],
          ["28.7.1914", "Österreich-Ungarn erklärt Serbien den Krieg → <i>Bündnisse greifen</i>"],
          ["1.–4.8.1914", "Kriegserklärungen an Russland und Frankreich, Einmarsch in Belgien → <i>Großbritannien tritt ein</i>"],
          ["08/1914", "Schlieffen-Plan: über Belgien schnell nach Frankreich → <i>scheitert → Zweifrontenkrieg, Stellungskrieg</i>"],
          ["11/1914", "Osmanisches Reich tritt auf deutscher Seite ein → <i>Kämpfe auch im Nahen Osten → Weltkrieg</i>"],
          ["1915", "neue Waffen (Maschinengewehre, Flammenwerfer, Giftgas) → <i>kein Durchbruch, Gegner ziehen nach</i>"],
          ["02/1916", "Schlacht bei Verdun beginnt → <i>kaum Landgewinne, sehr viele Tote</i>"],
          ["07/1916", "Gegenoffensive von Frankreich und Großbritannien → <i>Front bricht nicht</i>"],
          ["09/1916", "erste Panzer → <i>neue Materialschlacht-Waffe</i>"],
          ["01/1917", "Deutschland kündigt uneingeschränkten U-Boot-Krieg an → <i>Gefahr für Handel der USA</i>"],
          ["02/1917", "Februarrevolution in Russland → <i>Massenproteste in St. Petersburg</i>"],
          ["03/1917", "Zar tritt zurück → <i>Streit um die Macht</i>"],
          ["04/1917", "Kriegseintritt der USA → <i>Kräfte verschieben sich zu den Alliierten (Wendepunkt)</i>"],
          ["10/1917", "Bolschewiki unter Lenin übernehmen die Macht → <i>Russland verlässt den Krieg durch einen Vertrag → Ostfront frei</i>"],
          ["03/1918", "Deutschland will im Westen einen Siegfrieden erzwingen → <i>scheitert, auch wegen der USA</i>"],
          ["Anfang 11/1918", "Kieler Matrosen verweigern Befehle → <i>Proteste breiten sich aus</i>"],
          ["9.11.1918", "Abdankung des Kaisers → <i>Ende des deutschen Kaiserreichs</i>"],
          ["11.11.1918", "Waffenstillstand → <i>Ende der Kämpfe</i>"]
        ] },
        { typ: "uebung", art: "auswahl", id: "z-jahr", titel: "Welches Jahr?", auftrag: "Ordne jedes Ereignis dem richtigen Jahr zu.", kategorien: ["1914", "1915", "1916", "1917", "1918"], items: [
          { q: "Attentat von Sarajevo", a: 0 },
          { q: "Schlieffen-Plan: Angriff auf Frankreich über Belgien", a: 0 },
          { q: "Das Osmanische Reich tritt auf der Seite Deutschlands in den Krieg ein", a: 0 },
          { q: "Neue Waffen bringen einen Wendepunkt, aber keinen Durchbruch", a: 1 },
          { q: "Schlacht bei Verdun", a: 2 },
          { q: "Erste Panzer werden eingesetzt", a: 2 },
          { q: "Uneingeschränkter U-Boot-Krieg wird angekündigt", a: 3 },
          { q: "Kriegseintritt der USA", a: 3 },
          { q: "Februarrevolution, der Zar tritt zurück", a: 3 },
          { q: "Bolschewiki unter Lenin übernehmen die Regierung", a: 3 },
          { q: "Deutschland versucht im Westen einen Siegfrieden", a: 4 },
          { q: "Kieler Matrosen verweigern Befehle", a: 4 },
          { q: "Abdankung des Kaisers, Waffenstillstand", a: 4 }
        ] },
        { typ: "uebung", art: "luecke", id: "z-luecke", titel: "Daten einsetzen", auftrag: "Jahr oder Wort pro Lücke. **Enter** springt weiter.", items: [
          { s: "Am 28. Juni {{1914}} wurde in {{Sarajevo|sarajewo}} der österreichische Thronfolger erschossen." },
          { s: "Im Februar {{1916}} begann die Schlacht bei {{Verdun}}." },
          { s: "Im April {{1917}} traten die {{USA|amerikaner|vereinigte staaten}} in den Krieg ein." },
          { s: "Im Oktober 1917 übernahmen die {{Bolschewiki|bolschewisten}} unter {{Lenin}} die Macht in Russland." },
          { s: "Am {{9.11.|9. november|9.11.1918|9 11}} 1918 dankte der deutsche Kaiser ab." }
        ] },
        { typ: "uebung", art: "auswahl", id: "z-reihe", titel: "Was kam zuerst?", auftrag: "Denk an die Kette: Ursache vor Folge.", items: [
          { q: "Was kam **zuerst**?", o: ["Ankündigung des uneingeschränkten U-Boot-Kriegs", "Kriegseintritt der USA"], fest: true, a: 0, why: "Erst 01/1917 die Ankündigung, dann 04/1917 der Kriegseintritt. Der U-Boot-Krieg war ein **Grund** dafür." },
          { q: "Was kam **zuerst**?", o: ["Blankoscheck", "Attentat von Sarajevo"], fest: true, a: 1, why: "Erst das Attentat (28.6.), dann sagt Deutschland Österreich-Ungarn volle Unterstützung zu (5./6.7.)." },
          { q: "Was kam **zuerst**?", o: ["Russland scheidet aus dem Krieg aus", "Deutschland versucht im Westen einen Siegfrieden"], fest: true, a: 0, why: "Weil die **Ostfront frei** wurde, konnte Deutschland 1918 alles auf den Westen setzen." },
          { q: "Was kam **zuerst**?", o: ["Abdankung des Kaisers", "Kieler Matrosenproteste"], fest: true, a: 1, why: "Erst Anfang November die Matrosen, dann am 9.11. die Abdankung." },
          { q: "Was kam **zuerst**?", o: ["Stellungskrieg im Westen", "Schlieffen-Plan"], fest: true, a: 1, why: "Der Schlieffen-Plan **scheiterte**, danach erstarrte die Front zum Stellungskrieg." }
        ] }
      ]
    },
    /* ============ 2 Ereignis erklären ============ */
    {
      id: "erklaeren", titel: "Ereignis erklären", kurz: "Wann? Was? Welche Folgen?", symbol: "2",
      bloecke: [
        { typ: "regel", titel: "So will es der Test (drei Schritte)", html: "**1. Grobe zeitliche Einordnung:** Jahr (und Monat), welcher Abschnitt des Krieges.<br>**2. Was ist passiert?** In 1–2 Sätzen, mit Fachbegriff.<br>**3. Welche Folgen hatte es für den weiteren Kriegsverlauf?** Mit „dadurch“, „deshalb“, „das führte dazu, dass …“.<br><i>Beispiel Verdun:</i> Im Februar 1916, in der Zeit der Materialschlachten, griff Deutschland bei Verdun (Frankreich) an. Beide Seiten setzten riesige Mengen Soldaten und Waffen ein, aber es gab kaum Landgewinne. Die Folge: sehr hohe Todeszahlen ohne Ergebnis; Verdun wurde zum Symbol für das „sinnlose Sterben“, und der Stellungskrieg ging weiter." },
        { typ: "uebung", art: "auswahl", id: "e-folge", titel: "Welche Folge passt?", auftrag: "Schritt 3 üben: Was folgte für den Kriegsverlauf?", items: [
          { q: "Folge des **Schlieffen-Plans** (Angriff auf Frankreich über Belgien)?", o: ["Großbritannien tritt ein, Russland greift im Osten an → Zweifrontenkrieg", "Frankreich ergibt sich nach wenigen Wochen", "Die USA treten sofort in den Krieg ein", "Russland scheidet aus dem Krieg aus"], a: 0, why: "Der schnelle Sieg im Westen klappte nicht. Deutschland musste im Westen **und** im Osten kämpfen." },
          { q: "Folge des **Stellungskriegs** im Westen?", o: ["Die Front bewegt sich bis 1918 kaum", "Deutschland erobert Paris", "Der Krieg endet 1915", "Die Soldaten kämpfen nur noch auf See"], a: 0 },
          { q: "Folge der **neuen Waffen** 1915?", o: ["Wendepunkt, aber kein Durchbruch, weil die Gegner schnell nachzogen", "Deutschland gewinnt den Krieg im Westen", "Die Kämpfe werden weniger blutig", "Russland verlässt den Krieg"], a: 0 },
          { q: "Folge der **Schlacht bei Verdun**?", o: ["Kaum Landgewinne, sehr viele Tote – Symbol für sinnloses Sterben", "Durchbruch der deutschen Armee", "Frankreich verliert den Krieg", "Waffenstillstand"], a: 0 },
          { q: "Folge des **uneingeschränkten U-Boot-Kriegs**?", o: ["Gefahr für Handel und Wirtschaft der USA → Kriegseintritt der USA", "Großbritannien gibt auf", "Russland tritt auf deutscher Seite ein", "Das Osmanische Reich verlässt den Krieg"], a: 0 },
          { q: "Folge der **Revolution in Russland** 1917?", o: ["Russland verlässt durch einen Vertrag den Krieg → Ostfront frei", "Russland greift Deutschland stärker an", "Der Zar gewinnt neue Macht", "Die USA treten aus"], a: 0 },
          { q: "Folge des **Kriegseintritts der USA**?", o: ["Das Kräfteverhältnis verschiebt sich zugunsten der Alliierten (Wendepunkt)", "Deutschland bekommt einen neuen Verbündeten", "Der Krieg endet sofort", "Die Ostfront bricht zusammen"], a: 0 },
          { q: "Folge der **Kieler Matrosenproteste**?", o: ["Proteste breiten sich aus → Kaiser dankt ab, Ende des Kaiserreichs", "Deutschland startet eine neue Offensive", "Die USA verlassen den Krieg", "Russland erklärt wieder den Krieg"], a: 0 }
        ] },
        { typ: "uebung", art: "frei", id: "e-frei", titel: "Selbst erklären wie im Test", auftrag: "Immer alle drei Schritte. Erst schreiben, dann mit dem Muster vergleichen.", items: [
          { q: "Erkläre den **Schlieffen-Plan** (Einordnung, was passiert, Folgen).", m: "**1.** August 1914, ganz am Anfang des Krieges (Abschnitt „Krieg an zwei Fronten“).<br>**2.** Deutschland wollte Frankreich über das neutrale **Belgien** schnell besiegen und sich danach gegen Russland wenden – so wollte es einen Zweifrontenkrieg vermeiden.<br>**3.** Der Plan scheiterte: Großbritannien trat wegen Belgien ein und unterstützte Frankreich, im Osten griff Russland an. Deutschland musste einen **Zweifrontenkrieg** führen, im Westen erstarrte die Front zum **Stellungskrieg**, der bis 1918 kaum Bewegung brachte." },
          { q: "Erkläre den **Kriegseintritt der USA**.", m: "**1.** April 1917.<br>**2.** Die USA waren seit 1914 offiziell **neutral**, standen aber auf der Seite der Alliierten. Im Januar 1917 kündigte Deutschland den **uneingeschränkten U-Boot-Krieg** an – auch Handelsschiffe sollten ohne Warnung versenkt werden. Das bedrohte Handel und Wirtschaft der USA, deshalb traten sie in den Krieg ein.<br>**3.** Mit den USA bekamen die Alliierten viele frische Soldaten und Material. Das Kräfteverhältnis veränderte sich zugunsten der Alliierten – ein **Wendepunkt**. Deshalb scheiterte 1918 auch Deutschlands Versuch eines Siegfriedens." },
          { q: "Erkläre die **Revolution in Russland** 1917.", m: "**1.** 1917: Februarrevolution, März Rücktritt des Zaren, Oktober Machtübernahme der Bolschewiki.<br>**2.** Hunger und Elend führten zu Massenprotesten in St. Petersburg (Februarrevolution). Der **Zar trat zurück**, es gab Streit um die Macht. Im Oktober übernahmen die **Bolschewiki** unter **Lenin** die Regierung, Russland war kein Kaiserreich mehr.<br>**3.** Russland schied durch einen Vertrag aus dem Krieg aus. Die **Ostfront war frei**, Deutschland konnte Soldaten in den Westen bringen und dort 1918 einen Siegfrieden versuchen." },
          { q: "Erkläre das **Ende des Krieges** 1918.", m: "**1.** 1918, März bis November.<br>**2.** Deutschland wollte im Westen einen **Siegfrieden** erreichen, was gegen die USA aber kaum möglich war. Anfang November weigerten sich **Kieler Matrosen**, die Befehle auszuführen; die Proteste breiteten sich aus.<br>**3.** Am **9.11.1918** dankte der Kaiser ab, ein **Waffenstillstand** wurde unterzeichnet (11.11.). Das war das **Ende des deutschen Kaiserreichs** und das Ende der Kämpfe." },
          { q: "Erkläre die **Ausweitung zum Weltkrieg** 1914/15.", m: "**1.** 1914/15, gleich nach Kriegsbeginn.<br>**2.** Die kriegführenden Staaten waren **Kolonialmächte**. Deshalb wurde auch in den Kolonien und Einflussgebieten gekämpft: im Nahen Osten, in China, bis Australien. Im November 1914 trat das **Osmanische Reich** auf der Seite Deutschlands ein.<br>**3.** Aus einem europäischen Krieg wurde ein **Weltkrieg** mit vielen Fronten." }
        ] }
      ]
    },
    /* ============ 3 Fachbegriffe ============ */
    {
      id: "begriffe", titel: "Fachbegriffe", kurz: "sicher erklären können", symbol: "F",
      bloecke: [
        { typ: "uebung", art: "auswahl", id: "f-def", titel: "Was ist gemeint?", auftrag: "Tasten **1–4** gehen auch.", items: [
          { q: "**Zweifrontenkrieg**", o: ["Krieg gleichzeitig im Westen (gegen Frankreich) und im Osten (gegen Russland)", "Krieg zu Land und zu Wasser", "Krieg zwischen zwei Ländern", "Krieg mit zwei Waffenarten"], a: 0 },
          { q: "**Stellungskrieg**", o: ["Die Armeen graben sich in Schützengräben ein, die Front bewegt sich kaum", "Schneller Angriff mit vielen Bewegungen", "Krieg nur mit Panzern", "Krieg um eine einzige Stadt"], a: 0 },
          { q: "**Materialschlacht**", o: ["Schlacht, in der riesige Mengen an Waffen, Munition und Soldaten eingesetzt werden, ohne echten Durchbruch", "Kampf um Rohstoffe in den Kolonien", "Schlacht, in der nur Material zerstört wird, aber niemand stirbt", "Streit um Waffenlieferungen"], a: 0 },
          { q: "**Kolonialmacht**", o: ["Staat, der Gebiete in anderen Erdteilen beherrscht", "Staat ohne Armee", "Bündnis gegen Deutschland", "Land, das neutral bleibt"], a: 0 },
          { q: "**Uneingeschränkter U-Boot-Krieg**", o: ["U-Boote versenken auch Handelsschiffe ohne Vorwarnung", "U-Boote greifen nur Kriegsschiffe an", "Ein Verbot von U-Booten", "U-Boote bringen Waren in die USA"], a: 0 },
          { q: "**Bolschewiki**", o: ["Revolutionäre Partei unter Lenin, übernahm 1917 die Macht in Russland", "Die Anhänger des Zaren", "Russische Matrosen in Kiel", "Ein Bündnis von Frankreich und Russland"], a: 0 },
          { q: "**Siegfrieden**", o: ["Frieden, bei dem der Sieger die Bedingungen bestimmt", "Frieden ohne Sieger und Verlierer", "Waffenstillstand für ein paar Tage", "Frieden zwischen Russland und Deutschland"], a: 0 },
          { q: "**Waffenstillstand**", o: ["Die Kämpfe werden eingestellt (noch kein Friedensvertrag)", "Ein endgültiger Friedensvertrag", "Die Herstellung von Waffen wird verboten", "Die Soldaten legen eine Mittagspause ein"], a: 0 },
          { q: "**Blankoscheck**", o: ["Deutschlands Zusage, Österreich-Ungarn bei jeder Entscheidung gegen Serbien zu unterstützen", "Geld, das Deutschland an Serbien zahlte", "Die Kriegserklärung an Frankreich", "Ein Vertrag zwischen Russland und Serbien"], a: 0, why: "Eigentlich ein unterschriebener, aber nicht ausgefüllter Scheck – der andere darf die Summe selbst eintragen." },
          { q: "**Mittelmächte**", o: ["Deutschland, Österreich-Ungarn (später Osmanisches Reich)", "Frankreich, Russland, Großbritannien", "Die neutralen Staaten", "Die USA und Großbritannien"], a: 0 },
          { q: "**Triple Entente**", o: ["Bündnis aus Frankreich, Russland und Großbritannien", "Bündnis aus Deutschland, Österreich-Ungarn und Italien", "Der Waffenstillstand von 1918", "Ein deutscher Kriegsplan"], a: 0 },
          { q: "**Mobilmachung**", o: ["Die Armee wird für den Krieg bereitgemacht und zusammengezogen", "Die Kriegserklärung", "Der Rückzug der Truppen", "Der Bau von Autos für die Armee"], a: 0 },
          { q: "**Abdankung**", o: ["Ein Herrscher gibt sein Amt auf", "Ein Herrscher dankt seinen Soldaten", "Ein Herrscher erklärt den Krieg", "Ein Herrscher wird gewählt"], a: 0 }
        ] },
        { typ: "uebung", art: "luecke", id: "f-luecke", titel: "Begriff einsetzen", auftrag: "Ein Fachbegriff pro Lücke.", items: [
          { s: "Weil Deutschland im Westen und im Osten kämpfen musste, spricht man von einem {{Zweifrontenkrieg}}." },
          { s: "Ab Ende 1914 gruben sich die Armeen ein, die Front bewegte sich kaum: ein {{Stellungskrieg}}." },
          { s: "Verdun war eine {{Materialschlacht}}: riesiger Einsatz, kaum Landgewinne." },
          { s: "Deutschland wollte 1918 keinen Kompromiss, sondern einen {{Siegfrieden}}." },
          { s: "Am 11. November 1918 wurde ein {{Waffenstillstand}} unterzeichnet." },
          { s: "Deutschland und Österreich-Ungarn nennt man die {{Mittelmächte}}." }
        ] }
      ]
    },
    /* ============ 4 Julikrise ============ */
    {
      id: "julikrise", titel: "Julikrise 1914", kurz: "Sarajevo, Blankoscheck, Ziele der Großmächte", symbol: "J",
      bloecke: [
        { typ: "regel", titel: "Anlass ≠ Ursache", html: "**Anlass** = das Ereignis, das den Krieg auslöst (der Funke): das **Attentat von Sarajevo**.<br>**Ursachen** = die tieferen Gründe, die schon lange da waren (das Pulverfass): Großmacht-Streben, Bündnisse, Konflikte auf dem Balkan, Wettrüsten.<br>Im Test: <b>Anlass, Ursachen, Ereignisse und Folgen unterscheiden</b> (Sachkompetenz)." },
        { typ: "regel", titel: "Was war in Sarajevo?", html: "Am **28. Juni 1914** wurden in **Sarajevo** (Bosnien, damals zu Österreich-Ungarn gehörig) der österreichische **Thronfolger Franz Ferdinand** und seine Frau erschossen.<br><i>Gut zu wissen:</i> Der Täter war **Gavrilo Princip**, ein junger bosnischer Serbe. Er gehörte zu serbischen Nationalisten, die alle Serben in einem Staat vereinen wollten; Hilfe kam von einer serbischen Geheimorganisation. Darum machte Österreich-Ungarn **Serbien** verantwortlich." },
        { typ: "regel", titel: "Der Blankoscheck (Telegramm vom 5./6. Juli 1914)", html: "Der österreichisch-ungarische Botschafter in Berlin, **Graf Szögyény**, meldete nach Wien, was ihm der deutsche Reichskanzler **Bethmann Hollweg** im Auftrag von **Kaiser Wilhelm II.** gesagt hatte:<br>① **Österreich-Ungarn soll selbst entscheiden**, was gegen Serbien zu tun ist – Deutschland steht **bei jeder Entscheidung** als Bündnispartner hinter ihm.<br>② Ein **sofortiges Vorgehen gegen Serbien** sei die beste Lösung; der **jetzige Zeitpunkt** sei günstiger als ein späterer („Krieg besser jetzt als später“).<br>Darum „Blankoscheck“: Deutschland unterschreibt im Voraus, Österreich-Ungarn darf den Rest ausfüllen." },
        { typ: "tafel", titel: "Die Kette im Juli 1914", kopf: ["Datum", "Ereignis"], zeilen: [
          ["28.6.", "Attentat von Sarajevo"],
          ["5./6.7.", "Blankoscheck: Deutschland sichert Österreich-Ungarn volle Unterstützung zu"],
          ["23.7.", "gut zu wissen: Ultimatum Österreich-Ungarns an Serbien mit harten Forderungen"],
          ["28.7.", "Österreich-Ungarn erklärt Serbien den Krieg"],
          ["Ende Juli", "Russland (Schutzmacht Serbiens) macht mobil"],
          ["1.–4.8.", "Deutschland erklärt Russland und Frankreich den Krieg, marschiert in Belgien ein → Großbritannien tritt ein"]
        ] },
        { typ: "regel", titel: "Ziele der Großmächte (aus 10a)", html: "**Österreich-Ungarn** – kurzfristig: Rache an Serbien. Langfristig: verhindern, dass sich die Balkanstaaten unter **russischer Führung** zusammenschließen.<br>**Deutschland** – kurzfristig: den Konflikt auf Serbien begrenzen (lokalisieren); angeblich keinen Präventivkrieg führen (glaubwürdig?). Langfristig: testen, wie treu die Entente-Partner zueinander sind; **Österreich-Ungarn als treuesten Partner schützen**, um sich selbst zu schützen.<br>**Russland** – langfristig: „historische Mission“: nicht in der zweiten Reihe stehen, **Großmacht bleiben**, die slawischen Länder (Serbien) unterstützen." },
        { typ: "uebung", art: "auswahl", id: "j-sortieren", titel: "Anlass, Ursache, Ereignis oder Folge?", auftrag: "Genau das prüft der Test (Sachkompetenz).", kategorien: ["Anlass", "Ursache", "Ereignis", "Folge"], items: [
          { q: "Attentat auf den österreichischen Thronfolger in Sarajevo", a: 0 },
          { q: "Österreich-Ungarn will verhindern, dass Russland auf dem Balkan mächtiger wird", a: 1 },
          { q: "Russland will Großmacht bleiben und die slawischen Länder schützen", a: 1 },
          { q: "Die Großmächte sind durch Bündnisse fest aneinander gebunden", a: 1 },
          { q: "Schlacht bei Verdun", a: 2 },
          { q: "Kriegseintritt der USA 1917", a: 2 },
          { q: "Ende des deutschen Kaiserreichs", a: 3 },
          { q: "Millionen Tote ohne nennenswerte Landgewinne", a: 3 }
        ] },
        { typ: "uebung", art: "auswahl", id: "j-blanko", titel: "Blankoscheck und Sarajevo", items: [
          { q: "Was sagte Deutschland Österreich-Ungarn im Blankoscheck zu?", o: ["Unterstützung bei jeder Entscheidung gegen Serbien", "Nur Unterstützung, wenn Russland angreift", "Geld für den Wiederaufbau Sarajevos", "Neutralität"], a: 0 },
          { q: "Warum ist der Blankoscheck so wichtig für die Kriegsschuldfrage?", o: ["Deutschland gab Österreich-Ungarn freie Hand und drängte sogar zum schnellen Handeln", "Deutschland verhinderte damit den Krieg", "Er wurde erst nach Kriegsende bekannt und ist unwichtig", "Er war an Russland gerichtet"], a: 0, why: "Wer einen Blankoscheck gibt, nimmt einen Krieg in Kauf – und das Telegramm sagt sogar, ein Vorgehen **jetzt** sei günstiger als später." },
          { q: "Wer wurde in Sarajevo erschossen?", o: ["Der österreichische Thronfolger Franz Ferdinand", "Der deutsche Kaiser Wilhelm II.", "Der russische Zar", "Der serbische König"], a: 0 },
          { q: "Warum stand Russland hinter Serbien?", o: ["Russland sah sich als Schutzmacht der slawischen Länder und wollte Großmacht bleiben", "Russland und Serbien waren ein Land", "Russland wollte Österreich-Ungarn helfen", "Russland war mit Deutschland verbündet"], a: 0 },
          { q: "Wer übermittelte den Blankoscheck nach Wien?", o: ["Der österreichisch-ungarische Botschafter in Berlin (Graf Szögyény)", "Kaiser Wilhelm II. persönlich in Wien", "Gavrilo Princip", "Der russische Botschafter"], a: 0 }
        ] },
        { typ: "uebung", art: "frei", id: "j-frei", titel: "Erklären wie im Test", items: [
          { q: "Was war in **Sarajevo**? Ordne es als Anlass oder Ursache ein.", m: "Am **28.6.1914** erschoss ein serbischer Nationalist (Gavrilo Princip) in Sarajevo den **österreichischen Thronfolger Franz Ferdinand**. Österreich-Ungarn machte Serbien verantwortlich. Das Attentat war der **Anlass** des Krieges, nicht die Ursache: Die Ursachen (Großmacht-Streben, Bündnisse, Streit um den Balkan) gab es schon vorher." },
          { q: "Was ist der **Blankoscheck**?", m: "Am **5./6. Juli 1914** sicherte Deutschland Österreich-Ungarn zu, es **bei jeder Entscheidung gegen Serbien zu unterstützen**. Deutschland riet sogar zu einem **sofortigen** Vorgehen, weil der Zeitpunkt jetzt günstiger sei als später. Wie bei einem unterschriebenen, leeren Scheck durfte Österreich-Ungarn selbst „ausfüllen“, was es tut. Damit machte Deutschland einen Krieg wahrscheinlicher." }
        ] }
      ]
    },
    /* ============ 5 Kriegsschuldfrage ============ */
    {
      id: "kriegsschuld", titel: "Kriegsschuldfrage", kurz: "Münkler, Clark, Mombauer", symbol: "K",
      bloecke: [
        { typ: "regel", titel: "Wer war schuld? – Kriterien (Tafel)", html: "Woran misst man Schuld?<br>• **Provokation** – wer hat gereizt?<br>• **erster Schritt** → wer war der **Auslöser**, wer der **Aggressor**?<br>• **Wille zum Krieg** (Motive)<br>• **Absicht**<br>• **Bewusstsein** darüber, wie groß der Krieg werden würde" },
        { typ: "regel", titel: "Herfried Münkler (2013) – Mitschuld, keine Alleinschuld", html: "**Position:** Deutschland hat eine Mitschuld, aber keine Alleinschuld. Der große Krieg wäre ohnehin gekommen.<br>**Begründung:** Nicht nur Deutschland gab einen Blankoscheck – auch Russland an Serbien und Frankreich an Russland. Der „Schlüssel zum Krieg“ lag in **St. Petersburg**: Ohne russische Mobilmachung wäre es nur ein dritter Balkankrieg geworden. Russland wollte im östlichen Mittelmeer zur führenden Macht werden." },
        { typ: "regel", titel: "Christopher Clark (2013) – die „Schlafwandler“", html: "**Position:** Keine einzelnen Schuldigen – der Kriegsausbruch war eine „**Tragödie, kein Verbrechen**“.<br>**Begründung:** Jeder wichtige Akteur hatte die „Tatwaffe“ in der Hand. Alle Großmächte waren imperialistisch und misstrauisch (eine **gemeinsame politische Kultur**). Die Politiker waren „**Schlafwandler**“: wachsam, aber blind für das Grauen, das sie auslösten. Die Rolle Deutschlands und Österreichs will er trotzdem nicht kleinreden." },
        { typ: "regel", titel: "Annika Mombauer (2014) – Hauptverantwortung bei Berlin und Wien", html: "**Position:** Die **Hauptverantwortung** tragen Österreich-Ungarn und Deutschland.<br>**Begründung:** Die Dokumente zeigen: Wien und Berlin wollten den Krieg, bevor die anderen überhaupt von einem Konflikt wussten, und hatten an einer friedlichen Lösung kein Interesse. Alle trugen zur Verschlechterung bei, aber die **Absicht** zum Krieg war in Berlin und Wien stärker und ausschlaggebend." },
        { typ: "regel", titel: "Warum geben manche Historiker Deutschland eine besondere Schuld?", html: "• Der **Blankoscheck**: Deutschland gab Österreich-Ungarn freie Hand und drängte auf schnelles Handeln („jetzt günstiger als später“).<br>• Laut **Mombauer** zeigen die Dokumente einen **Willen zum Krieg** in Berlin und Wien, bevor die anderen Mächte etwas ahnten.<br>• Deutschland erklärte Russland und Frankreich **zuerst** den Krieg und marschierte in das neutrale **Belgien** ein (Schlieffen-Plan).<br>• <i>Gut zu wissen:</i> Der Historiker **Fritz Fischer** vertrat schon in den 1960er-Jahren die These, Deutschland trage die Hauptschuld. Clark erwähnt ihn in seinem Text." },
        { typ: "uebung", art: "auswahl", id: "k-wer", titel: "Wer sagt das?", auftrag: "Münkler, Clark oder Mombauer?", kategorien: ["Münkler", "Clark", "Mombauer"], items: [
          { q: "Der Schlüssel zum Krieg lag in St. Petersburg.", a: 0 },
          { q: "Auch Frankreich hat Russland einen Blankoscheck ausgestellt.", a: 0 },
          { q: "Ohne russische Mobilmachung hätte es nur einen dritten Balkankrieg gegeben.", a: 0 },
          { q: "Der Kriegsausbruch war eine Tragödie, kein Verbrechen.", a: 1 },
          { q: "Die Politiker von 1914 waren wie Schlafwandler.", a: 1 },
          { q: "Die Krise war die Frucht einer gemeinsamen politischen Kultur.", a: 1 },
          { q: "Der Hauptteil der Verantwortung liegt bei Österreich-Ungarn und Deutschland.", a: 2 },
          { q: "Wien und Berlin hatten an einer friedlichen Lösung kein Interesse.", a: 2 },
          { q: "Die Absicht, einen Krieg zu beginnen, war bei einigen Regierungen stärker und ausschlaggebend.", a: 2 }
        ] },
        { typ: "uebung", art: "auswahl", id: "k-verstehen", titel: "Verstanden?", items: [
          { q: "Was meint Clark mit dem Bild der **Schlafwandler**?", o: ["Die Politiker waren wachsam, aber blind für die Folgen ihres Handelns", "Die Politiker haben den Krieg verschlafen", "Nur die Deutschen waren schuld", "Die Soldaten waren müde"], a: 0 },
          { q: "Was haben **Münkler** und **Clark** gemeinsam?", o: ["Beide lehnen eine Alleinschuld Deutschlands ab", "Beide sehen die Hauptschuld bei Deutschland", "Beide sehen die Schuld nur bei Russland", "Beide halten den Krieg für verhinderbar durch die USA"], a: 0 },
          { q: "Worin unterscheidet sich **Mombauer** von Clark?", o: ["Sie sieht eine klare Hauptverantwortung bei Deutschland und Österreich-Ungarn", "Sie sieht gar keine Schuld bei Deutschland", "Sie sagt, Russland sei allein schuld", "Sie hält den Krieg für eine Naturkatastrophe"], a: 0 },
          { q: "Warum spricht Münkler von einem **Gedankenexperiment**?", o: ["Er überlegt, was passiert wäre, wenn Russland nicht mobilgemacht hätte", "Er hat ein echtes Experiment gemacht", "Er stellt sich den Krieg im Jahr 2013 vor", "Er befragt Zeitzeugen"], a: 0 },
          { q: "Welches **Kriterium** passt zu Mombauers Begründung am besten?", o: ["Absicht / Wille zum Krieg", "Provokation", "Bewusstsein über die Größe des Krieges", "erster Schuss"], a: 0 }
        ] },
        { typ: "uebung", art: "frei", id: "k-frei", titel: "Position herausarbeiten", auftrag: "Wie im Unterricht: 1. Position, 2. Begründung.", items: [
          { q: "Arbeite heraus, welche Position **Münkler** vertritt und wie er sie begründet.", m: "**Position:** Deutschland hat eine Mitschuld, aber keine Alleinschuld; der große Krieg in Europa wäre ohnehin gekommen.<br>**Begründung:** Nicht nur Deutschland stellte einen Blankoscheck aus, sondern auch Russland (für Serbien) und Frankreich (für Russland). Russland konnte sich auf Frankreich verlassen. Darum lag der „Schlüssel“ in St. Petersburg: Ohne russische Mobilmachung wäre es nur ein Balkankrieg geworden. Russland wollte aber im östlichen Mittelmeer Großmacht werden." },
          { q: "Arbeite heraus, welche Position **Clark** vertritt und wie er sie begründet.", m: "**Position:** Es gibt keinen einzelnen Schuldigen; der Kriegsausbruch war eine Tragödie, kein Verbrechen.<br>**Begründung:** Alle wichtigen Akteure hatten die „Tatwaffe“ in der Hand. Nicht nur die Deutschen waren imperialistisch und misstrauisch, das war eine gemeinsame politische Kultur. Die Politiker waren „Schlafwandler“. Die Kriegslust der deutschen und österreichischen Politiker will er aber nicht kleinreden." },
          { q: "Arbeite heraus, welche Position **Mombauer** vertritt und wie sie sie begründet.", m: "**Position:** Die Hauptverantwortung liegt bei Österreich-Ungarn und Deutschland.<br>**Begründung:** Die Dokumente beweisen, dass beide einen Krieg wollten, bevor die anderen Großmächte von einem Konflikt wussten. An einer friedlichen Lösung hatten Wien und Berlin kein Interesse. Alle Regierungen trugen zur Verschlechterung bei, aber die Absicht zum Krieg war in Berlin und Wien stärker und ausschlaggebend." }
        ] }
      ]
    },
    /* ============ 6 Urteilen ============ */
    {
      id: "urteil", titel: "Urteilen", kurz: "Stellung beziehen, Pro und Kontra", symbol: "U",
      bloecke: [
        { typ: "regel", titel: "So baust du ein Urteil (Urteilskompetenz)", html: "**1. These:** Was soll beurteilt werden? („Trägt Deutschland eine besondere Schuld?“)<br>**2. Pro:** Argumente dafür, mit Beleg (Blankoscheck, Mombauer …).<br>**3. Kontra:** Argumente dagegen (Münkler, Clark …).<br>**4. Abwägen:** Welche Argumente wiegen schwerer – und **warum**? Nutze die Kriterien (Absicht, Wille, erster Schritt …).<br>**5. Fazit:** Dein Urteil in einem klaren Satz („Meiner Meinung nach …, weil …“).<br>Wichtig: Es gibt kein „richtig“ – bewertet wird, ob du **begründest** und **beide Seiten** zeigst." },
        { typ: "uebung", art: "auswahl", id: "u-prokontra", titel: "Pro oder Kontra?", auftrag: "These: **Deutschland trägt eine besondere Schuld am Ausbruch des Ersten Weltkriegs.**", kategorien: ["Pro (stützt die These)", "Kontra (spricht dagegen)"], items: [
          { q: "Deutschland gab Österreich-Ungarn einen Blankoscheck und drängte zum schnellen Handeln.", a: 0 },
          { q: "Russland machte als erste Großmacht gegen Deutschland mobil.", a: 1 },
          { q: "Frankreich sicherte Russland ebenfalls volle Unterstützung zu.", a: 1 },
          { q: "Deutschland erklärte Russland und Frankreich zuerst den Krieg.", a: 0 },
          { q: "Deutschland marschierte in das neutrale Belgien ein.", a: 0 },
          { q: "Alle Großmächte waren imperialistisch und misstrauisch.", a: 1 },
          { q: "Laut Mombauer hatten Berlin und Wien kein Interesse an einer friedlichen Lösung.", a: 0 },
          { q: "Den Anlass lieferte ein serbischer Nationalist mit dem Attentat in Sarajevo.", a: 1 }
        ] },
        { typ: "uebung", art: "frei", id: "u-frei", titel: "Selbst urteilen", auftrag: "Schreib 6–10 Sätze. Erst schreiben, dann das Muster ansehen. Dein Urteil darf anders ausfallen – Hauptsache begründet.", items: [
          { q: "Beurteile: **Trägt Deutschland eine besondere Schuld am Ausbruch des Ersten Weltkriegs?** Wäge Pro und Kontra ab.", hoch: "320px", m: "**These:** Ob Deutschland eine besondere Schuld trägt, ist unter Historikern umstritten.<br>**Pro:** Mit dem **Blankoscheck** (5./6.7.1914) gab Deutschland Österreich-Ungarn freie Hand gegen Serbien und riet sogar, sofort zu handeln. Laut **Mombauer** zeigen die Dokumente, dass Berlin und Wien den Krieg wollten und keine friedliche Lösung suchten. Außerdem erklärte Deutschland Russland und Frankreich zuerst den Krieg und marschierte in Belgien ein.<br>**Kontra:** **Münkler** betont, dass auch Russland und Frankreich Blankoschecks ausstellten und Russland durch seine Mobilmachung den großen Krieg auslöste. **Clark** sieht eine gemeinsame Schuld aller Großmächte, die wie „Schlafwandler“ handelten.<br>**Abwägung + Fazit:** Alle Großmächte trugen zum Krieg bei. Beim Kriterium **Absicht/Wille zum Krieg** wiegt der Blankoscheck aber besonders schwer, weil er den Konflikt bewusst verschärfte. Deshalb trägt Deutschland meiner Meinung nach zwar keine Alleinschuld, aber zusammen mit Österreich-Ungarn eine besondere Verantwortung." },
          { q: "Beurteile das **Handeln Russlands** in der Julikrise.", m: "**Pro Schuld:** Russland machte als erste Großmacht mobil und stellte sich voll hinter Serbien. Laut Münkler lag dort der „Schlüssel zum Krieg“: Ohne Mobilmachung wäre es ein Balkankrieg geblieben. Russland wollte Großmacht bleiben („historische Mission“).<br>**Kontra:** Russland reagierte auf ein Vorgehen Österreich-Ungarns, das Deutschland vorher abgesichert hatte. Wien und Berlin wollten laut Mombauer den Krieg schon, bevor Russland etwas wusste.<br>**Fazit:** Russland trägt eine Mitschuld, weil es den Konflikt ausweitete, war aber nicht der erste, der zum Krieg drängte." }
        ] }
      ]
    },
    /* ============ P Probetest ============ */
    {
      id: "probe", titel: "Probetest", kurz: "15 Minuten, wie am Montag", symbol: "P", probe: true,
      bloecke: [
        { typ: "tipp", html: "Nimm dir **15 Minuten**, ohne nachzuschauen. Erst alles machen, dann auswerten und mit den Mustern vergleichen." },
        { typ: "uebung", art: "auswahl", id: "pr-auswahl", titel: "1 · Kurz gefragt", items: [
          { q: "Wann begann die Schlacht bei Verdun?", o: ["Februar 1916", "August 1914", "April 1917", "November 1918"], a: 0 },
          { q: "Was war der **Anlass** des Ersten Weltkriegs?", o: ["Das Attentat von Sarajevo", "Der Blankoscheck", "Das Wettrüsten", "Der Schlieffen-Plan"], a: 0 },
          { q: "Welche Folge hatte die Revolution in Russland für den Krieg?", o: ["Die Ostfront wurde frei", "Die USA traten aus", "Der Stellungskrieg im Westen endete sofort", "Österreich-Ungarn ergab sich"], a: 0 },
          { q: "Wer sieht die **Hauptverantwortung** bei Deutschland und Österreich-Ungarn?", o: ["Mombauer", "Clark", "Münkler"], a: 0 }
        ] },
        { typ: "uebung", art: "frei", id: "pr-zeitstrahl", titel: "2 · Zeitstrahl", auftrag: "Je: zeitliche Einordnung, was ist passiert, Folgen für den Kriegsverlauf.", items: [
          { q: "Erkläre den **uneingeschränkten U-Boot-Krieg**.", m: "**Januar 1917** (Abschnitt Kriegseintritt der USA). Deutschland kündigte an, auch Handelsschiffe ohne Warnung zu versenken. Das gefährdete Handel und Wirtschaft der USA → **Kriegseintritt der USA im April 1917** → Kräfteverhältnis kippt zugunsten der Alliierten (Wendepunkt)." },
          { q: "Erkläre den **Stellungskrieg**.", m: "Ab **Ende 1914** im Westen, nach dem Scheitern des **Schlieffen-Plans**. Die Armeen gruben sich in Schützengräben ein, die Front bewegte sich bis 1918 kaum. Folge: **Materialschlachten** wie Verdun 1916 mit riesigen Verlusten und kaum Landgewinnen; neue Waffen brachten keinen Durchbruch." }
        ] },
        { typ: "uebung", art: "frei", id: "pr-schuld", titel: "3 · Kriegsschuldfrage", items: [
          { q: "Was ist der **Blankoscheck**? Und warum geben manche Historiker Deutschland deshalb eine besondere Schuld?", m: "Am 5./6.7.1914 sicherte Deutschland Österreich-Ungarn zu, es **bei jeder Entscheidung gegen Serbien zu unterstützen**, und riet zum sofortigen Handeln. Historiker wie **Mombauer** sehen darin einen Beleg, dass Berlin den Krieg wollte und keine friedliche Lösung suchte → besondere Verantwortung. (Fritz Fischer sah sogar die Hauptschuld bei Deutschland.)" },
          { q: "Nimm Stellung: **War der Erste Weltkrieg eine „Tragödie“ ohne Schuldige (Clark)?** Pro und Kontra, dann Fazit.", hoch: "260px", m: "**Pro:** Alle Großmächte waren imperialistisch und misstrauisch; auch Russland (Mobilmachung) und Frankreich (Blankoscheck an Russland) verschärften die Krise (Münkler). Keiner ahnte, wie furchtbar der Krieg würde (Kriterium Bewusstsein).<br>**Kontra:** Laut Mombauer wollten Berlin und Wien den Krieg schon früh; der Blankoscheck zeigt **Absicht** und **Willen** zum Krieg. Deutschland erklärte zuerst den Krieg und überfiel Belgien.<br>**Fazit:** Es gibt keine Alleinschuld, aber auch nicht „gar keine“ Schuld – die Verantwortung war ungleich verteilt, am größten bei Deutschland und Österreich-Ungarn." }
        ] }
      ]
    }
  ]
};
