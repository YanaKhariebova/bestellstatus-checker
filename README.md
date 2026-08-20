# Reflexion

## 1. Was war für dich der größte Unterschied zwischen einem einfachen JavaScript-Skript im Browser und einem Skript mit Node.js?

Der größte Unterschied war für mich, dass ich JavaScript mit Node.js direkt im Terminal ausführen konnte. Im Browser brauche ich normalerweise eine HTML-Datei, aber hier konnte ich das Skript mit `node app.js` starten.

## 2. Wie hat dir die Aufteilung in Module geholfen?

Durch die Aufteilung in Module wurde der Code übersichtlicher. `data.js` enthält die Bestellungen, `orderService.js` ist für die Suche zuständig und `formatter.js` formatiert die Ausgabe.

## 3. An welcher Stelle war `console.log` für dich besonders nützlich?

`console.log` war bei der Suche nach einer Bestellung besonders nützlich. Ich konnte sehen, welche ID gesucht wurde und ob die Funktion eine Bestellung oder `undefined` zurückgegeben hat.

## 4. Woran konntest du erkennen, dass dein asynchroner Code nicht sofort fertig ist?

Ich konnte es an der Reihenfolge der Ausgaben erkennen. Die Meldung „Das Skript läuft direkt weiter“ erschien vor der Antwort der asynchronen Funktion.

## 5. Wann ist asynchrone Verarbeitung in Backend-Anwendungen besonders sinnvoll?

Asynchrone Verarbeitung ist besonders sinnvoll, wenn das Programm auf eine Datenbank, eine Datei oder eine API warten muss. Während dieser Wartezeit kann Node.js andere Aufgaben weiter bearbeiten.

## 6. Was hast du beim Vergleich von `require`/`module.exports` und ES Modules mitgenommen?

`require` und `module.exports` gehören zum CommonJS-Modulsystem. ES Modules verwenden `import` und `export` und gelten als moderner JavaScript-Standard.