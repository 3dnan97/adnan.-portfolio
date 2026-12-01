---
title: "Selber bauen oder nutzen? Eine hybride Monitoring-Architektur für eine GenAI-Plattform"
summary: "Wie ich eine Monitoring- und Feedback-Architektur für eine unternehmensweite GenAI-Plattform entworfen habe — und warum ich die Hälfte meines eigenen Systems durch Langfuse ersetzt habe."
role: "Bachelorarbeit — technische Konzeption und vollständige Umsetzung (Architekturentscheidungen in Abstimmung mit meinem Team Lead)"
timeframe: "01.2026 – 08.2026 · FEV Europe GmbH"
stack: ["Python", "Flask", "FastAPI", "JavaScript", "Web Components", "Bootstrap 5", "Langfuse", "REST APIs"]
confidential: true
order: 1
---

<!--
  ENTWURF — aus der Arbeitsprobe abgeleitet.
  TODO(content): Vor der Veröffentlichung mit FEV abklären, ob dieser Detailgrad in Ordnung ist.
  Anonymisierte Screenshots in src/assets/projects/genai-monitoring/ ablegen und im Frontmatter
  über `cover:` / `gallery:` einbinden. KEINE Screenshots mit echten Tool-Namen, Nutzerzahlen,
  Trace-IDs oder Kostenwerten verwenden.
-->

## Kontext

Im unternehmensweiten FEV GenAI Hub nutzen verschiedene Fachbereiche KI-gestützte Anwendungen — etwa zur Anforderungsanalyse sowie zur Text- und Codegenerierung. Mit wachsender Nutzung brauchte das Team Transparenz darüber, wie die Tools tatsächlich genutzt werden, was sie kosten und ob die Nutzer mit den Ergebnissen zufrieden sind.

## Das Problem

Das bestehende Monitoring hatte drei Schwächen:

- **Fehlende Kostentransparenz.** Token-Verbrauch und KI-Kosten einzelner Tool-Ausführungen waren nur eingeschränkt nachvollziehbar.
- **Ungenaue Nutzungsdaten.** Die aktive Nutzungszeit wurde anhand von Serveranfragen *geschätzt* — inaktive Browser-Tabs und längere Pausen verfälschten die Messung.
- **Kontextloses Feedback.** Nutzerbewertungen waren nicht mit den konkreten KI-Ausführungen verknüpft, was die Analyse schlechter Ergebnisse erschwerte.

Das Ziel: aktive Nutzung, KI-Ausführungen, Kosten und Nutzerfeedback strukturiert erfassen — und für die operative Auswertung zusammenführen.

## Vorgehen

Ich habe eine hybride Architektur entworfen, die eigene Komponenten mit einer spezialisierten Open-Source-Lösung verbindet.

**Client-Seite — Tracking und Feedback.**
Wiederverwendbare JavaScript Web Components erfassen Nutzerfeedback (Daumen, Sterne, Ja/Nein) und lassen sich in die bestehende Bootstrap-5-Oberfläche einsetzen. Ein browserbasierter Tracker misst die *aktive* Zeit mit Inaktivitätserkennung, Tab-Sichtbarkeit und regelmäßigen Heartbeats und überträgt die Daten zuverlässig beim Verlassen einer Seite.

**Backend — ein wiederverwendbares Python-SDK.**
Ein Analytics-SDK vereinheitlicht, wie Tools an das Monitoring berichten, mit Integrationen für Flask und FastAPI. Relay-Endpunkte nehmen Events entgegen, reichern sie an und leiten sie weiter — auf Basis eines einheitlichen Event-Modells.

**KI-Observability — Langfuse.**
Wiederverwendbare Context Manager umschließen Tool-Ausführungen und einzelne Modellaufrufe und erfassen Prompts, Ausgaben, Token-Verbrauch und Kosten. Nutzerfeedback wird über IDs dem konkreten Trace bzw. der Observation zugeordnet.

**Reporting.**
Das bestehende Admin-Dashboard zeigt aktive Nutzungszeit, Tool-Nutzung, Langfuse-basierte Kostenaggregate und Feedback an einem Ort; die Langfuse-Oberfläche deckt detailliertere Analysen einzelner KI-Läufe ab.

![Feedback-Bereich des Monitoring-Dashboards: Score-Übersicht, Sternebewertungen pro Tool und Daumen-Feedback pro KI-Ausgabe, jeweils mit dem Langfuse-Trace verknüpft](../../../assets/projects/genai-monitoring/feedback.png)

*Feedback-Ansicht des Dashboards: Jede Bewertung ist der konkreten KI-Ausführung zugeordnet. Tool-Namen, IDs und Kommentare anonymisiert.*

## Die Entscheidung, die alles geprägt hat

Ich habe mit einem komplett eigenen Analytics-SDK und einem separaten Analytics-Service begonnen, die Nutzungsdaten, KI-Telemetrie und Feedback in einer Architektur erfassen sollten.

Während der Umsetzung zeigte sich, dass Langfuse vieles, was KI-Observability braucht, bereits mitbringt — Tracing, Token- und Kostenerfassung, Feedback-Scores. Also habe ich den Kurs geändert:

- Browserbasiertes Usage-Tracking und die Feedback-Komponenten **blieben eigene Implementierungen** — dafür passte nichts von der Stange.
- KI-spezifisches Tracing und die Zuordnung von Feedback wurden zu **Langfuse** verlagert.
- Das bestehende Dashboard wurde um ausgewählte Langfuse-Kennzahlen erweitert.

Nicht jede Funktion muss selbst entwickelt werden. Die Kombination aus eigenen Komponenten und einer spezialisierten Open-Source-Lösung kann eine wartbarere und weniger komplexe Architektur ermöglichen.

## Ergebnis

- **Bessere Nutzungstransparenz:** gemessene aktive Zeit und Nutzung einzelner Tools statt Schätzungen.
- **Nachvollziehbare KI-Ausführungen:** Einblick in Traces, Prompts, Modellaufrufe, Token-Verbrauch und Kosten.
- **Kontextbezogenes Feedback:** Bewertungen lassen sich konkreten KI-Ausführungen zuordnen und gezielt analysieren.
- **Wiederverwendbarkeit:** Feedback-Komponenten und Tracking-Mechanismen lassen sich in weitere Anwendungen integrieren.

## Mein Beitrag

Ich war für die technische Konzeption und die vollständige Umsetzung verantwortlich: Frontend-Komponenten und Browser-Tracking, Python-Backend-Integrationen und API-Schnittstellen, Langfuse-Integration und Dashboard-Erweiterung. Architekturentscheidungen und der Kurswechsel erfolgten in Abstimmung mit meinem Team Lead; die praktische Entwicklung lag bei mir.
