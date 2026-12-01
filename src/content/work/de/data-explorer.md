---
title: "Ein interner Data Explorer, der sich sofort anfühlt"
summary: "Ein Full-Stack-Finder-Tool für große interne Datensätze — Mehrfachfilter, Tabellen- und Kartenansicht — von 5–9 Sekunden Ladezeit auf ~1,5 s, Seitenwechsel unter 0,2 s."
role: "Full-Stack Developer (Praktikum) — Frontend und Flask-Backend"
timeframe: "04.2025 – 08.2025 · FEV Europe GmbH"
stack: ["JavaScript", "Bootstrap", "Flask", "Python", "Azure Cosmos DB"]
confidential: true
order: 2
metrics:
  - label: "Initiale Ladezeit"
    before: "5–9 s"
    after: "~1,5 s"
  - label: "Paginierungs-Latenz"
    before: "~1,5 s"
    after: "<0,2 s"
---

<!--
  ENTWURF — auf Basis des Praktikumsberichts.
  TODO(content): Anonymisierte Screenshots in src/assets/projects/data-explorer/ ablegen und im
  Frontmatter über `cover:` / `gallery:` einbinden.
  Optional: Teamgröße, Nutzer, was du heute anders machen würdest.
-->

## Kontext

Meine erste Aufgabe im Praktikum ließ sich einfach formulieren: Daten aus einer Datenbank im Browser filtern und durchsuchen können. Daraus wurde ein vollständiges Finder-Tool — Mehrfachfilter, Tabelle, Kartenansicht und Daten-Download —, das ich end-to-end gebaut habe, Frontend und Backend.

## Das Problem

Früh musste ich entscheiden, wo gefiltert wird: alles laden und im Browser filtern oder das Backend gezielt abfragen. Ich habe mich für das Backend entschieden — schneller und datensparsamer.

Beim Test mit realistischen Datenmengen kam eine Abfrage mit zehntausenden Treffern (27.000 in meinen Tests) aber in einem Stück zurück. Es dauerte **5–9 Sekunden**, bis der Nutzer etwas sah, und die Seite musste anschließend alles verarbeiten.

## Vorgehen

**1. Ein Filter, der mitwachsen kann.**
Die erste Version erlaubte nur einen einzigen Filter und war nicht erweiterbar. Ich habe sie neu gebaut: mehrere Filter hinzufügen, entfernen und kombinieren, aktive Filter unter dem Eingabefeld, automatischer Fokus auf das neue Feld und Enter zum Bestätigen.

**2. Serverseitig paginieren.**
Das Backend liefert jetzt immer nur eine Seite per `LIMIT` / `OFFSET`, plus eine separate `COUNT(*)`-Abfrage für die Gesamtzahl. Die initiale Ladezeit sank auf **~1,5 s**.

**3. Blättern soll sich sofort anfühlen.**
Zuerst habe ich eine Progress-Bar probiert, die aber nur bei sehr großen Datenmengen sinnvoll ist — deshalb **Skeleton Loader**, die die Tabelle während des Ladens imitieren. Im Hintergrund werden vorherige und nächste Seite **vorgeladen und bis zu zehn Seiten gecacht**, sodass die meisten Seitenwechsel direkt aus dem Speicher kommen: **unter 0,2 s**. Ein Eingabefeld zum direkten Seitensprung rundet das ab.

**4. Export, ohne die Oberfläche einzufrieren.**
Da der Browser nur eine Seite hält, brauchte der Download eine eigene Server-Route, die *alle* gefilterten und sortierten Datensätze exportiert. Die Verarbeitung läuft in **Chunks** — getestet mit bis zu ~140.000 Datensätzen —, und die UI zeigt einen klaren Hinweis und einen Ladeindikator.

**5. Grenzen offen benennen.**
Sortieren funktionierte bei flachen Cosmos-DB-Daten, aber nicht bei verschachtelten JOIN-Ergebnissen. Subqueries und Sortierung in Python waren nicht effizient genug. Ein voraggregierter, flacher Container würde das lösen, verursacht aber Kosten — also habe ich den Zielkonflikt dokumentiert, damit das Team entscheidet, statt einen Workaround zu erzwingen.

## Ergebnis

- Initiale Ladezeit: **5–9 s → ~1,5 s**
- Paginierung: **~1,5 s → <0,2 s**
- Große Exporte, die die Oberfläche nicht blockieren

## Was ich mitgenommen habe

<!-- TODO(content): 2–3 Sätze in deinen eigenen Worten. -->
Gefühlte Performance ist ein Produkt-Feature. Die größten Gewinne kamen aus der Entscheidung, *was noch nicht geladen werden muss* — und aus dem Messen mit realistischen Daten, bevor optimiert wird.
