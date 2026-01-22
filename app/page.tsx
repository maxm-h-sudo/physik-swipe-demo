"use client";

import React, { useState } from "react";

type Snippet = {
  id: number;
  title: string;
  text: string;
  quarter: "Q1" | "Q2" | "Q3";
  liked?: boolean;
};

// ----------------------
// Alle 48 Snippets
// ----------------------
const snippetsData: Snippet[] = [
  // Q1
  {
    id: 1,
    title: "Elektrisches Feld – Einführung",
    text: "Das elektrische Feld ist ein unsichtbares Kraftfeld, das von Ladungen ausgeht. Es übt Kräfte auf andere geladene Teilchen aus. Die Feldstärke E gibt die Kraft pro Ladung an (E = F/q). Beispiel: Eine Probeladung wird im Feld einer geladenen Kugel abgestoßen. Grafik: Punktladung mit radialen Feldlinien.",
    quarter: "Q1",
  },
  {
    id: 2,
    title: "Elektrische Feldstärke im Radialfeld",
    text: "Im Radialfeld einer Punktladung hängt die Feldstärke E von der Ladung Q und dem Abstand r ab. Je größer r, desto kleiner E (E ~ Q/r²). Wichtige Formel: E(r) = (1/(4πε₀))·Q/r². Beispiel: Eine positiv geladene Metallkugel erzeugt dieses Radialfeld. Grafik: Kugel mit radialen Feldlinien.",
    quarter: "Q1",
  },
  {
    id: 3,
    title: "Coulombsches Gesetz – Herleitung über Feldstärke",
    text: "Das Coulombsche Gesetz beschreibt die Kraft F zwischen zwei Punktladungen. Über das Feld: Ladung Q₁ erzeugt E = k·Q₁/r², darauf wirkt Q₂ die Kraft F = Q₂·E. Formel: F = k·Q₁·Q₂/r² (k = 1/(4πε₀)). Beispiel: Zwei gleich geladene Kugeln stoßen sich ab. Grafik: Zwei Punktladungen mit Kraftpfeilen.",
    quarter: "Q1",
  },
  {
    id: 4,
    title: "Elektrisches Feld – homogenes Feld",
    text: "Ein homogenes Feld hat an allen Punkten die gleiche Feldstärke und parallele Feldlinien. Beispiel: In einem Plattenkondensator mit Spannung U und Plattenabstand d gilt E = U/d. Experiment: Öltröpfchen im Kondensator werden durch E senkrecht beschleunigt (Millikan-Versuch). Grafik: Zwei parallele Platten mit geraden Feldlinien dazwischen.",
    quarter: "Q1",
  },
  {
    id: 5,
    title: "Spannung und elektrisches Potential",
    text: "Das elektrische Potential V gibt die potenzielle Energie pro Ladung an. Die Spannung U zwischen zwei Punkten ist die Potentialdifferenz: U = V_B – V_A = W/q (Arbeit pro Ladung). Beispiel: Eine 9-V-Batterie erzeugt 9 V Unterschied zwischen Plus- und Minuspol. Grafik: Zwei Punkte A und B mit markierten Potentialen und Spannungspfeil.",
    quarter: "Q1",
  },
  {
    id: 6,
    title: "Äquipotentialflächen und Feldlinien",
    text: "Äquipotentialflächen verbinden Punkte gleichen Potentials. Sie verlaufen stets senkrecht zu den Feldlinien, auf ihnen wird keine Arbeit verrichtet. Beispiel: Um eine Punktladung sind die Äquipotentialflächen kugelförmig. Grafik: Punktladung mit radialen Feldlinien und markierten Kugelflächen (Äquipotentialen).",
    quarter: "Q1",
  },
  {
    id: 7,
    title: "Plattenkondensator",
    text: "Der Plattenkondensator besteht aus zwei parallelen Platten mit entgegengesetzter Ladung. Im Inneren ist das Feld homogen: E = σ/ε₀ (σ = Q/A Flächenladungsdichte) bzw. E = U/d (Spannung U, Abstand d). Die Kapazität ist C = ε₀·A/d. Beispiel: Hochspannungskondensator zur Energiespeicherung (Blitz). Grafik: Zwei Platten mit +Q und –Q, mit parallelen Feldlinien dazwischen.",
    quarter: "Q1",
  },
  {
    id: 8,
    title: "Magnetisches Feld – Einführung",
    text: "Ein Magnetfeld entsteht um Magnete und stromdurchflossene Leiter. Im Magnetfeld richten sich ferromagnetische Materialien (wie Eisenspäne oder Kompassnadeln) aus. Die magnetische Flussdichte B misst die Feldstärke (Einheit Tesla). Beispiel: Eine Kompassnadel zeigt die Richtung des Erdmagnetfelds an. Grafik: Hufeisenmagnet mit Feldlinien von Nord- zu Südpol.",
    quarter: "Q1",
  },
  {
    id: 9,
    title: "Magnetische Flussdichte B",
    text: "Die magnetische Flussdichte B gibt die Stärke und Richtung des Magnetfeldes an (Einheit Tesla). Sie zeigt an, wie stark das Feld in einem Gebiet ist. Beispiel: Ein stärkerer Magnet erzeugt engere (dichtere) Feldlinien. Grafik: Hufeisenmagnet mit eingezeichneten Feldlinien, die von Nord zum Südpol gehen und ihre Richtung angeben.",
    quarter: "Q1",
  },
  {
    id: 10,
    title: "Lorentzkraft",
    text: "Bewegt sich eine Ladung q mit Geschwindigkeit v in einem Magnetfeld B, erfährt sie die Lorentzkraft F = q·(v×B). Steht v senkrecht auf B, gilt F = q·v·B. Die Kraft steht senkrecht zu v und B und ändert so die Flugbahn der Ladung. Beispiel: Ein Elektronenstrahl im Fernsehbildschirm wird durch ein Magnetfeld abgelenkt. Grafik: Vektoren für v, B und die senkrechte Kraft F.",
    quarter: "Q1",
  },
  {
    id: 11,
    title: "Bewegung geladener Teilchen im Magnetfeld",
    text: "Bewegt sich ein geladenes Teilchen senkrecht zu einem homogenen B-Feld, durchläuft es eine Kreisbahn (Zentripetalkraft). Bewegt es sich schräg, ergibt sich eine Spiralbahn (Kreis + Parallelanteil). Formel: Bahnradien r = m·v/(q·B). Beispiel: Elektronen im Massenspektrometer kreisen im Feld. Grafik: Kreisbahn (und Spirale) eines Elektrons im Magnetfeld.",
    quarter: "Q1",
  },
  {
    id: 12,
    title: "Induktionsgesetz (Faraday)",
    text: "Ändert sich der magnetische Fluss Φ durch eine Leiterschleife, wird eine Spannung U_ind induziert. Faradaysches Gesetz: U_ind = –N·ΔΦ/Δt (N = Windungszahl). Beispiel: Bewegt man einen Magneten durch eine Spule, fließt kurzfristig Strom. Grafik: Spule mit hineingeschobenem Magneten und Induktionsspannungs-Pfeil.",
    quarter: "Q1",
  },
  {
    id: 13,
    title: "Lenzsche Regel",
    text: "Die Lenzsche Regel besagt: Der induzierte Strom ist so gerichtet, dass er der Ursache der Flussänderung entgegenwirkt. Beispiel: Bei Hineindrücken eines Magneten in eine Spule erzeugt der Strom ein Magnetfeld, das dem Magneten entgegenwirkt (Abstoßung). Grafik: Spule mit Magnet und Induktionsstrompfeil, der der Bewegung entgegengerichtet ist.",
    quarter: "Q1",
  },
  {
    id: 14,
    title: "Wechselspannung und Generator",
    text: "Dreht man eine Leiterschleife im Magnetfeld oder Magnet und Spule gegeneinander, ändert sich periodisch der magnetische Fluss – es entsteht Wechselspannung. Beispiel: Ein Fahrrad-Dynamo erzeugt Strom beim Drehen der Achse. Grafik: Rotierende Spule zwischen zwei Magnetpolen mit angezeigtem Wechselstrom-Pfeil.",
    quarter: "Q1",
  },
  {
    id: 15,
    title: "Selbstinduktion",
    text: "Ändert sich der Strom I in einer Spule, induziert sie in sich selbst eine Spannung (Selbstinduktionsspannung) und hemmt so die Stromänderung. Formel: U_L = –L·dI/dt (L = Induktivität der Spule). Beispiel: Beim Einschalten einer Spule steigt der Strom verzögert an. Grafik: Spule mit Strompfeil, der langsamer wächst.",
    quarter: "Q1",
  },
  {
    id: 16,
    title: "Transformator",
    text: "Ein Transformator besteht aus Primär- und Sekundärspule auf einem Eisenkern. An der Primärspule wird Wechselspannung U₁ angelegt, im Eisenkern ändert sich der Fluss. Das erzeugt in der Sekundärspule eine Spannung U₂. Verhältnis: U₂/U₁ = N₂/N₁ (Windungszahlen). Beispiel: Netztransformator wandelt 230 V auf 12 V um. Grafik: Zwei Spulen auf einem Eisenkern mit ein- und ausgehenden Spannungspfeilen.",
    quarter: "Q1",
  },
  {
    id: 17,
    title: "Verständnisfrage zu Induktion",
    text: "Ein stehender Magnet im Inneren einer Spule erzeugt keinen Strom, weil sich der magnetische Fluss Φ nicht ändert. Erst durch Bewegung des Magneten oder Änderung des Magnetfeldes ändert sich Φ und es entsteht Spannung (Faradaysches Gesetz). Grafik: Spule mit unbewegtem Magneten versus Bewegungspfeil beim Hineinschieben.",
    quarter: "Q1",
  },
  // Q2
  {
    id: 18,
    title: "Schwingung",
    text: "Eine Schwingung ist eine zeitlich wiederkehrende Auslenkung um eine Ruhelage. Kennzahlen sind Amplitude A, Periodendauer T und Frequenz f (f = 1/T). (Beispiel: Auslenkung eines Pendels.) Grafikidee: y(t)-Diagramm einer Sinusschwingung.",
    quarter: "Q2",
  },
  {
    id: 19,
    title: "Harmonische Schwingung",
    text: "Eine harmonische Schwingung hat konstante Amplitude und Frequenz und folgt einer Sinusfunktion. Die Rückstellkraft ist linear (Hooke’sches Gesetz). Formel: y(t) = A·sin(ωt+φ). (Beispiel: Kugel an Feder ohne Reibung.) Grafikidee: Sinuskurve mit Markierung der Phase.",
    quarter: "Q2",
  },
  {
    id: 20,
    title: "Federpendel",
    text: "Ein Federpendel besteht aus Masse m an Federkonstante D. Bei Auslenkung wirkt Rückstellkraft F = –D·x, sodass eine harmonische Schwingung entsteht. Schwingungsdauer: T = 2π·√(m/D). (Beispiel: Bungee-Jumping-Versuch.) Grafikidee: Masse an Feder, Federkraftpfeil.",
    quarter: "Q2",
  },
  {
    id: 21,
    title: "Fadenpendel",
    text: "Ein Fadenpendel besteht aus Masse m an einem Faden der Länge L. Bei kleinen Auslenkungen (≤10°) entsteht eine fast harmonische Schwingung. Periodendauer: T = 2π·√(L/g) (→ω=√(g/L)). (Beispiel: Pendeluhr.) Grafikidee: Skizze eines schwingenden Pendels mit Winkel φ.",
    quarter: "Q2",
  },
  {
    id: 22,
    title: "Flüssigkeitsschwingung (U-Rohr)",
    text: "Eine kleine Flüssigkeitssäule in einem U-Rohr schwingt wegen der Rückstellkraft durch Gewicht. Schwingungsdauer: T = 2π·√(l/(2g)) mit Länge l der Flüssigkeitssäule. (Experiment: Wassertank mit variabler Länge.) Grafikidee: U-förmiger Röhrenschnitt mit Wasseroberflächen.",
    quarter: "Q2",
  },
  {
    id: 23,
    title: "Gedämpfte Schwingung",
    text: "Ohne Reibung bleibt Amplitude konstant; mit Reibung nimmt sie ab. Bei schwacher Dämpfung fällt die Amplitude (und Energie) exponentiell mit der Zeit. Formel (Unterdämpfung): y(t)=A·e^(−βt)·cos(ω't). (Beispiel: Federpendel in Öl.) Grafikidee: Schwingung mit abklingender Einhüllender.",
    quarter: "Q2",
  },
  {
    id: 24,
    title: "Erzwungene Schwingung & Resonanz",
    text: "Externe periodische Kraft (Erregerfrequenz f_E) lässt ein schwingendes System auf f_E schwingen. Bei f_E≈Eigenfrequenz f_0 wird die Amplitude maximal (Resonanz). (Beispiel: Anschieben der Schaukel im Takt.) Grafikidee: Amplitudenverlauf in Abhängigkeit von f_E (Resonanzkurve).",
    quarter: "Q2",
  },
  {
    id: 25,
    title: "Welle",
    text: "Eine Welle ist die räumliche Ausbreitung einer Schwingung (ohne Materietransport). Kenngrößen sind Wellenlänge λ, Periode T oder Frequenz f sowie Ausbreitungsgeschwindigkeit v. Beziehung: v = λ·f. (Beispiel: Wasserwelle im Teich.) Grafikidee: Skizze einer Welle mit gekennzeichneten λ, A.",
    quarter: "Q2",
  },
  {
    id: 26,
    title: "Wellenarten",
    text: "Mechanische Wellen können longitudinal oder transversal sein. Longitudinalwellen (z.B. Schall) haben Teilchenauslenkung in Ausbreitungsrichtung, Transversalwellen (z.B. Seilwellen) senkrecht dazu. Elektromagnetische Wellen sind stets transversal und benötigen kein Medium. Grafikidee: Darstellungen von Luftteilchen bei Schall vs. Seilstücken bei Querwelle.",
    quarter: "Q2",
  },
  {
    id: 27,
    title: "Wellengleichung",
    text: "Die Grundgleichung aller Wellen: v = λ·f. Dabei ist v die Ausbreitungsgeschwindigkeit (z.B. c = 3·10^8 m/s für Licht), λ die Wellenlänge und f die Frequenz. (Beispiel: Tonhöhe und Schallgeschwindigkeit.) Grafikidee: Rechteckige Schwingung mit Pfeilen für λ und f.",
    quarter: "Q2",
  },
  {
    id: 28,
    title: "Überlagerung/Interferenz",
    text: "Treten zwei Wellen am Ort gleichzeitig auf, überlagern sich ihre Auslenkungen. Sind sie in Phase, verstärkt sich die Welle; in Gegenphase löschen sie sich aus. Bedingung für Maxima: Gangunterschied Δs = k·λ, für Minima Δs = (k+0,5)·λ. (Experiment: Doppelspalt.) Grafikidee: zwei Kreiswellen, grafisch addiert.",
    quarter: "Q2",
  },
  {
    id: 29,
    title: "Stehende Welle",
    text: "Wenn zwei gegenläufige Wellen gleicher Frequenz interferieren, entstehen stehende Wellen. Dabei bilden sich feste Knoten (Ruhelagen) und Schwingungsbäuche aus. Bedingung: Nur bestimmte Frequenzen (Eigenfrequenzen) erfüllen L = n·λ/2 (beide Enden fest) oder L = (2n−1)·λ/4 (fest-offen). (Beispiel: Gitarrensaite.) Grafikidee: Saite mit markierten Knoten und Bäuchen.",
    quarter: "Q2",
  },
  {
    id: 30,
    title: "Dopplereffekt",
    text: "Ändert sich die Relativbewegung von Schallquelle und Hörer, verschiebt sich die wahrgenommene Frequenz. Formeln (Schall): f' = f·((c)/(c ± v)) (Quelle bewegt). (Beispiel: Sirene vorbeifahrendes Auto.) Grafikidee: Quelle mit Schallwellen eingezeichnet und Pfeilen für Bewegungsrichtung.",
    quarter: "Q2",
  },
  {
    id: 31,
    title: "Schwebung (Beat)",
    text: "Überlagern sich zwei Wellen fast gleicher Frequenz f1, f2, ergibt sich Schwebung: Die resultierende Amplitude oszilliert mit der Schwebungsfrequenz f_S = |f1−f2|. (Beispiel: leicht verstimmte Musikinstrumente hören „Reibung“.) Grafikidee: Grafische Addition zweier Cosinusfunktionen mit leicht unterschiedlicher Frequenz; Hüllkurve erkennbar.",
    quarter: "Q2",
  },
  {
    id: 32,
    title: "Reflexion",
    text: "Eine Welle wirft sich an einer glatten Grenze wie ein Spiegel zurück. Dabei gilt das Reflexionsgesetz: Einfallswinkel α₁ = Ausfallswinkel α₂ (gemessen zur Lotrechten). (Beispiel: Reflexion von Wasserwellen an Damm.) Grafikidee: Wellenfronten und Einfall/Reflexion am geraden Hindernis.",
    quarter: "Q2",
  },
  {
    id: 33,
    title: "Brechung (Snelliussches Gesetz)",
    text: "Trifft eine Welle schräg auf die Grenze zweier Medien, ändert sich Richtung gemäß n₁·sinα₁ = n₂·sinα₂. Der Brechungsindex n = c₀/c (Verhältnis Lichtgeschwindigkeit Vakuum zu Medium). (Experiment: Laserstrahl durch Wasserbecher.) Grafikidee: Wellenfronten am Übergang mit unterschiedlich großen Abständen.",
    quarter: "Q2",
  },
  {
    id: 34,
    title: "Totale Innenreflexion",
    text: "Beim Übergang vom optisch dichteren in ein dünneres Medium tritt über dem Grenzwinkel αc keine Brechung mehr, sondern totale Reflexion auf. Bedingung: sinαc = n₂/n₁ (n₁>n₂). (Beispiel: Glasfaser.) Grafikidee: Strahl von Glas ins Luft mit kritischem Winkel (zeigt Totalreflexion).",
    quarter: "Q2",
  },
  {
    id: 35,
    title: "Elektromagnetische Welle",
    text: "Eine EM-Welle besteht aus gekoppelten schwingenden E- und B-Feldern und braucht kein Medium. Sie breitet sich im Vakuum mit Lichtgeschwindigkeit c₀≈3·10^8 m/s aus. Kennzeichen: transversal, alle Frequenzen (z.B. Licht, Radiowellen) erfüllen c = λ·f. (Beispiel: Sonnenlicht, WLAN). Grafikidee: Orthogonale E- und B-Felder einer Welle aufmalen.",
    quarter: "Q2",
  },

  // Q3
  {
    id: 36,
    title: "Elektron, Proton, Neutron – Eigenschaften",
    text: "Elektron, Proton und Neutron sind die Teilchen im Atom. Elektron: Ladung –1·e, Masse ≈9,11×10⁻³¹ kg, Spin ½. Proton: Ladung +1·e, Masse ≈1,67×10⁻²⁷ kg, Spin ½. Neutron: Ladung 0, Masse ≈1,68×10⁻²⁷ kg, Spin ½. Grafikvorschlag: Schematische Atomgrafik mit Kern (P+N) und umlaufenden Elektronen.",
    quarter: "Q3",
  },
  {
    id: 37,
    title: "Ladung, Masse, Spin – Übersicht",
    text: "Proton: Ladung +e, Masse ≈1,67×10⁻²⁷ kg, Spin ½. Elektron: Ladung –e, Masse ≈9,11×10⁻³¹ kg, Spin ½. Neutron: Ladung 0, Masse ≈1,68×10⁻²⁷ kg, Spin ½. Formel: Elementarladung e = 1,602×10⁻¹⁹ C. Grafikvorschlag: Übersichtliche Tabelle der Werte für Ladung, Masse und Spin.",
    quarter: "Q3",
  },
  {
    id: 38,
    title: "Ordnungszahl, Massenzahl, Isotope",
    text: "Ordnungszahl Z = Anzahl der Protonen im Kern. Massenzahl A = Protonen + Neutronen. Atome mit gleicher Z, aber unterschiedlicher Neutronenzahl heißen Isotope. Beispiel: Kohlenstoff-12 hat Z=6, 6 Protonen + 6 Neutronen (A=12). Grafikvorschlag: Atomschema von 12C und 14C, Kerne mit unterschiedlicher Neutronenzahl hervorheben.",
    quarter: "Q3",
  },
  {
    id: 39,
    title: "Rosinenkuchenmodell (Thomson)",
    text: "Nach J.J. Thomson (1904) sind Elektronen in einer gleichmäßig positiv geladenen Masse („Teig“) mit Gesamtladung +Ze eingebettet. Atome sind dabei insgesamt elektrisch neutral. Grafikvorschlag: Einfache Skizze einer positiven Kugel mit im Inneren verteilten Elektronen (als „Rosinen“).",
    quarter: "Q3",
  },
  {
    id: 40,
    title: "Kern-Hülle-Modell (Rutherford)",
    text: "Ernest Rutherford (1911) zeigte durch sein Goldfolien-Streuexperiment, dass Atome einen kleinen, positiv geladenen Kern enthalten. Im Kern befinden sich die Protonen (Z entspricht der Ordnungszahl) und meist Neutronen, umgeben von Elektronen in der Hülle. Atome sind neutral (Elektronenanzahl = Protonenzahl). Grafikvorschlag: Atommodell mit winzigem Kern und Elektronen, die weit außen kreisen.",
    quarter: "Q3",
  },
  {
    id: 41,
    title: "Bohrsches Atommodell",
    text: "Nach Bohr (1913) bewegt sich das Elektron nur auf festen Kreisbahnen (Schalen) mit diskreten Energien E_n. Wechselt ein Elektron zwischen Bahnen, wird ein Photon emittiert: h·f = E_n₂ – E_n₁. Formel: E_n = –13,6 eV/n² (Wasserstoff). Grafikvorschlag: Energiestufendiagramm mit Pfeilen für Photonenübergänge zwischen Schalen.",
    quarter: "Q3",
  },
  {
    id: 42,
    title: "Spektrallinien",
    text: "Elektronenübergänge nach dem Bohrschen Modell erzeugen scharfe Linienspektren. Jede Serie (Lyman, Balmer, Paschen…) gehört zu Übergängen auf ein bestimmtes Endniveau. Diese Spektrallinien sind charakteristisch für das jeweilige Element. Grafikvorschlag: Atomschema mit Elektronenübergängen und daneben farbige Spektrallinien (z. B. H-Spektrum).",
    quarter: "Q3",
  },
  {
    id: 43,
    title: "Balmer-Serie",
    text: "Die Balmer-Serie umfasst sichtbare Emissionslinien des Wasserstoffs für Übergänge von n≥3 → n=2. Formel: 1/λ ≈ R_H·(1/2² – 1/n²) (R_H = Rydberg-Konstante für H). Beispiel: Übergang n=3→2 ergibt rote Linie bei λ ≈656 nm. Grafikvorschlag: Schema der Energieniveaus mit Pfeilen für n=3→2, 4→2,… und zugehörige Linienfarben.",
    quarter: "Q3",
  },
  {
    id: 44,
    title: "Rydberg-Formel",
    text: "Verallgemeinerte Formel für Spektrallinienübergänge: 1/λ = R_∞·Z²·(1/n₁² – 1/n₂²) bei Wechsel n₂→n₁. R_∞ ist die Rydberg-Konstante (≈1,097·10⁷ m⁻¹), Z die Kernladungszahl. Beispiel: Für H (Z=1) ergibt sich damit jede Serienlinie (z.B. Balmer-Serienformel als Spezialfall). Grafikvorschlag: Gitter- oder Linienspektrum mit hervorgehobenen Linien des Wasserstoffs.",
    quarter: "Q3",
  },
  {
    id: 45,
    title: "Franck-Hertz-Versuch",
    text: "Der Franck-Hertz-Versuch (1914) zeigte diskrete Anregungsenergien in Atomen. Elektronen werden in Quecksilberdampf beschleunigt, bei bestimmten Spannungen (jeweils ≈4,9 eV) stoßen sie elastisch, darüber verlieren sie Energie, was in Stromminima sichtbar wird. Das bestätigt quantisierte Zustände. Grafikvorschlag: Diagramm der Strom-Spannungs-Kurve mit periodischen Maxima/Minima bei 4,9 eV-Abständen.",
    quarter: "Q3",
  },
  {
    id: 46,
    title: "Elektronenbeugung",
    text: "Elektronen verhalten sich wellenartig (Materiewellen). Nach de Broglie hat Teilchenimpuls p die Wellenlänge λ = h/p. Davisson und Germer zeigten 1927 an einem Nickel-Kristall Interferenz mit Elektronen, die zur de-Broglie-Theorie passen. Grafikvorschlag: Skizze eines Elektronenstrahls, der an einem Kristall gebeugt wird, mit Interferenzmaxima.",
    quarter: "Q3",
  },
  {
    id: 47,
    title: "Orbitalmodell und Schalen",
    text: "Im modernen Atommodell (Schrödinger) werden Elektronen durch Wellenfunktionen beschrieben. Sie besetzen Orbitale (Wahrscheinlichkeitswolken) mit diskreten Energien. Orbitale sind durch Quantenzahlen (n, l, m) charakterisiert; in jedem Orbital können maximal 2 Elektronen mit entgegengesetztem Spin sitzen. Grafikvorschlag: Darstellung von einfachen Orbitalformen (z. B. Kugelwolke für s-Orbital und Hantelform für p-Orbital).",
    quarter: "Q3",
  },
  {
    id: 48,
    title: "Verständnisfragen zu Atommodellen",
    text: "Beispiele für Verständnisfragen: Was kennzeichnet die Atommodelle von Thomson, Rutherford und Bohr? Wie entstehen die verschiedenen Spektrallinien und was sagen sie aus? Worin unterscheiden sich Ordnungszahl und Massenzahl? Grafikvorschlag: Stilisiertes Atom oder Periodensystem mit einem großen Fragezeichen.",
    quarter: "Q3",
  },
];

export default function HomePage() {
  const [filter, setFilter] = useState<"All" | "Q1" | "Q2" | "Q3" | "Liked">(
    "All"
  );
  const [snippets, setSnippets] = useState<Snippet[]>(snippetsData);

  const filteredSnippets = snippets.filter((s) => {
    if (filter === "All") return true;
    if (filter === "Liked") return s.liked;
    return s.quarter === filter;
  });

  const toggleLike = (id: number) => {
    setSnippets((prev) =>
      prev.map((s) => (s.id === id ? { ...s, liked: !s.liked } : s))
    );
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        overflowY: "scroll",
        scrollSnapType: "y mandatory",
      }}
    >
      {/* Filter-Leiste oben */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "12px",
          padding: "12px",
          position: "sticky",
          top: 0,
          background: "#fff",
          zIndex: 10,
          fontWeight: "bold",
          color: "#222",
          fontSize: "1em",
        }}
      >
        {["All", "Q1", "Q2", "Q3", "Liked"].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            style={{
              padding: "5px 12px",
              borderRadius: "12px",
              cursor: "pointer",
              color: "#222",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Karten */}
      {filteredSnippets.map((s) => (
        <div
          key={s.id}
          style={{
            width: "100%",
            height: "100vh",
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "center",
            scrollSnapAlign: "start",
            padding: "69px 20px 20px 20px",
            boxSizing: "border-box",
            borderBottom: "5px solid #fff",
          }}
        >
          {/* Überschrift */}
          <h1
            style={{
              fontSize: "1.62em", // 10% kleiner
              textAlign: "center",
              marginBottom: "8px",
              maxWidth: "90%",
              lineHeight: "0.99em", // 50% enger
              wordWrap: "break-word",
            }}
          >
            {s.title}
          </h1>

          {/* Text */}
          <p
            style={{
              fontSize: "1em",
              textAlign: "center",
              maxWidth: "85%",
              lineHeight: "1.4em",
            }}
          >
            {s.text}
          </p>

          {/* Like Button */}
          <button
            onClick={() => toggleLike(s.id)}
            style={{
              marginTop: "200px",
              width: "45px",
              height: "45px",
              borderRadius: "50%",
              border: "none",
              background: s.liked ? "#ff2d55" : "#ccc",
              color: "white",
              fontSize: "1.4em",
              cursor: "pointer",
            }}
          >
            ❤️
          </button>
        </div>
      ))}
    </div>
  );
}
