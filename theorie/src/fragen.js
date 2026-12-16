/* Übungsfragen im Stil der Theorieprüfung Klasse B (eigene Formulierungen, nicht der amtliche Katalog).
   F(thema, stoff, fehlerpunkte, frage, antworten, richtige Indizes, erklärung, bild)
   N(thema, stoff, fehlerpunkte, frage, zahl, einheit, erklärung, bild)  – Zahlenfrage
   stoff: 'G' = Grundstoff (alle Klassen), 'B' = Zusatzstoff Klasse B
   bild: 'vz:<Zeichen>' oder {k:[[Richtung,Farbe,Fahrtrichtung],…], s:{Richtung:Zeichen}} – Kreuzung, erstes Fahrzeug = Sie */
const FR=[];
function F(t,s,p,q,a,c,e,img){FR.push({t,s,p,q,a,c:c.split('').map(Number),e,img})}
function N(t,s,p,q,v,u,e,img){FR.push({t,s,p,q,num:v,u,e,img})}

/* ===== Gefahrenlehre (Grundstoff) ===== */
F('gef','G',5,'Am rechten Fahrbahnrand spielen Kinder. Womit müssen Sie rechnen?',
 ['Ein Kind läuft plötzlich auf die Fahrbahn','Die Kinder schätzen Entfernung und Geschwindigkeit Ihres Fahrzeugs falsch ein','Die Kinder bleiben sicher am Fahrbahnrand stehen, weil sie Sie gesehen haben'],'01',
 'Kinder handeln spontan und können Geschwindigkeiten und Entfernungen noch nicht sicher einschätzen. Sie müssen Geschwindigkeit verringern und bremsbereit sein (§ 3 Abs. 2a StVO).');
F('gef','G',5,'Vor Ihnen rollt ein Ball auf die Fahrbahn. Wie verhalten Sie sich?',
 ['Ich rechne damit, dass ein Kind hinterherläuft','Ich fahre mit gleicher Geschwindigkeit weiter, der Ball ist ja schon vorbei','Ich bremse und bin bereit anzuhalten'],'02',
 'Hinter einem Ball läuft oft ein Kind her, ohne auf den Verkehr zu achten. Sofort bremsbereit sein und notfalls anhalten.');
F('gef','G',4,'Ein älterer Fußgänger überquert langsam die Fahrbahn. Womit müssen Sie rechnen?',
 ['Er braucht länger für das Überqueren','Er schätzt Ihre Geschwindigkeit möglicherweise falsch ein','Er reagiert immer schneller als jüngere Menschen'],'01',
 'Ältere Menschen sehen und hören oft schlechter und bewegen sich langsamer. Sie müssen sich so verhalten, dass eine Gefährdung ausgeschlossen ist.');
F('gef','G',5,'Ein Schulbus steht mit eingeschaltetem Warnblinklicht an einer Haltestelle. Was müssen Sie beachten?',
 ['Ich darf nur mit Schrittgeschwindigkeit vorbeifahren','Das gilt auch für den Gegenverkehr auf derselben Fahrbahn','Ich darf mit 30 km/h vorbeifahren, wenn ich Abstand halte'],'01',
 'An Linien- und Schulbussen mit Warnblinklicht an Haltestellen darf nur mit Schrittgeschwindigkeit und mit ausreichendem Abstand vorbeigefahren werden – auch im Gegenverkehr. Wenn nötig, müssen Sie warten (§ 20 Abs. 4 StVO).');
F('gef','G',4,'Ein Linienbus nähert sich mit eingeschaltetem Warnblinklicht einer Haltestelle. Was gilt?',
 ['Ich darf den Bus nicht überholen','Ich darf überholen, wenn ich mindestens 1,5 m Abstand halte','Ich muss mit Fahrgästen rechnen, die zur Haltestelle laufen'],'02',
 'Busse, die sich mit Warnblinklicht einer Haltestelle nähern, dürfen nicht überholt werden (§ 20 Abs. 3 StVO). Rechnen Sie mit Fußgängern, die noch zum Bus eilen.');
F('gef','G',4,'Ein Linienbus will innerorts von einer gekennzeichneten Haltestelle abfahren und blinkt links. Wie verhalten Sie sich?',
 ['Ich ermögliche ihm das Abfahren und warte, wenn nötig','Ich überhole schnell noch, bevor er losfährt','Ich hupe, damit er auf mich wartet'],'0',
 'Innerorts müssen Sie Linienbussen und Schulbussen das Abfahren von gekennzeichneten Haltestellen ermöglichen, wenn nötig müssen Sie warten (§ 20 Abs. 5 StVO).');
F('gef','G',4,'Die Sichtweite beträgt wegen Nebel weniger als 50 m. Was ist richtig?',
 ['Ich darf die Nebelschlussleuchte einschalten','Ich darf höchstens 50 km/h fahren','Ich schalte das Fernlicht ein, damit ich mehr sehe'],'01',
 'Nebelschlussleuchte nur bei Sichtweite unter 50 m durch Nebel – dann gilt höchstens 50 km/h (§ 3 Abs. 1, § 17 Abs. 3 StVO). Fernlicht blendet im Nebel durch Reflexion zurück.');
F('gef','G',4,'Ihr Fahrzeug beginnt bei starkem Regen aufzuschwimmen (Aquaplaning). Wie reagieren Sie?',
 ['Kupplung treten bzw. Fuß vom Gas und Lenkrad gerade halten','Kräftig bremsen','Kräftig gegenlenken'],'0',
 'Bei Aquaplaning haben die Reifen keinen Kontakt zur Fahrbahn. Gas weg, auskuppeln und das Lenkrad gerade halten, bis die Reifen wieder greifen.');
F('gef','G',4,'Wodurch wird die Gefahr von Aquaplaning erhöht?',
 ['Durch Wasser in Spurrillen','Durch hohe Geschwindigkeit','Durch abgefahrene Reifen'],'012',
 'Je höher die Geschwindigkeit, je tiefer das Wasser und je geringer das Reifenprofil, desto früher schwimmt das Fahrzeug auf.');
F('gef','G',4,'Nachts steht ein Reh auf der Fahrbahn. Wie verhalten Sie sich richtig?',
 ['Abblenden, hupen und bremsen','Mit hoher Geschwindigkeit ausweichen','Mit weiteren Tieren rechnen'],'02',
 'Fernlicht lässt Wild erstarren – abblenden, hupen und bremsen. Riskante Ausweichmanöver vermeiden. Wild tritt selten allein auf.');
F('gef','G',4,'Wo müssen Sie bei Temperaturen um 0 °C besonders mit Glätte rechnen?',
 ['Auf Brücken','In Waldschneisen und an schattigen Stellen','Auf sonnigen, trockenen Straßenabschnitten'],'01',
 'Brücken kühlen von unten und oben aus und frieren zuerst. An schattigen Stellen bleibt Glätte länger liegen.');
N('gef','G',3,'Wie lang ist nach der Faustformel der Anhalteweg bei 50 km/h und normaler Bremsung?',40,'m',
 'Reaktionsweg (50/10) × 3 = 15 m, Bremsweg (50/10)² = 25 m, zusammen 40 m.');
N('gef','G',3,'Wie lang ist nach der Faustformel der Reaktionsweg bei 100 km/h?',30,'m',
 'Reaktionsweg = (Geschwindigkeit / 10) × 3 = 10 × 3 = 30 m.');
N('gef','G',3,'Wie lang ist nach der Faustformel der Bremsweg bei einer Gefahrbremsung aus 100 km/h?',50,'m',
 'Normaler Bremsweg (100/10)² = 100 m; bei einer Gefahrbremsung halbiert sich der Wert: 50 m.');
N('gef','G',3,'Wie lang ist nach der Faustformel der Anhalteweg bei 100 km/h und normaler Bremsung?',130,'m',
 'Reaktionsweg 30 m + Bremsweg 100 m = 130 m.');
F('gef','G',4,'Wie verändert sich der Bremsweg, wenn Sie die Geschwindigkeit verdoppeln?',
 ['Er wird etwa viermal so lang','Er wird etwa doppelt so lang','Er bleibt gleich'],'0',
 'Der Bremsweg wächst mit dem Quadrat der Geschwindigkeit: doppelte Geschwindigkeit = vierfacher Bremsweg.');
F('gef','G',4,'Was kann Ihren Reaktionsweg verlängern?',
 ['Müdigkeit','Alkohol','Ablenkung, z. B. durch das Navigationsgerät'],'012',
 'Alles, was die Aufmerksamkeit mindert, verlängert die Reaktionszeit und damit den Reaktionsweg.');
F('gef','G',4,'Was verlängert den Bremsweg?',
 ['Nasse oder glatte Fahrbahn','Abgefahrene Reifen','Eine trockene, griffige Fahrbahn'],'01',
 'Geringe Haftung zwischen Reifen und Fahrbahn verlängert den Bremsweg erheblich.');
F('gef','G',4,'Wie schnell dürfen Sie höchstens fahren?',
 ['So schnell, dass ich innerhalb der überschaubaren Strecke anhalten kann','Auf schmalen Straßen mit Gegenverkehr so, dass ich innerhalb der Hälfte der überschaubaren Strecke anhalten kann','Bei Dunkelheit so schnell, wie es das Fernlicht erlaubt – egal wie weit ich sehe'],'01',
 'Sichtfahrgebot (§ 3 Abs. 1 StVO): Anhalten innerhalb der überschaubaren Strecke – auf schmalen Fahrbahnen innerhalb der Hälfte, wenn Gegenverkehr gefährdet werden könnte.');
F('gef','G',4,'Sie fahren nachts außerorts. Warum sind Fußgänger in dunkler Kleidung besonders gefährdet?',
 ['Sie werden erst sehr spät erkannt','Mit Abblendlicht sieht man sie oft erst nach 25 bis 30 Metern','Sie werden vom Abblendlicht immer früh genug angestrahlt'],'01',
 'Dunkel gekleidete Personen sind oft erst sehr spät zu erkennen. Passen Sie die Geschwindigkeit der Sichtweite an.');
F('gef','G',4,'Sie werden nachts von entgegenkommenden Fahrzeugen geblendet. Wie verhalten Sie sich?',
 ['Geschwindigkeit verringern','Auf den rechten Fahrbahnrand schauen','Selbst aufblenden, um den anderen zu warnen'],'01',
 'Blick an den rechten Fahrbahnrand, langsamer werden, notfalls anhalten. Aufblenden würde den Gegenverkehr ebenfalls blenden.');
F('gef','G',4,'Warum werden Motorradfahrende häufig übersehen?',
 ['Wegen ihrer schmalen Silhouette','Weil ihre Geschwindigkeit schwer einzuschätzen ist','Weil sie grundsätzlich ohne Licht fahren'],'01',
 'Motorräder sind schmal und werden leicht verdeckt; ihre Geschwindigkeit wird oft unterschätzt.');
N('gef','G',3,'Welchen Seitenabstand müssen Sie innerorts beim Überholen von Radfahrenden mindestens einhalten?',1.5,'m',
 'Innerorts mindestens 1,5 m, außerorts mindestens 2 m (§ 5 Abs. 4 StVO).');
N('gef','G',3,'Welchen Seitenabstand müssen Sie außerorts beim Überholen von Radfahrenden mindestens einhalten?',2,'m',
 'Außerorts mindestens 2 m, innerorts mindestens 1,5 m (§ 5 Abs. 4 StVO).');
F('gef','G',4,'Wie fahren Sie richtig durch eine Kurve?',
 ['Vor der Kurve abbremsen','In der Kurve leicht beschleunigen bzw. Geschwindigkeit halten','In der Kurve kräftig bremsen'],'01',
 'Bremsen Sie vor der Kurve auf eine angepasste Geschwindigkeit. Starkes Bremsen in der Kurve kann zum Ausbrechen führen.');
F('gef','G',4,'Woran erkennen Sie, dass Sie übermüdet sind?',
 ['Häufiges Gähnen','Brennende Augen','Sie können sich an die letzten Kilometer nicht erinnern'],'012',
 'Das sind typische Warnzeichen. Danach droht Sekundenschlaf.');
F('gef','G',4,'Sie bemerken auf einer langen Fahrt Müdigkeit. Was ist richtig?',
 ['Fahrt unterbrechen und eine Pause machen, ggf. kurz schlafen','Fenster öffnen und weiterfahren','Musik lauter stellen und weiterfahren'],'0',
 'Gegen Müdigkeit hilft nur eine Pause bzw. Schlaf. Frische Luft oder laute Musik wirken nur kurz.');
N('gef','G',3,'Wie groß sollte außerorts bei 100 km/h der Abstand zum vorausfahrenden Fahrzeug mindestens sein (Faustregel „halber Tacho“)?',50,'m',
 'Faustregel „halber Tacho“: Abstand in Metern = halbe Geschwindigkeit in km/h. Bei 100 km/h also 50 m.');
F('gef','G',4,'Sie fahren ein Elektroauto mit sehr leisem Fahrgeräusch. Womit müssen Sie rechnen?',
 ['Fußgänger hören mich nicht kommen','Fußgänger treten unachtsam auf die Fahrbahn','Fußgänger weichen mir immer rechtzeitig aus'],'01',
 'Elektrofahrzeuge sind bei niedriger Geschwindigkeit kaum zu hören. Rechnen Sie damit, dass Sie nicht bemerkt werden.');
F('gef','G',4,'Ein Fahrzeug vor Ihnen hält an einem Fußgängerüberweg. Wie verhalten Sie sich?',
 ['Ich halte ebenfalls an','Ich überhole es vorsichtig','Ich rechne mit Fußgängern, die vor dem Fahrzeug die Fahrbahn betreten'],'02',
 'An Fußgängerüberwegen darf nicht überholt werden (§ 26 Abs. 3 StVO). Das haltende Fahrzeug verdeckt möglicherweise Fußgänger.');
F('gef','G',5,'Sie wollen rechts abbiegen. Auf dem Radweg rechts neben Ihnen nähert sich ein Radfahrer. Wie verhalten Sie sich?',
 ['Ich lasse den Radfahrer zuerst geradeaus fahren','Ich biege zügig vor ihm ab','Ich achte besonders auf den toten Winkel und mache einen Schulterblick'],'02',
 'Radfahrende, die in gleicher Richtung geradeaus fahren, haben Vorrang (§ 9 Abs. 3 StVO). Schulterblick nicht vergessen.');

/* ===== Verhalten im Straßenverkehr (Grundstoff) ===== */
N('verh','G',3,'Wie hoch ist die zulässige Höchstgeschwindigkeit innerorts für alle Kraftfahrzeuge, wenn nichts anderes angeordnet ist?',50,'km/h',
 'Innerhalb geschlossener Ortschaften gilt 50 km/h (§ 3 Abs. 3 StVO).');
N('verh','G',3,'Wie schnell darf ein Pkw außerorts (nicht auf Autobahnen) höchstens fahren, wenn nichts anderes angeordnet ist?',100,'km/h',
 'Außerorts gilt für Pkw 100 km/h (§ 3 Abs. 3 StVO).');
F('verh','G',4,'Wann müssen Sie auf Autobahnen und Außerortsstraßen mit mindestens zwei Fahrstreifen je Richtung eine Rettungsgasse bilden?',
 ['Sobald Fahrzeuge mit Schrittgeschwindigkeit fahren oder sich die Fahrzeuge im Stillstand befinden','Erst wenn ich ein Martinshorn höre','Zwischen dem äußerst linken und dem unmittelbar rechts daneben liegenden Fahrstreifen'],'02',
 'Die Rettungsgasse muss bereits bei stockendem Verkehr gebildet werden – zwischen dem linken und dem rechts daneben liegenden Fahrstreifen (§ 11 Abs. 2 StVO).');
F('verh','G',3,'Ein Fahrstreifen endet. Wie verhalten Sie sich beim „Reißverschlussverfahren“?',
 ['Ich wechsle unmittelbar vor Beginn der Verengung abwechselnd mit dem Nachbarstreifen','Ich wechsle möglichst früh, auch wenn noch viel Platz ist','Ich fahre auf dem durchgehenden Streifen dicht auf, damit niemand einfädeln kann'],'0',
 'Beim Reißverschlussverfahren wird unmittelbar vor der Engstelle abwechselnd eingefädelt (§ 7 Abs. 4 StVO).');
F('verh','G',4,'Sie nähern sich einem Fußgängerüberweg (Zebrastreifen). Was müssen Sie beachten?',
 ['Fußgängern, die erkennbar den Überweg benutzen wollen, das Überqueren ermöglichen','Nur mit mäßiger Geschwindigkeit heranfahren','Hupen, damit die Fußgänger warten'],'01',
 'Fußgänger haben am Fußgängerüberweg Vorrang. Heranfahren nur mit mäßiger Geschwindigkeit, wenn nötig warten (§ 26 Abs. 1 StVO).');
F('verh','G',3,'Wo ist das Halten verboten?',
 ['Auf Fußgängerüberwegen und bis zu 5 m davor','An engen und unübersichtlichen Straßenstellen','Auf einem ausgeschilderten Parkplatz'],'01',
 'Halteverbote nach § 12 Abs. 1 StVO gelten u. a. an engen und unübersichtlichen Stellen und bis zu 5 m vor Fußgängerüberwegen.');
F('verh','G',3,'Wo ist das Parken verboten?',
 ['Vor Grundstückseinfahrten und -ausfahrten','Bis zu 5 m vor und hinter Kreuzungen und Einmündungen (gemessen von den Schnittpunkten der Fahrbahnkanten)','Auf dem rechten Seitenstreifen einer Landstraße, wenn er dafür ausreichend befestigt ist'],'01',
 'Parkverbote nach § 12 Abs. 3 StVO. Ist ein baulicher Radweg vorhanden, gilt vor Kreuzungen sogar 8 m.');
N('verh','G',3,'Bis zu wie vielen Metern vor und hinter einem Haltestellenschild für Busse ist das Parken verboten?',15,'m',
 'Vor und hinter Haltestellenschildern (Zeichen 224) ist das Parken jeweils bis zu 15 m verboten (§ 12 Abs. 3 StVO).');
F('verh','G',3,'Wann dürfen Sie das Warnblinklicht einschalten?',
 ['Wenn mein Fahrzeug liegen geblieben ist','Wenn ich mich einem Stauende nähere','Wenn ich kurz in zweiter Reihe parke'],'01',
 'Warnblinklicht ist für liegen gebliebene oder abgeschleppte Fahrzeuge und zur Warnung vor Gefahren, z. B. vor einem Stau, gedacht (§ 16 Abs. 2 StVO).');
F('verh','G',3,'Wie weit stellen Sie auf der Autobahn das Warndreieck hinter einem liegen gebliebenen Fahrzeug auf?',
 ['Etwa 200 m','Etwa 50 m','Direkt hinter das Fahrzeug'],'0',
 'Faustregel: innerorts etwa 50 m, auf Landstraßen etwa 100 m, auf Autobahnen etwa 200 m. Dabei Warnweste tragen.');
F('verh','G',4,'Sie kommen als Erste an eine Unfallstelle. Was tun Sie?',
 ['Die Unfallstelle absichern','Erste Hilfe leisten und den Notruf 112 wählen','Weiterfahren, weil sich bestimmt schon jemand kümmert'],'01',
 'Absichern, Notruf, Erste Hilfe – unterlassene Hilfeleistung ist strafbar (§ 323c StGB).');
F('verh','G',4,'Sie waren an einem Unfall beteiligt. Was müssen Sie tun?',
 ['Sofort anhalten','Den Verkehr sichern und bei geringfügigem Schaden unverzüglich beiseitefahren','Weiterfahren, wenn an meinem Fahrzeug kein Schaden ist'],'01',
 'Unfallbeteiligte müssen anhalten, sichern und Feststellungen ermöglichen (§ 34 StVO). Unerlaubtes Entfernen ist eine Straftat (§ 142 StGB).');
F('verh','G',4,'Wann ist das Überholen verboten?',
 ['Bei unklarer Verkehrslage','Wenn der Gegenverkehr gefährdet oder behindert werden könnte','Wenn ich wesentlich schneller fahre als der Überholte und die Strecke frei ist'],'01',
 'Überholen ist u. a. bei unklarer Verkehrslage und bei möglicher Gefährdung des Gegenverkehrs verboten (§ 5 Abs. 2 und 3 StVO).');
F('verh','G',4,'Wann dürfen bzw. müssen Sie rechts überholen?',
 ['Wenn der Vorausfahrende links abbiegen will und sich eingeordnet hat','Schienenfahrzeuge werden in der Regel rechts überholt','Auf der Autobahn, wenn links jemand zu langsam fährt'],'01',
 'Rechts überholt werden Linksabbieger, die sich eingeordnet haben, und Schienenfahrzeuge (§ 5 Abs. 7 StVO). Auf der Autobahn ist Rechtsüberholen verboten.');
F('verh','G',3,'Wann dürfen Sie hupen (Schallzeichen)?',
 ['Außerorts, um ein Überholen anzukündigen','Wenn ich mich oder andere gefährdet sehe','Um Bekannte zu grüßen'],'01',
 'Schallzeichen nur außerorts zum Ankündigen des Überholens oder bei Gefahr (§ 16 Abs. 1 StVO).');
F('verh','G',3,'Die Ampel springt von Grün auf Gelb. Sie könnten noch gefahrlos anhalten. Was tun Sie?',
 ['Ich halte vor der Kreuzung an','Ich beschleunige, um noch durchzukommen','Ich fahre weiter, weil Gelb noch erlaubt'],'0',
 'Gelb ordnet an: vor der Kreuzung auf das nächste Zeichen warten (§ 37 Abs. 2 StVO). Nur wer nicht mehr sicher halten kann, darf weiterfahren.');
F('verh','G',4,'Sie wollen den Fahrstreifen wechseln. Was ist richtig?',
 ['Rechtzeitig blinken','In den Spiegel schauen und einen Schulterblick machen','Eine Gefährdung anderer muss ausgeschlossen sein'],'012',
 'Fahrstreifenwechsel nur, wenn eine Gefährdung anderer ausgeschlossen ist (§ 7 Abs. 5 StVO).');
F('verh','G',3,'Wann müssen Sie tagsüber mit Abblendlicht fahren?',
 ['Wenn Nebel, Schneefall oder Regen die Sicht erheblich behindern','Bei Dämmerung','Bei strahlendem Sonnenschein auf der Autobahn ist es vorgeschrieben'],'01',
 'Bei erheblicher Sichtbehinderung und Dämmerung muss Abblendlicht eingeschaltet werden (§ 17 StVO). Tagfahrlicht reicht dann nicht.');
F('verh','G',4,'Was gilt für die Nutzung des Handys beim Fahren?',
 ['Telefonieren mit Freisprecheinrichtung ist erlaubt, wenn ich das Handy dafür nicht in die Hand nehme','An einer roten Ampel darf ich das Handy kurz in die Hand nehmen','Bei abgeschaltetem Motor durch die Start-Stopp-Automatik darf ich das Handy benutzen'],'0',
 'Elektronische Geräte dürfen nur ohne Aufnehmen oder Halten genutzt werden. Erlaubt ist das Halten nur, wenn das Fahrzeug steht und der Motor vollständig ausgeschaltet ist – eine Start-Stopp-Abschaltung zählt nicht (§ 23 Abs. 1a und 1b StVO).');
F('verh','G',3,'Sie wollen am rechten Fahrbahnrand anfahren. Was müssen Sie beachten?',
 ['Blinker setzen','Eine Gefährdung des fließenden Verkehrs muss ausgeschlossen sein','Der fließende Verkehr muss mir Platz machen'],'01',
 'Wer vom Fahrbahnrand anfährt, muss sich so verhalten, dass eine Gefährdung anderer ausgeschlossen ist (§ 10 StVO).');
F('verh','G',4,'Sie fahren rückwärts aus einer Parklücke. Was gilt?',
 ['Eine Gefährdung anderer muss ausgeschlossen sein','Ich lasse mich notfalls einweisen','Fußgänger müssen auf mich warten'],'01',
 'Beim Rückwärtsfahren muss eine Gefährdung anderer ausgeschlossen sein; wenn nötig lassen Sie sich einweisen (§ 9 Abs. 5 StVO).');
F('verh','G',4,'Ein Einsatzfahrzeug nähert sich mit Blaulicht und Martinshorn. Wie verhalten Sie sich?',
 ['Ich mache sofort freie Bahn','Ich fahre notfalls auf den Gehweg, wenn das gefahrlos möglich ist','Ich bremse sofort stark, egal wo ich bin'],'01',
 'Blaues Blinklicht zusammen mit Einsatzhorn bedeutet: sofort freie Bahn schaffen (§ 38 Abs. 1 StVO). Dabei andere nicht gefährden.');
F('verh','G',3,'Auf einer Fahrbahn innerorts gibt es mehrere markierte Fahrstreifen in einer Richtung. Was gilt für Pkw?',
 ['Ich darf den Fahrstreifen frei wählen','Ich darf rechts schneller fahren als links','Ich muss immer den rechten Fahrstreifen benutzen'],'01',
 'Innerorts dürfen Kfz bis 3,5 t auf Fahrbahnen mit mehreren markierten Fahrstreifen den Fahrstreifen frei wählen und rechts schneller fahren (§ 7 Abs. 3 StVO).');
F('verh','G',3,'Sie halten in einer Einbahnstraße. Was ist erlaubt?',
 ['Halten und Parken auf der rechten Seite','Halten und Parken auf der linken Seite','Halten in zweiter Reihe'],'01',
 'In Einbahnstraßen darf rechts und links gehalten und geparkt werden (§ 12 Abs. 4 StVO).');
F('verh','G',4,'Ein Fahrzeug will Sie überholen. Was gilt für Sie?',
 ['Ich darf meine Geschwindigkeit nicht erhöhen','Ich fahre möglichst weit rechts','Ich beschleunige, damit der Überholvorgang schneller vorbei ist'],'01',
 'Wer überholt wird, darf seine Geschwindigkeit nicht erhöhen (§ 5 Abs. 6 StVO).');

/* ===== Vorfahrt und Vorrang (Grundstoff) ===== */
F('vorf','G',5,'Sie (rot) wollen geradeaus fahren. Wie verhalten Sie sich?',
 ['Ich muss das blaue Fahrzeug zuerst fahren lassen','Ich darf vor dem blauen Fahrzeug fahren'],'0',
 'Ohne Verkehrszeichen gilt „rechts vor links“ (§ 8 Abs. 1 StVO). Das blaue Fahrzeug kommt von rechts.',
 {k:[['S','rot','S'],['E','blau','S']]});
F('vorf','G',5,'Sie (rot) wollen geradeaus fahren. Wie verhalten Sie sich?',
 ['Ich darf vor dem blauen Fahrzeug fahren','Ich muss das blaue Fahrzeug zuerst fahren lassen'],'0',
 'Zeichen 301 gibt Ihnen Vorfahrt an dieser Kreuzung. Das blaue Fahrzeug muss warten, obwohl es von rechts kommt.',
 {k:[['S','rot','S'],['E','blau','S']],s:{S:'301',E:'205'}});
F('vorf','G',5,'Sie (rot) wollen links abbiegen. Wie verhalten Sie sich?',
 ['Ich lasse das entgegenkommende blaue Fahrzeug zuerst fahren','Ich darf vor dem blauen Fahrzeug abbiegen'],'0',
 'Linksabbieger müssen entgegenkommende Fahrzeuge durchfahren lassen (§ 9 Abs. 3 StVO).',
 {k:[['S','rot','L'],['N','blau','S']]});
F('vorf','G',5,'Sie (rot) wollen geradeaus fahren. In welcher Reihenfolge fahren die Fahrzeuge?',
 ['Blau – Rot (ich) – Gelb','Gelb – Rot (ich) – Blau','Rot (ich) – Blau – Gelb'],'0',
 'Rechts vor links: Blau hat rechts niemanden und fährt zuerst. Danach fahren Sie, denn Gelb muss Sie (von rechts) durchlassen.',
 {k:[['S','rot','S'],['E','blau','S'],['W','gelb','S']]});
F('vorf','G',5,'Sie (rot) wollen geradeaus fahren. Wie verhalten Sie sich?',
 ['Ich muss das blaue Fahrzeug durchfahren lassen, obwohl es von links kommt','Ich darf vor dem blauen Fahrzeug fahren, weil es von links kommt'],'0',
 'Zeichen 205 „Vorfahrt gewähren!“: Sie müssen allen Fahrzeugen auf der Vorfahrtstraße Vorfahrt gewähren – von links und von rechts.',
 {k:[['S','rot','S'],['W','blau','S']],s:{S:'205',W:'306'}});
F('vorf','G',5,'Sie (rot) fahren auf der Vorfahrtstraße und wollen links abbiegen. In welcher Reihenfolge fahren die Fahrzeuge?',
 ['Blau – Rot (ich) – Gelb','Rot (ich) – Blau – Gelb','Gelb – Blau – Rot (ich)'],'0',
 'Auch auf der Vorfahrtstraße müssen Sie als Linksabbieger den Gegenverkehr (Blau) durchlassen. Gelb muss beiden Vorfahrt gewähren.',
 {k:[['S','rot','L'],['N','blau','S'],['W','gelb','S']],s:{S:'306',N:'306',W:'205'}});
F('vorf','G',5,'Sie (rot) wollen rechts abbiegen. Wie verhalten Sie sich?',
 ['Ich darf vor dem blauen Fahrzeug fahren','Ich muss das blaue Fahrzeug durchfahren lassen'],'0',
 'Das blaue Fahrzeug kommt von links und es gilt „rechts vor links“. Sie haben Vorfahrt.',
 {k:[['S','rot','R'],['W','blau','S']]});
F('vorf','G',5,'Sie (rot) wollen geradeaus fahren. Das grüne Fahrzeug will links abbiegen. Wer fährt zuerst?',
 ['Ich fahre zuerst','Das grüne Fahrzeug fährt zuerst'],'0',
 'Das grüne Fahrzeug kommt Ihnen entgegen und will links abbiegen – es muss Sie durchfahren lassen.',
 {k:[['S','rot','S'],['N','grün','L']]});
F('vorf','G',5,'Sie (rot) wollen geradeaus fahren. Wie verhalten Sie sich?',
 ['Ich halte an der Haltlinie an und lasse das blaue Fahrzeug durchfahren','Ich darf ohne anzuhalten fahren, wenn ich niemanden sehe','Ich muss nur anhalten, wenn ein Fahrzeug kommt'],'0',
 'Zeichen 206: Sie müssen immer anhalten – auch wenn frei ist – und Vorfahrt gewähren.',
 {k:[['S','rot','S'],['E','blau','S']],s:{S:'206',E:'306'}});
F('vorf','G',5,'Sie kommen aus einem Feldweg und wollen auf eine Landstraße einbiegen. Ein Fahrzeug nähert sich von links. Wer hat Vorfahrt?',
 ['Das Fahrzeug auf der Landstraße','Ich, weil ich von rechts komme'],'0',
 'Wer aus einem Feld- oder Waldweg auf eine andere Straße kommt, muss Vorfahrt gewähren (§ 8 Abs. 1 StVO).');
F('vorf','G',5,'Sie fahren über einen abgesenkten Bordstein auf die Fahrbahn. Was gilt?',
 ['Ich muss den Verkehr auf der Fahrbahn durchlassen','Eine Gefährdung anderer muss ausgeschlossen sein','Es gilt rechts vor links'],'01',
 'Wer über einen abgesenkten Bordstein einfährt, hat sich so zu verhalten, dass eine Gefährdung anderer ausgeschlossen ist (§ 10 StVO).');
F('vorf','G',5,'Sie fahren in einen Kreisverkehr mit den Zeichen 215 und 205 ein. Was ist richtig?',
 ['Fahrzeuge im Kreisverkehr haben Vorfahrt','Beim Einfahren darf ich nicht blinken','Beim Ausfahren muss ich blinken'],'012',
 'Zeichen 205 regelt die Vorfahrt der Fahrzeuge im Kreis. Blinken beim Einfahren ist unzulässig, beim Ausfahren Pflicht (§ 9a StVO).','vz:215');
F('vorf','G',5,'Die Ampel an einer Kreuzung ist ausgefallen. Was gilt?',
 ['Die aufgestellten Vorfahrtzeichen','Rechts vor links – auch wenn Vorfahrtzeichen vorhanden sind','Wer zuerst kommt, fährt zuerst'],'0',
 'Ohne Lichtzeichen gelten die Verkehrszeichen. Nur wenn keine vorhanden sind, gilt rechts vor links.');
F('vorf','G',5,'In welcher Rangfolge gelten Regelungen im Straßenverkehr?',
 ['Polizeibeamte vor Ampeln vor Verkehrszeichen vor allgemeinen Regeln','Verkehrszeichen vor Ampeln vor Polizeibeamten','Allgemeine Regeln vor Verkehrszeichen'],'0',
 'Weisungen der Polizei gehen allen anderen Anordnungen vor, Lichtzeichen gehen Vorrangregeln und Vorrang regelnden Verkehrszeichen vor (§ 36, § 37 StVO).');
F('vorf','G',5,'Sie biegen rechts ab. Fußgänger überqueren die Straße, in die Sie einbiegen. Was gilt?',
 ['Ich muss die Fußgänger durchlassen','Ich habe Vorrang, weil ich auf der Fahrbahn bin'],'0',
 'Beim Abbiegen ist auf Fußgänger besondere Rücksicht zu nehmen; wenn nötig, müssen Sie warten (§ 9 Abs. 3 StVO).');
F('vorf','G',5,'Sie wollen links abbiegen. Eine Straßenbahn nähert sich von hinten in gleicher Richtung. Was gilt?',
 ['Ich lasse die Straßenbahn vorbeifahren','Ich darf vor der Straßenbahn abbiegen, weil ich zuerst da war'],'0',
 'Wer abbiegen will, muss Schienenfahrzeuge in gleicher Richtung durchfahren lassen (§ 9 Abs. 1 StVO).');
F('vorf','G',5,'An einer Engstelle steht Zeichen 208 für Ihre Richtung. Was bedeutet das?',
 ['Ich muss dem Gegenverkehr Vorrang gewähren','Ich habe Vorrang vor dem Gegenverkehr'],'0',
 'Zeichen 208: Dem Gegenverkehr Vorrang gewähren.','vz:208');
F('vorf','G',5,'Sie fahren aus einem Grundstück auf die Straße. Was gilt?',
 ['Ich muss mich so verhalten, dass eine Gefährdung anderer ausgeschlossen ist','Ich lasse mich notfalls einweisen','Fahrzeuge auf der Straße müssen mich einfädeln lassen'],'01',
 'Beim Ausfahren aus Grundstücken muss eine Gefährdung anderer ausgeschlossen sein (§ 10 StVO).');

/* ===== Verkehrszeichen (Grundstoff) ===== */
F('vz','G',3,'Was bedeutet dieses Verkehrszeichen?',['Ich darf nicht schneller als 40 km/h fahren','Ich muss mindestens 40 km/h fahren','Die Beschränkung gilt nur bis zur nächsten Kreuzung'],'0',
 'Zeichen 274 begrenzt die Höchstgeschwindigkeit ab dem Zeichen. Es endet mit Zeichen 278/282, einer neuen Angabe oder hinter der Gefahrstelle.','vz:274');
F('vz','G',3,'Was gilt nach diesem Zeichen?',['Höchstens 30 km/h in der ganzen Zone','An Kreuzungen gilt in der Regel „rechts vor links“','Die Beschränkung endet an der nächsten Kreuzung'],'01',
 'In Tempo-30-Zonen gilt die Beschränkung bis zum Zonenende (Zeichen 274.2). Kreuzungen sind in der Regel nicht mit Vorfahrtzeichen geregelt.','vz:274.1');
F('vz','G',2,'Was bedeutet dieses Verkehrszeichen?',['Halten auf der Fahrbahn ist verboten','Kurzes Halten zum Ein- und Aussteigen ist erlaubt','Parken ist bis 3 Minuten erlaubt'],'0',
 'Zeichen 283 – absolutes Haltverbot: jedes Halten auf der Fahrbahn ist verboten.','vz:283');
F('vz','G',2,'Was bedeutet dieses Verkehrszeichen?',['Halten bis zu 3 Minuten ist erlaubt','Ein- und Aussteigen sowie Be- und Entladen dürfen länger dauern','Parken ist erlaubt'],'01',
 'Zeichen 286 – eingeschränktes Haltverbot: Halten länger als 3 Minuten verboten, außer zum Ein- oder Aussteigen und Be- oder Entladen.','vz:286');
F('vz','G',3,'Was gilt in diesem Bereich?',['Schrittgeschwindigkeit','Fußgänger dürfen die Straße in ganzer Breite benutzen','Parken ist nur auf gekennzeichneten Flächen erlaubt'],'012',
 'Zeichen 325.1 – verkehrsberuhigter Bereich: Schrittgeschwindigkeit, Fußgänger dürfen die ganze Straße nutzen, Kinderspiele sind erlaubt.','vz:325.1');
F('vz','G',3,'Was müssen Sie bei diesem Zeichen tun?',['Vorfahrt gewähren','In jedem Fall anhalten','Notfalls warten'],'02',
 'Zeichen 205: Vorfahrt gewähren. Anhalten müssen Sie nur, wenn es nötig ist.','vz:205');
F('vz','G',3,'Was müssen Sie bei diesem Zeichen tun?',['An der Haltlinie anhalten, auch wenn die Kreuzung frei ist','Vorfahrt gewähren','Nur anhalten, wenn Fahrzeuge kommen'],'01',
 'Zeichen 206: Halt! Vorfahrt gewähren! Sie müssen immer anhalten.','vz:206');
F('vz','G',3,'Was bedeutet dieses Verkehrszeichen?',['Vorfahrt an allen folgenden Kreuzungen und Einmündungen','Vorfahrt nur an der nächsten Kreuzung','Ich muss Vorfahrt gewähren'],'0',
 'Zeichen 306 – Vorfahrtstraße: Vorfahrt bis zum Ende der Vorfahrtstraße (Zeichen 307) bzw. bis zu Zeichen 205/206.','vz:306');
F('vz','G',3,'Was bedeutet dieses Verkehrszeichen?',['Vorfahrt nur an der nächsten Kreuzung oder Einmündung','Vorfahrt an allen folgenden Kreuzungen','Gefahrstelle'],'0',
 'Zeichen 301: Vorfahrt nur an der nächsten Kreuzung oder Einmündung.','vz:301');
F('vz','G',3,'Was bedeutet dieses Verkehrszeichen?',['An der nächsten Kreuzung oder Einmündung gilt rechts vor links','Ich habe an der nächsten Kreuzung Vorfahrt','Kreuzung mit Ampel'],'0',
 'Zeichen 102 warnt vor einer Kreuzung oder Einmündung mit Vorfahrt von rechts.','vz:102');
F('vz','G',2,'Was bedeutet dieses Verkehrszeichen?',['Verbot der Einfahrt','Verbot für Fahrzeuge aller Art','Einbahnstraße'],'0',
 'Zeichen 267: Einfahrt verboten – meist am Ende einer Einbahnstraße.','vz:267');
F('vz','G',2,'Was ist bei diesem Zeichen erlaubt?',['Ein Fahrrad schieben','Mit dem Pkw einfahren','Mit dem Motorrad fahren'],'0',
 'Zeichen 250 verbietet Fahrzeuge aller Art. Krafträder und Fahrräder dürfen geschoben werden.','vz:250');
F('vz','G',3,'Was bedeutet dieses Verkehrszeichen?',['Kraftfahrzeuge dürfen mehrspurige Kraftfahrzeuge nicht überholen','Motorräder ohne Beiwagen dürfen überholt werden','Überholen ist für alle Fahrzeuge verboten'],'01',
 'Zeichen 276: Überholverbot für Kraftfahrzeuge aller Art – Krafträder ohne Beiwagen und Fahrräder dürfen überholt werden.','vz:276');
F('vz','G',3,'Was bedeutet dieses Verkehrszeichen?',['Mehrspurige Kraftfahrzeuge dürfen einspurige Fahrzeuge (z. B. Fahrräder) nicht überholen','Fahrräder dürfen Pkw nicht überholen','Überholen ist hier für alle erlaubt'],'0',
 'Zeichen 277.1: Verbot des Überholens von einspurigen Fahrzeugen für mehrspurige Kfz und Krafträder mit Beiwagen.','vz:277.1');
F('vz','G',2,'Was bedeutet dieses Verkehrszeichen?',['Ende aller streckenbezogenen Geschwindigkeitsbeschränkungen und Überholverbote','Ende der Autobahn','Ende der Vorfahrtstraße'],'0',
 'Zeichen 282: Ende sämtlicher Streckenverbote.','vz:282');
F('vz','G',3,'Was gilt ab diesem Zeichen, wenn nichts anderes angeordnet ist?',['Höchstgeschwindigkeit 50 km/h','Ich befinde mich innerhalb einer geschlossenen Ortschaft','Höchstgeschwindigkeit 30 km/h'],'01',
 'Zeichen 310 (Ortstafel): Beginn der geschlossenen Ortschaft, es gilt 50 km/h.','vz:310');
F('vz','G',3,'Was gilt bei diesem Zeichen?',['Rechtsabbiegen bei Rot ist nach dem Anhalten erlaubt','Der Verkehr der freigegebenen Richtungen darf nicht behindert werden','Ich darf bei Rot ohne Anhalten abbiegen'],'01',
 'Grünpfeilschild (Zeichen 720): Erst an der Haltlinie anhalten, dann nur abbiegen, wenn Fußgänger und Fahrzeuge der freigegebenen Richtung nicht behindert oder gefährdet werden (§ 37 Abs. 2 StVO).','vz:720');
F('vz','G',3,'Was bedeutet dieses Verkehrszeichen?',['Gemeinsamer Geh- und Radweg','Radfahrende müssen auf Fußgänger Rücksicht nehmen','Kraftfahrzeuge dürfen den Weg benutzen'],'01',
 'Zeichen 240: gemeinsamer Geh- und Radweg. Radfahrende müssen auf Fußgänger Rücksicht nehmen.','vz:240');
F('vz','G',3,'Was gilt in einer Fahrradstraße?',['Andere Fahrzeuge nur, wenn ein Zusatzzeichen es erlaubt','Höchstens 30 km/h','Radfahrende dürfen nebeneinander fahren'],'012',
 'Zeichen 244.1: andere Fahrzeuge nur mit Zusatzzeichen, höchstens 30 km/h, Radfahrende dürfen nebeneinander fahren.','vz:244.1');
F('vz','G',3,'Was gilt nach diesem Zeichen für Kraftfahrzeuge?',['Ab dem Zeichen bis einschließlich Bahnübergang dürfen Kraftfahrzeuge nicht überholen','Ich muss mit einem Bahnübergang rechnen','Ich darf vor dem Bahnübergang schneller fahren'],'01',
 'Zeichen 151 kündigt einen Bahnübergang an. Ab hier gilt für Kraftfahrzeuge Überholverbot bis einschließlich Bahnübergang (§ 19 StVO).','vz:151');
F('vz','G',3,'Wann müssen Sie vor diesem Zeichen warten?',['Wenn sich ein Zug nähert','Wenn rotes Blinklicht leuchtet','Wenn sich die Schranken senken'],'012',
 'Zeichen 201 (Andreaskreuz): Schienenfahrzeuge haben Vorrang. Warten bei Zug, Blinklicht oder sich senkenden Schranken (§ 19 StVO).','vz:201');
F('vz','G',2,'Was bedeutet dieses Verkehrszeichen?',['Sackgasse – für Fahrzeuge keine Durchfahrt','Einbahnstraße','Parkplatz'],'0','Zeichen 357: Sackgasse.','vz:357');
F('vz','G',2,'Was bedeutet dieses Zusatzzeichen unter einem Verbotszeichen?',['Das Verbot gilt nicht für Anlieger','Nur Anlieger dürfen hier parken','Anlieger müssen hier halten'],'0',
 'Zusatzzeichen 1020-30 nimmt Anlieger vom Verbot aus.','vz:1020-30');
F('vz','G',3,'Welche Fahrzeuge dürfen bei diesem Zeichen auf dem Gehweg parken?',['Fahrzeuge bis 2,8 t zulässiger Gesamtmasse','Alle Fahrzeuge','Nur Motorräder'],'0',
 'Zeichen 315 erlaubt das Parken auf Gehwegen nur Fahrzeugen bis 2,8 t, in der gezeigten Aufstellung.','vz:315');
F('vz','G',3,'Was bedeutet dieses Verkehrszeichen?',['Eingeschränktes Haltverbot in der ganzen Zone','Halten bis 3 Minuten ist erlaubt','Absolutes Haltverbot nur am Zeichen'],'01',
 'Zeichen 290.1: Beginn einer Zone mit eingeschränktem Haltverbot. Es gilt auf allen öffentlichen Verkehrsflächen bis zum Zonenende.','vz:290.1');

/* ===== Umweltschutz (Grundstoff) ===== */
F('umw','G',3,'Wie fahren Sie umweltschonend?',['Früh hochschalten','Vorausschauend fahren und unnötiges Bremsen vermeiden','Den Motor im Stand warmlaufen lassen'],'01',
 'Niedrige Drehzahlen und gleichmäßiges Fahren sparen Kraftstoff. Warmlaufen im Stand ist verboten und schädlich (§ 30 StVO).');
F('umw','G',3,'Sie müssen an einer geschlossenen Bahnschranke länger warten. Was tun Sie?',['Den Motor abstellen','Den Motor laufen lassen, damit es schneller weitergeht','Hupen'],'0',
 'Unnötiges Laufenlassen des Motors ist verboten (§ 30 Abs. 1 StVO).');
F('umw','G',3,'Was erhöht den Kraftstoffverbrauch?',['Ein nicht benötigter Dachträger','Zu niedriger Reifendruck','Fahren mit niedriger Drehzahl'],'01',
 'Dachträger erhöhen den Luftwiderstand, zu niedriger Reifendruck den Rollwiderstand.');
F('umw','G',3,'Wie entsorgen Sie Altöl richtig?',['Bei einer Altöl-Annahmestelle oder beim Händler','In den Gully','Im Hausmüll'],'0',
 'Altöl ist Sondermüll. Ein Liter Öl kann bis zu einer Million Liter Trinkwasser verunreinigen.');
F('umw','G',3,'Warum sollten Sie Kurzstrecken mit dem Auto möglichst vermeiden?',['Der kalte Motor verbraucht besonders viel','Der Verschleiß ist bei kaltem Motor höher','Kurzstrecken schonen den Katalysator'],'01',
 'Ein kalter Motor verbraucht mehr und verschleißt stärker; der Katalysator arbeitet erst warm richtig.');
F('umw','G',3,'Was ist innerorts verboten?',['Unnützes Hin- und Herfahren, wenn andere dadurch belästigt werden','Fahren mit Abblendlicht','Fahren im höchstmöglichen Gang'],'0',
 'Bei der Benutzung von Fahrzeugen sind unnötiger Lärm und vermeidbare Abgasbelästigungen verboten (§ 30 Abs. 1 StVO).');
F('umw','G',3,'Sie rollen mit eingelegtem Gang auf eine rote Ampel zu. Was ist richtig?',['Die Schubabschaltung spart Kraftstoff','Im Leerlauf rollen spart mehr','Gas geben und dann stark bremsen spart Zeit und Kraftstoff'],'0',
 'Bei eingelegtem Gang und ohne Gas unterbricht die Schubabschaltung die Kraftstoffzufuhr.');
F('umw','G',3,'Was erhöht den Kraftstoffverbrauch spürbar?',['Klimaanlage','Unnötiges Gewicht im Kofferraum','Gleichmäßiges Fahren'],'01',
 'Zusätzliche Verbraucher und Gewicht kosten Energie.');

/* ===== Eignung und Befähigung von Kraftfahrern (Grundstoff) ===== */
F('eig','G',5,'Welche Alkoholgrenze gilt für Fahranfänger in der Probezeit und für Fahrende unter 21 Jahren?',['0,0 Promille – absolutes Alkoholverbot','0,3 Promille','0,5 Promille'],'0',
 'Für Fahranfänger in der Probezeit und vor Vollendung des 21. Lebensjahres gilt ein absolutes Alkoholverbot (§ 24c StVG).');
N('eig','G',4,'Ab wie viel Promille gilt man als absolut fahruntüchtig (Straftat, auch ohne Ausfallerscheinungen)?',1.1,'‰',
 'Ab 1,1 Promille gilt absolute Fahruntüchtigkeit. Ab 0,5 Promille liegt eine Ordnungswidrigkeit vor, ab 0,3 Promille mit Ausfallerscheinungen eine Straftat.');
F('eig','G',4,'Wie wird Alkohol im Körper abgebaut?',['Nur mit der Zeit, etwa 0,1 Promille pro Stunde','Kaffee beschleunigt den Abbau deutlich','Bewegung an frischer Luft baut Alkohol schnell ab'],'0',
 'Der Körper baut im Durchschnitt nur etwa 0,1 bis 0,2 Promille pro Stunde ab. Kein Mittel beschleunigt das.');
F('eig','G',4,'Sie haben am Abend viel Alkohol getrunken. Was müssen Sie am nächsten Morgen beachten?',['Ich kann noch Restalkohol im Blut haben','Nach dem Schlafen bin ich immer fahrtüchtig','Eine kalte Dusche macht mich fahrtüchtig'],'0',
 'Restalkohol ist eine häufige Unfallursache. Schlaf allein baut den Alkohol nicht schneller ab.');
F('eig','G',4,'Sie nehmen ein Medikament ein. Was ist richtig?',['Ich lese den Beipackzettel auf Hinweise zur Fahrtüchtigkeit','Ich frage im Zweifel Arzt oder Apotheke','Verschreibungspflichtige Medikamente beeinträchtigen nie die Fahrtüchtigkeit'],'01',
 'Viele Medikamente beeinträchtigen die Fahrtüchtigkeit – besonders in Verbindung mit Alkohol.');
F('eig','G',5,'Was gilt seit August 2024 für Cannabis am Steuer?',['Für Fahranfänger in der Probezeit und unter 21 Jahren gilt ein absolutes Cannabisverbot','Für alle anderen gilt ein Grenzwert von 3,5 ng/ml THC im Blutserum','Mischkonsum mit Alkohol ist erlaubt, wenn beide Werte niedrig sind'],'01',
 'THC-Grenzwert 3,5 ng/ml (§ 24a StVG). Für Fahranfänger und unter 21-Jährige gilt ein Cannabisverbot. Wer Cannabis konsumiert hat, darf zusätzlich keinen Alkohol trinken.');
N('eig','G',3,'Wie viele Jahre dauert die Probezeit nach dem ersten Erwerb einer Fahrerlaubnis?',2,'Jahre',
 'Die Probezeit dauert zwei Jahre. Nach der Anordnung eines Aufbauseminars verlängert sie sich auf vier Jahre (§ 2a StVG).');
F('eig','G',4,'Sie begehen in der Probezeit einen schwerwiegenden Verstoß (A-Verstoß). Welche Folgen hat das?',['Teilnahme an einem Aufbauseminar','Die Probezeit verlängert sich auf vier Jahre','Der Führerschein wird immer sofort für ein Jahr entzogen'],'01',
 'Ein A-Verstoß oder zwei B-Verstöße führen zur Anordnung eines Aufbauseminars und zur Verlängerung der Probezeit auf vier Jahre.');
F('eig','G',3,'Was gilt beim begleiteten Fahren ab 17?',['Ich darf nur mit einer eingetragenen Begleitperson fahren','Die Begleitperson muss mindestens 30 Jahre alt sein','Die Begleitperson darf auch während der Fahrt schlafen'],'01',
 'Die Begleitperson muss mindestens 30 Jahre alt sein, seit mindestens 5 Jahren die Klasse B besitzen und darf höchstens einen Punkt im Fahreignungsregister haben.');
F('eig','G',3,'In Ihrem Führerschein ist die Schlüsselzahl 01 eingetragen. Was bedeutet das?',['Ich muss beim Fahren eine Brille oder Kontaktlinsen tragen','Ich darf nur tagsüber fahren','Ich darf nur Automatik fahren'],'0',
 'Schlüsselzahl 01 = Sehhilfe erforderlich. Automatik ist Schlüsselzahl 78.');
F('eig','G',4,'Sie sind sehr verärgert. Wie wirkt sich das auf Ihr Fahren aus?',['Ich fahre möglicherweise aggressiver','Ich bin weniger aufmerksam','Ärger macht mich zu einem besonders sicheren Fahrer'],'01',
 'Starke Gefühle mindern die Aufmerksamkeit und verleiten zu riskantem Fahren.');
F('eig','G',4,'Ihre Mitfahrer drängen Sie, schneller zu fahren. Wie verhalten Sie sich?',['Ich lasse mich nicht unter Druck setzen','Ich fahre schneller, damit es keinen Streit gibt','Ich zeige, was das Auto kann'],'0',
 'Sie tragen die Verantwortung als Fahrer. Gruppendruck ist eine häufige Ursache von Unfällen junger Fahrer.');

/* ===== Zusatzstoff Klasse B ===== */
F('gef','B',5,'Im Radio wird ein Falschfahrer auf Ihrer Autobahn gemeldet. Wie verhalten Sie sich?',['Äußerst rechts fahren','Nicht überholen','Geschwindigkeit verringern und Abstand vergrößern'],'012',
 'Bei einer Falschfahrer-Meldung: rechts fahren, nicht überholen, langsamer fahren, Abstand halten, ggf. auf den nächsten Parkplatz.');
F('gef','B',4,'Wo müssen Sie auf der Autobahn besonders mit Seitenwind rechnen?',['Auf Brücken','In Waldschneisen','In Tunneln'],'01',
 'An Brücken, Waldschneisen und beim Ausfahren aus Tunneln oder Einschnitten treten plötzliche Böen auf.');
F('gef','B',5,'Ihr Anhänger beginnt zu pendeln. Wie reagieren Sie?',['Gas wegnehmen und bei gerader Fahrt vorsichtig bremsen','Gas geben, um das Gespann zu strecken','Kräftig gegenlenken'],'0',
 'Beim Pendeln: Gas weg, Lenkrad ruhig halten und bei gerader Stellung abbremsen. Beschleunigen verstärkt das Pendeln meist.');
F('gef','B',5,'Hinter einer Kuppe auf der Autobahn steht ein Stau. Was tun Sie?',['Warnblinklicht einschalten','Abstand halten','Auf den Seitenstreifen ausweichen und weiterfahren'],'01',
 'Bei Annäherung an einen Stau darf Warnblinklicht zur Warnung des nachfolgenden Verkehrs eingeschaltet werden. Seitenstreifen nicht benutzen.');
F('gef','B',4,'Sie haben Ihr Fahrzeug schwer beladen. Wie ändert sich das Fahrverhalten?',['Der Bremsweg wird länger','Das Fahrzeug reagiert träger in Kurven','Das Fahrzeug beschleunigt besser'],'01',
 'Mehr Masse bedeutet längere Bremswege und trägeres Fahrverhalten.');
F('verh','B',4,'Sie fahren auf die Autobahn auf. Was ist richtig?',['Der Verkehr auf der durchgehenden Fahrbahn hat Vorfahrt','Ich beschleunige auf dem Einfädelungsstreifen auf eine angepasste Geschwindigkeit','Der Verkehr auf der Autobahn muss mich einfädeln lassen'],'01',
 'Auf Autobahnen hat der Verkehr auf der durchgehenden Fahrbahn Vorfahrt (§ 18 Abs. 3 StVO).');
F('verh','B',4,'Was ist auf der Autobahn verboten?',['Wenden','Rückwärtsfahren','Halten auf dem Seitenstreifen ohne Notfall'],'012',
 'Wenden, Rückwärtsfahren und Halten (außer im Notfall) sind auf Autobahnen verboten (§ 18 StVO).');
N('verh','B',3,'Welche Richtgeschwindigkeit gilt auf Autobahnen?',130,'km/h',
 'Die Autobahn-Richtgeschwindigkeits-Verordnung empfiehlt 130 km/h, auch bei günstigen Bedingungen.');
N('verh','B',3,'Wie schnell darf ein Pkw mit Anhänger (ohne Tempo-100-Zulassung) außerorts höchstens fahren?',80,'km/h',
 'Pkw mit Anhänger: außerorts und auf Autobahnen 80 km/h; mit Tempo-100-Zulassung auf Autobahnen 100 km/h.');
F('verh','B',4,'Ihr Fahrzeug hat auf der Autobahn eine Panne. Was tun Sie?',['Warnweste anziehen','Mit allen Insassen hinter die Schutzplanke gehen','Warndreieck in etwa 200 m Entfernung aufstellen'],'012',
 'Erst Warnblinklicht und Warnweste, dann Insassen hinter die Schutzplanke bringen, dann das Warndreieck aufstellen.');
F('verh','B',4,'Auf dem linken Fahrstreifen der Autobahn bildet sich eine Fahrzeugschlange, die höchstens 60 km/h fährt. Was gilt für Sie auf dem rechten Fahrstreifen?',['Ich darf mit geringfügig höherer Geschwindigkeit und äußerster Vorsicht rechts vorbeifahren','Ich darf mit beliebiger Geschwindigkeit rechts vorbeifahren','Ich darf nicht rechts vorbeifahren'],'0',
 'Fahren links Fahrzeugschlangen mit höchstens 60 km/h, darf rechts mit geringfügig höherer Geschwindigkeit (Richtwert: höchstens 20 km/h schneller) und äußerster Vorsicht vorbeigefahren werden (§ 7 Abs. 2a StVO).');
F('verh','B',4,'Sie haben die gewünschte Autobahnausfahrt verpasst. Was tun Sie?',['Ich fahre bis zur nächsten Ausfahrt','Ich fahre auf dem Seitenstreifen zurück','Ich wende an der nächsten Lücke'],'0','Wenden und Rückwärtsfahren sind auf Autobahnen verboten.');
F('verh','B',3,'Welche Fahrzeuge dürfen Autobahnen benutzen?',['Kraftfahrzeuge mit einer bauartbedingten Höchstgeschwindigkeit von mehr als 60 km/h','Alle Kraftfahrzeuge','Fahrräder auf dem Seitenstreifen'],'0',
 'Autobahnen (Zeichen 330.1) und Kraftfahrstraßen dürfen nur von Kfz mit bauartbedingter Höchstgeschwindigkeit über 60 km/h benutzt werden.','vz:330.1');
F('verh','B',4,'Sie wollen ein liegen gebliebenes Fahrzeug abschleppen und befinden sich auf der Autobahn. Was gilt?',['Ich darf nur bis zur nächsten Ausfahrt abschleppen','Ich darf bis zum Ziel auf der Autobahn weiterfahren','Ich muss Warnblinklicht einschalten'],'02',
 'Beim Abschleppen auf der Autobahn muss diese an der nächsten Ausfahrt verlassen werden. Beide Fahrzeuge schalten Warnblinklicht ein (§ 15a StVO).');
F('betr','B',3,'Welche Dokumente müssen Sie beim Fahren mitführen?',['Führerschein','Zulassungsbescheinigung Teil I (Fahrzeugschein)','Zulassungsbescheinigung Teil II (Fahrzeugbrief)'],'01',
 'Mitzuführen sind Führerschein und Zulassungsbescheinigung Teil I. Teil II gehört nicht ins Auto.');
F('betr','B',3,'Was muss in einem Pkw mitgeführt werden?',['Warndreieck','Verbandkasten','Warnweste'],'012','Für Pkw sind Warndreieck, Verbandkasten und mindestens eine Warnweste vorgeschrieben.');
F('betr','B',3,'Wann muss ein Pkw zur Hauptuntersuchung (HU)?',['Erstmals 3 Jahre nach der Erstzulassung','Danach alle 2 Jahre','Jedes Jahr'],'01','Pkw: erste HU nach 36 Monaten, danach alle 24 Monate.');
F('betr','B',3,'Wer ist für die sichere Ladung verantwortlich?',['Der Fahrzeugführer','Auch derjenige, der belädt (z. B. Halter oder Verlader)','Allein der Beifahrer'],'01',
 'Fahrer und Verlader sind verantwortlich. Die Ladung muss so gesichert sein, dass sie auch bei Vollbremsung oder Ausweichen nicht verrutscht (§ 22 StVO).');
N('betr','B',3,'Ab wie vielen Metern, die Ladung nach hinten über die Rückstrahler hinausragt, muss sie kenntlich gemacht werden?',1,'m',
 'Ragt Ladung mehr als 1 m nach hinten hinaus, muss sie gekennzeichnet werden – z. B. mit einer hellroten Fahne von mind. 30 × 30 cm (§ 22 Abs. 4 StVO).');
F('betr','B',3,'Welche Anhänger dürfen Sie mit der Klasse B ziehen?',['Anhänger bis 750 kg zulässiger Gesamtmasse','Schwerere Anhänger, wenn die zulässige Gesamtmasse der Kombination 3.500 kg nicht übersteigt','Jeden Anhänger, egal wie schwer'],'01',
 'Klasse B: Anhänger bis 750 kg oder schwerer, wenn die Kombination höchstens 3,5 t wiegt. Darüber B96 oder BE.');
N('betr','B',3,'Bis zu welcher Körpergröße (in cm) müssen Kinder unter 12 Jahren in einer geeigneten Rückhalteeinrichtung (Kindersitz) gesichert werden?',150,'cm',
 'Kinder bis 12 Jahre, die kleiner als 150 cm sind, brauchen einen geeigneten Kindersitz (§ 21 Abs. 1a StVO).');
F('betr','B',4,'Sie wollen einen rückwärtsgerichteten Kindersitz auf den Beifahrersitz setzen. Was müssen Sie beachten?',['Der Beifahrer-Airbag muss deaktiviert sein','Das ist immer erlaubt','Der Sitz muss möglichst weit vorne stehen'],'0',
 'Ein auslösender Airbag kann das Kind im rückwärtsgerichteten Sitz schwer verletzen.');
F('betr','B',3,'Welche Reifen sind bei Glatteis, Schneeglätte, Schneematsch, Eis- oder Reifglätte vorgeschrieben?',['Reifen mit Alpine-Symbol (Bergpiktogramm mit Schneeflocke)','Reifen nur mit M+S-Kennzeichnung (ohne Alpine-Symbol) genügen','Sommerreifen mit mindestens 4 mm Profil'],'0',
 'Bei winterlichen Straßenverhältnissen gilt die situative Winterreifenpflicht. Seit 1. Oktober 2024 erfüllen nur noch Reifen mit Alpine-Symbol diese Pflicht.');
N('betr','B',3,'Wie tief muss die Profiltiefe von Pkw-Reifen gesetzlich mindestens sein?',1.6,'mm',
 'Gesetzlich mindestens 1,6 mm (§ 36 StVZO). Empfohlen sind für Sommerreifen 3 mm und für Winterreifen 4 mm.');
F('betr','B',3,'Was gilt für die Sicherheitsgurte?',['Alle Insassen müssen angeschnallt sein','Der Fahrer ist dafür verantwortlich, dass Kinder richtig gesichert sind','Auf kurzen Strecken innerorts muss man sich nicht anschnallen'],'01',
 'Gurtpflicht gilt für alle Sitzplätze (§ 21a StVO); für mitfahrende Kinder ist der Fahrer verantwortlich.');
F('tech','B',3,'Warum muss die Bremsflüssigkeit regelmäßig gewechselt werden?',['Sie nimmt Wasser auf, dadurch sinkt ihr Siedepunkt','Bei starkem Bremsen können sich Dampfblasen bilden','Sie verdunstet vollständig'],'01',
 'Bremsflüssigkeit ist hygroskopisch: Mit steigendem Wassergehalt sinkt der Siedepunkt, Dampfblasen können die Bremswirkung aufheben.');
F('tech','B',3,'Was bewirkt das Antiblockiersystem (ABS) bei einer Vollbremsung?',['Das Fahrzeug bleibt lenkbar','Die Räder blockieren nicht','Der Bremsweg wird immer kürzer'],'01',
 'ABS verhindert das Blockieren der Räder, das Fahrzeug bleibt lenkbar. Auf losem Untergrund kann der Bremsweg sogar länger werden.');
F('tech','B',4,'Während der Fahrt leuchtet die Öldruck-Kontrollleuchte auf. Was tun Sie?',['Sofort anhalten und den Motor abstellen','Weiterfahren bis zur nächsten Werkstatt','Den Ölstand prüfen'],'02',
 'Zu niedriger Öldruck kann den Motor in kurzer Zeit zerstören. Anhalten, Motor aus, Ölstand prüfen.');
F('tech','B',3,'Während der Fahrt leuchtet die Ladekontrollleuchte (Batterie) auf. Was kann die Ursache sein?',['Der Keilriemen (Antriebsriemen) ist gerissen','Die Lichtmaschine ist defekt','Der Tank ist fast leer'],'01','Die Batterie wird nicht mehr geladen – häufig wegen Antriebsriemen oder Lichtmaschine.');
F('tech','B',3,'Was ist beim Reifendruck richtig?',['Ich prüfe ihn bei kalten Reifen','Bei voller Beladung erhöhe ich den Druck nach Herstellerangabe','Zu niedriger Druck verringert den Verbrauch'],'01','Die Herstellerangaben (Tankdeckel, Türholm, Handbuch) gelten für kalte Reifen.');
F('tech','B',3,'Woran erkennen Sie defekte Stoßdämpfer?',['Das Fahrzeug schaukelt nach','Der Bremsweg wird länger','Der Motor springt schlecht an'],'01','Defekte Stoßdämpfer verringern die Bodenhaftung – längerer Bremsweg und schlechtere Kurvenlage.');
F('tech','B',3,'Ihr Kofferraum ist schwer beladen. Was stellen Sie ein?',['Die Leuchtweitenregulierung der Scheinwerfer','Den Reifendruck nach Herstellerangabe','Die Nebelschlussleuchte'],'01','Bei Beladung hinten leuchten die Scheinwerfer höher und blenden den Gegenverkehr.');
F('tech','B',3,'Was gilt beim Kühlsystem?',['Bei heißem Motor den Kühlerdeckel nicht öffnen','Den Kühlmittelstand bei kaltem Motor prüfen','Kühlflüssigkeit braucht nie Frostschutz'],'01','Unter Druck stehende, heiße Kühlflüssigkeit kann schwere Verbrühungen verursachen.');
F('tech','B',3,'Was bedeutet Rekuperation bei Elektro- und Hybridfahrzeugen?',['Beim Verzögern wird Energie zurückgewonnen und in die Batterie gespeist','Der Motor wird gekühlt','Die Batterie wird beim Laden gekühlt'],'0','Bei der Rekuperation arbeitet der Elektromotor als Generator.');
F('vz','B',3,'Was gilt bei diesem Zeichen?',['Kraftfahrstraße: nur Kraftfahrzeuge über 60 km/h bauartbedingt','Halten ist verboten','Wenden ist verboten'],'012',
 'Auf Kraftfahrstraßen (Zeichen 331.1) gelten u. a. Halteverbot auf der Fahrbahn und Wendeverbot (§ 18 StVO).','vz:331.1');
F('umw','B',3,'Was spart auf langen Autobahnfahrten am meisten Kraftstoff?',['Gleichmäßig mit mäßiger Geschwindigkeit fahren','Häufig stark beschleunigen und bremsen','Möglichst dicht auffahren, um Windschatten zu nutzen'],'0',
 'Der Luftwiderstand steigt quadratisch mit der Geschwindigkeit. Dichtes Auffahren ist gefährlich und verboten.');
