---
title: "Ein interner Data Explorer, der sich sofort anfühlt"
summary: "Ein End-to-End-Finder-Tool für große Engineering-Datensätze — Karten, erweiterte Filter und Tabellen — von 5–9 Sekunden Ladezeit auf ~1,5 s, Seitenwechsel unter 0,2 s."
role: "Full-Stack Developer (Praktikum) — Frontend + Backend"
timeframe: "04.2025 – 08.2025 · FEV Europe GmbH"
stack: ["JavaScript", "Bootstrap", "Flask", "Python", "Azure Cosmos DB", "WebSockets"]
confidential: true
order: 1
metrics:
  - label: "Initiale Ladezeit"
    before: "5–9 s"
    after: "~1,5 s"
  - label: "Paginierungs-Latenz"
    before: "~1,5 s"
    after: "<0,2 s"
---

<!--
  ENTWURF — nur aus Fakten, die bereits auf der Website stehen.
  TODO(content): Details ergänzen, die nur du kennst (Teamgröße, Nutzer,
  Datenmenge, eine Entscheidung, die du durchsetzen musstest).
-->

## Kontext

Ingenieur:innen brauchten einen Weg, große interne Datensätze zu finden und zu erkunden. Die Daten waren da, aber das Durchsuchen war so langsam, dass es gemieden wurde. Ich habe das Finder-Tool end-to-end gebaut — Frontend und Backend — mit Kartenvisualisierung, erweiterten Filtern und Tabellenansichten.

## Das Problem

Die erste Version lud alles auf einmal. **Die initiale Ladezeit lag bei 5–9 Sekunden**, jeder Seitenwechsel dauerte **~1,5 Sekunden**. Einige lang laufende Prüfungen liefen zudem in Timeouts — ohne jedes Feedback für die Nutzer.

## Vorgehen

**1. Die schwere Arbeit auf den Server verlagern.**
Statt alles zu laden, habe ich serverseitige Paginierung und optimierte Datenverarbeitung eingeführt. Die erste Anfrage liefert nur, was sichtbar ist — Ladezeit **~1,5 s**.

**2. Navigation, die sich sofort anfühlt.**
Im Client werden zuletzt besuchte Seiten (bis zu 10) gecacht und die nächsten Seiten im Hintergrund vorgeladen. Die meisten Seitenwechsel kommen jetzt aus dem Speicher: **unter 0,2 s**.

**3. Nutzer nie im Dunkeln warten lassen.**
Lang laufende Prüfungen laufen in Python-Hintergrund-Threads. Der Fortschritt wird per **WebSocket** an den Browser gesendet — statt eines Timeouts sieht man, dass gearbeitet wird.

**4. Große Ergebnisse streamen.**
Für große gefilterte Datensätze baut das Backend Abfragen dynamisch und liefert **chunked/gestreamte Antworten**, sodass das Rendern beginnen kann, bevor alles da ist. Skeleton Loader halten das Layout stabil.

## Ergebnis

- Initiale Ladezeit: **5–9 s → ~1,5 s**
- Paginierung: **~1,5 s → <0,2 s**
- Timeouts bei langen Prüfungen durch Live-Fortschritt ersetzt

## Was ich mitgenommen habe

<!-- TODO(content): 2–3 Sätze in deinen eigenen Worten. -->
Gefühlte Performance ist ein Produkt-Feature. Die größten Gewinne kamen aus der Entscheidung, *was noch nicht geladen werden muss* — nicht aus Mikro-Optimierungen.
