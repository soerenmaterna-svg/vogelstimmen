/* Themen und Lernbuch (Zusammenfassung des Prüfungsstoffs Klasse B) */
const TH={
 gef:{n:'Gefahrenlehre',k:'Gefahren erkennen, Anhalteweg, Sicht und Witterung',c:'#c8102e'},
 verh:{n:'Verhalten im Straßenverkehr',k:'Geschwindigkeit, Überholen, Halten und Parken, Unfall',c:'#0057a8'},
 vorf:{n:'Vorfahrt und Vorrang',k:'Rechts vor links, Abbiegen, Kreisverkehr',c:'#d47500'},
 vz:{n:'Verkehrszeichen',k:'Gefahr-, Vorschrift- und Richtzeichen',c:'#6b3fa0'},
 umw:{n:'Umweltschutz',k:'Sparsam und umweltschonend fahren',c:'#178a4c'},
 eig:{n:'Eignung und Befähigung',k:'Alkohol, Drogen, Medikamente, Probezeit',c:'#8a5a00'},
 betr:{n:'Vorschriften über den Betrieb der Fahrzeuge',k:'Dokumente, Ausrüstung, Ladung, Kinder',c:'#2f6f8f'},
 tech:{n:'Technik',k:'Bremsen, Reifen, Kontrollleuchten',c:'#555f6b'}
};
const LB={
gef:[
 ['Besonders gefährdete Verkehrsteilnehmer',`<p>Gegenüber <b>Kindern, hilfsbedürftigen und älteren Menschen</b> müssen Sie sich so verhalten, dass eine Gefährdung ausgeschlossen ist – durch Verringern der Geschwindigkeit und Bremsbereitschaft (§ 3 Abs. 2a StVO).</p>
 <ul><li>Kinder handeln spontan und schätzen Geschwindigkeit und Entfernung falsch ein. Hinter einem Ball kommt oft ein Kind.</li>
 <li>Ältere Menschen sehen und hören schlechter und gehen langsamer.</li>
 <li>Motorräder und Fahrräder werden wegen ihrer schmalen Silhouette leicht übersehen.</li>
 <li>Elektroautos sind bei niedrigem Tempo kaum zu hören.</li></ul>`],
 ['Busse und Haltestellen',`<ul><li>Bus nähert sich mit <b>Warnblinklicht</b> einer Haltestelle: <b>Überholverbot</b>.</li>
 <li>Bus steht mit Warnblinklicht an der Haltestelle: nur mit <b>Schrittgeschwindigkeit</b> vorbeifahren – auch im Gegenverkehr. Notfalls warten.</li>
 <li>Bus will innerorts von der Haltestelle abfahren: Abfahren ermöglichen, notfalls warten.</li></ul>`],
 ['Anhalteweg – Faustformeln',`<table><tr><th>Größe</th><th>Formel</th><th>Beispiel 50 km/h</th><th>Beispiel 100 km/h</th></tr>
 <tr><td>Reaktionsweg</td><td>(v / 10) × 3</td><td>15 m</td><td>30 m</td></tr>
 <tr><td>Bremsweg (normal)</td><td>(v / 10)²</td><td>25 m</td><td>100 m</td></tr>
 <tr><td>Bremsweg (Gefahrbremsung)</td><td>(v / 10)² ÷ 2</td><td>12,5 m</td><td>50 m</td></tr>
 <tr><td>Anhalteweg</td><td>Reaktionsweg + Bremsweg</td><td>40 m</td><td>130 m</td></tr></table>
 <p>Doppelte Geschwindigkeit = <b>vierfacher</b> Bremsweg. Müdigkeit, Alkohol und Ablenkung verlängern den Reaktionsweg; Nässe, Glätte und abgefahrene Reifen den Bremsweg.</p>
 <p><b>Abstand:</b> Faustregel „halber Tacho“ in Metern (100 km/h → 50 m).</p>`],
 ['Sicht, Nacht und Witterung',`<ul><li><b>Sichtfahrgebot:</b> Anhalten innerhalb der überschaubaren Strecke, auf schmalen Straßen mit Gegenverkehr innerhalb der Hälfte.</li>
 <li><b>Nebel</b> unter 50 m Sicht: Nebelschlussleuchte erlaubt, dann höchstens 50 km/h. Kein Fernlicht.</li>
 <li><b>Blendung:</b> langsamer werden, auf den rechten Fahrbahnrand schauen.</li>
 <li><b>Glätte</b> um 0 °C: zuerst auf Brücken, in Waldschneisen und an schattigen Stellen.</li>
 <li><b>Aquaplaning:</b> auskuppeln bzw. Gas weg, Lenkrad gerade halten, nicht bremsen.</li>
 <li><b>Wild:</b> abblenden, hupen, bremsen – nicht riskant ausweichen; mit weiteren Tieren rechnen.</li></ul>`],
 ['Radfahrende und Abbiegen',`<p>Beim Überholen von Radfahrenden mindestens <b>1,5 m</b> Abstand innerorts und <b>2 m</b> außerorts. Beim Rechtsabbiegen haben geradeaus fahrende Radfahrende Vorrang – Schulterblick in den toten Winkel.</p>`],
 ['Müdigkeit',`<p>Warnzeichen: Gähnen, brennende Augen, Frösteln, Erinnerungslücken. Dann droht Sekundenschlaf. Nur eine <b>Pause</b> oder Schlaf hilft wirklich.</p>`]
],
verh:[
 ['Geschwindigkeit',`<table><tr><th>Fahrzeug</th><th>innerorts</th><th>außerorts</th><th>Autobahn</th></tr>
 <tr><td>Pkw</td><td>50 km/h</td><td>100 km/h</td><td>Richtgeschwindigkeit 130 km/h</td></tr>
 <tr><td>Pkw mit Anhänger</td><td>50 km/h</td><td>80 km/h</td><td>80 km/h (100 km/h mit Zulassung)</td></tr></table>`],
 ['Überholen',`<ul><li>Verboten bei unklarer Verkehrslage, wenn der Gegenverkehr gefährdet werden könnte und an Fußgängerüberwegen.</li>
 <li>Rechts überholt werden Linksabbieger, die sich eingeordnet haben, und Schienenfahrzeuge.</li>
 <li>Wer überholt wird, darf nicht schneller werden.</li>
 <li>Hupen nur außerorts zum Ankündigen des Überholens oder bei Gefahr.</li></ul>`],
 ['Fahrstreifen, Einfädeln, Rettungsgasse',`<ul><li>Fahrstreifenwechsel: Spiegel, Schulterblick, blinken – Gefährdung anderer ausgeschlossen.</li>
 <li><b>Reißverschluss:</b> unmittelbar vor der Engstelle abwechselnd einfädeln.</li>
 <li><b>Rettungsgasse</b> schon bei Schrittgeschwindigkeit oder Stillstand: zwischen dem linken und dem rechts daneben liegenden Fahrstreifen.</li>
 <li>Einsatzfahrzeug mit Blaulicht <i>und</i> Martinshorn: sofort freie Bahn schaffen.</li></ul>`],
 ['Halten und Parken',`<ul><li><b>Halten verboten:</b> an engen und unübersichtlichen Stellen, auf Fußgängerüberwegen und bis 5 m davor, im Bereich scharfer Kurven, auf Bahnübergängen.</li>
 <li><b>Parken verboten:</b> bis 5 m vor/hinter Kreuzungen (8 m bei baulichem Radweg), vor Grundstückseinfahrten, bis 15 m vor/hinter Bushaltestellenschildern.</li>
 <li>In Einbahnstraßen darf auch links gehalten und geparkt werden.</li></ul>`],
 ['Licht, Ampel, Handy',`<ul><li>Abblendlicht bei Dämmerung, Dunkelheit und erheblicher Sichtbehinderung.</li>
 <li>Gelb: vor der Kreuzung anhalten, wenn das gefahrlos möglich ist.</li>
 <li>Handy nicht in die Hand nehmen; Ausnahme nur bei stehendem Fahrzeug mit vollständig abgeschaltetem Motor (Start-Stopp zählt nicht).</li></ul>`],
 ['Panne und Unfall',`<ul><li>Warnblinklicht, Warnweste, Warndreieck: innerorts etwa 50 m, Landstraße etwa 100 m, Autobahn etwa 200 m.</li>
 <li>Am Unfallort: absichern, Notruf 112, Erste Hilfe. Unfallbeteiligte müssen anhalten und Feststellungen ermöglichen.</li></ul>`]
],
vorf:[
 ['Grundregeln',`<ul><li>Ohne Zeichen gilt <b>rechts vor links</b>.</li>
 <li>Wer aus einem Feld- oder Waldweg, aus einem Grundstück oder über einen abgesenkten Bordstein kommt, muss warten bzw. jede Gefährdung ausschließen.</li>
 <li>Rangfolge: <b>Polizei</b> vor <b>Ampel</b> vor <b>Verkehrszeichen</b> vor allgemeinen Regeln. Fällt die Ampel aus, gelten die Schilder.</li></ul>`],
 ['Vorfahrtzeichen',`<ul><li>Zeichen 301: Vorfahrt nur an der nächsten Kreuzung.</li><li>Zeichen 306: Vorfahrtstraße – Vorfahrt an allen folgenden Kreuzungen.</li>
 <li>Zeichen 205: Vorfahrt gewähren (anhalten nur wenn nötig). Zeichen 206: immer an der Haltlinie anhalten.</li></ul>`],
 ['Abbiegen',`<ul><li>Linksabbieger lassen den Gegenverkehr durchfahren – auch auf der Vorfahrtstraße.</li>
 <li>Schienenfahrzeuge in gleicher Richtung haben beim Abbiegen Vorrang.</li>
 <li>Auf Fußgänger und Radfahrende in der Straße, in die Sie abbiegen, besonders achten – notfalls warten.</li></ul>`],
 ['Kreisverkehr',`<p>Mit Zeichen 215 und 205 haben Fahrzeuge im Kreis Vorfahrt. Beim Einfahren nicht blinken, beim Ausfahren blinken. Im Kreis nicht halten.</p>`]
],
vz:[
 ['Zeichenarten',`<ul><li><b>Gefahrzeichen</b> (Dreieck): mahnen zu Aufmerksamkeit, stehen außerorts meist 150–250 m vor der Gefahrstelle.</li>
 <li><b>Vorschriftzeichen</b> (Gebote rund-blau, Verbote rund-rot): müssen befolgt werden. Streckenverbote gelten ab dem Zeichen.</li>
 <li><b>Richtzeichen</b> (meist rechteckig): geben Hinweise und regeln z. B. Ortsdurchfahrten, Autobahnen und verkehrsberuhigte Bereiche.</li>
 <li><b>Zusatzzeichen</b> schränken ein oder erweitern (z. B. „Anlieger frei“, Zeitangaben).</li></ul>`],
 ['Wichtige Einzelregeln',`<ul><li>Tempo-30-Zone: 30 km/h bis zum Zonenende, meist rechts vor links.</li>
 <li>Absolutes Haltverbot (283): kein Halten. Eingeschränktes Haltverbot (286): höchstens 3 Minuten, Ein-/Aussteigen und Be-/Entladen ausgenommen.</li>
 <li>Verkehrsberuhigter Bereich (325.1): Schrittgeschwindigkeit, Fußgänger auf der ganzen Straße, parken nur auf markierten Flächen.</li>
 <li>Grünpfeilschild (720): erst anhalten, dann vorsichtig rechts abbiegen.</li>
 <li>Ab Zeichen 151 bis einschließlich Bahnübergang dürfen Kraftfahrzeuge nicht überholen.</li></ul>
 <p>Alle Zeichen mit Bild und Erklärung findest du im <b>Verkehrszeichen-Trainer</b>.</p>`]
],
umw:[
 ['Sparsam fahren',`<ul><li>Früh hochschalten, niedrige Drehzahl, vorausschauend fahren.</li><li>Schubabschaltung nutzen: mit eingelegtem Gang ausrollen.</li>
 <li>Dachträger abbauen, Reifendruck prüfen, unnötiges Gewicht ausladen, Klimaanlage bewusst nutzen.</li><li>Kurzstrecken vermeiden – kalter Motor verbraucht und verschleißt mehr.</li></ul>`],
 ['Lärm und Abgase',`<p>Unnötiger Lärm, Warmlaufenlassen im Stand und unnützes Hin- und Herfahren innerorts sind verboten (§ 30 StVO). Bei längerem Warten Motor aus. Altöl und Batterien gehören zu Annahmestellen.</p>`]
],
eig:[
 ['Alkohol',`<table><tr><th>Grenze</th><th>Folge</th></tr><tr><td>0,0 ‰</td><td>Fahranfänger in der Probezeit und unter 21 Jahren</td></tr>
 <tr><td>ab 0,3 ‰ mit Ausfallerscheinungen</td><td>Straftat</td></tr><tr><td>ab 0,5 ‰</td><td>Ordnungswidrigkeit (Bußgeld, Punkte, Fahrverbot)</td></tr>
 <tr><td>ab 1,1 ‰</td><td>absolute Fahruntüchtigkeit – Straftat</td></tr></table><p>Abbau nur mit der Zeit (etwa 0,1 ‰ pro Stunde). Achtung Restalkohol am Morgen.</p>`],
 ['Cannabis und Medikamente',`<p>Seit August 2024: THC-Grenzwert 3,5 ng/ml im Blutserum. Für Fahranfänger in der Probezeit und unter 21 Jahren gilt ein Cannabisverbot. Nach Cannabiskonsum ist zusätzlich jeder Alkohol verboten. Bei Medikamenten den Beipackzettel lesen und im Zweifel Arzt oder Apotheke fragen.</p>`],
 ['Probezeit und begleitetes Fahren',`<ul><li>Probezeit 2 Jahre. A-Verstoß (oder zwei B-Verstöße): Aufbauseminar und Verlängerung auf 4 Jahre.</li>
 <li>Begleitetes Fahren ab 17: Begleitperson mindestens 30 Jahre, seit 5 Jahren Klasse B, höchstens 1 Punkt.</li>
 <li>Schlüsselzahl 01 im Führerschein: Sehhilfe vorgeschrieben.</li></ul>`],
 ['Gefühle und Gruppendruck',`<p>Ärger, Stress und drängelnde Mitfahrer verleiten zu riskantem Fahren. Sie tragen die Verantwortung.</p>`]
],
betr:[
 ['Papiere und Ausrüstung',`<ul><li>Mitführen: Führerschein und Zulassungsbescheinigung Teil I.</li><li>Pflicht im Pkw: Warndreieck, Verbandkasten, Warnweste.</li>
 <li>Hauptuntersuchung: erstmals nach 3 Jahren, dann alle 2 Jahre.</li></ul>`],
 ['Reifen',`<p>Mindestprofil 1,6 mm (empfohlen: Sommer 3 mm, Winter 4 mm). Bei Glatteis, Schnee, Matsch und Reifglätte sind Winterreifen mit <b>Alpine-Symbol</b> vorgeschrieben – reine M+S-Reifen genügen seit 1. Oktober 2024 nicht mehr.</p>`],
 ['Kinder und Gurte',`<p>Alle Insassen anschnallen; für Kinder ist der Fahrer verantwortlich. Kinder unter 12 Jahren und kleiner als 150 cm brauchen einen geeigneten Kindersitz. Rückwärtsgerichteter Sitz vorne nur mit abgeschaltetem Beifahrer-Airbag.</p>`],
 ['Ladung und Anhänger',`<ul><li>Ladung so sichern, dass sie auch bei Vollbremsung nicht verrutscht. Verantwortlich sind Fahrer und Verlader.</li>
 <li>Ragt Ladung mehr als 1 m nach hinten hinaus: kennzeichnen (z. B. hellrote Fahne, mind. 30 × 30 cm).</li>
 <li>Klasse B: Anhänger bis 750 kg, schwerer nur wenn die Kombination höchstens 3.500 kg wiegt (sonst B96 oder BE).</li>
 <li>Abschleppen auf der Autobahn nur bis zur nächsten Ausfahrt, beide mit Warnblinklicht.</li></ul>`]
],
tech:[
 ['Bremsen',`<p>Bremsflüssigkeit zieht Wasser an, ihr Siedepunkt sinkt – deshalb regelmäßig wechseln. ABS verhindert das Blockieren, das Auto bleibt lenkbar; der Bremsweg wird nicht immer kürzer.</p>`],
 ['Kontrollleuchten',`<ul><li>Öldruck-Leuchte während der Fahrt: sofort anhalten, Motor aus, Ölstand prüfen.</li><li>Ladekontrollleuchte: Antriebsriemen oder Lichtmaschine defekt.</li></ul>`],
 ['Fahrwerk, Licht, Kühlung',`<ul><li>Reifendruck bei kalten Reifen prüfen, bei Beladung erhöhen.</li><li>Defekte Stoßdämpfer: Auto schaukelt nach, Bremsweg wird länger.</li>
 <li>Leuchtweitenregulierung bei Beladung anpassen.</li><li>Kühlerdeckel nie bei heißem Motor öffnen.</li><li>Rekuperation: E-Motor gewinnt beim Verzögern Energie zurück.</li></ul>`]
]};
