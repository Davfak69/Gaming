# TS-Game mit GitHub Actions

## Einrichtung

1. Kopiere den Inhalt von Gaming in das Stammverzeichnis deines GitHub-Repositories. Dort müssen package.json und .github/workflows/unit-tests.yml liegen. Entferne eine eventuell vorhandene .gitlab-ci.yml aus dem Repository.
2. Committe die Änderungen auf einem Arbeitsbranch und öffne einen Pull Request nach main. Unter Checks erscheint „TS-Game Unit Tests“. Der Job installiert die Abhängigkeiten, kompiliert TypeScript und führt alle elf Tests aus. Bei neuen Commits im Pull Request, beim Einsatz einer Merge Queue und bei Pushes auf main läuft er erneut.
3. Nach dem ersten erfolgreichen Lauf öffne Settings → Rules → Rulesets → New ruleset → New branch ruleset. Wähle als Namen „main schützen“, als Status Active und als Ziel unter Target branches den Branch main. Lass die Bypass-Liste leer.
4. Aktiviere „Require a pull request before merging“ und „Require status checks to pass“. Füge über „Add checks“ den Check „TS-Game Unit Tests“ von GitHub Actions hinzu. Aktiviere „Require branches to be up to date before merging“ und speichere mit Create. Du benötigst dafür Verwaltungsrechte und einen GitHub-Tarif, der Rulesets für dein Repository unterstützt.
5. Prüfe die Sperre bei Bedarf auf einem Testbranch. Ändere in tests/game.test.js die erwartete Anzahl der Rechtecke von 8 auf 7. Der Pull Request muss rot und gesperrt sein. Setze die Zahl zurück auf 8 und prüfe den neuen Lauf.

## Lokal mit Node.js 24

Führe im Ordner mit package.json einmal `npm ci` aus. Mit `npm test` startest du den Build und die Tests. Die Ausgabe steht im Terminal und in junit.xml. Für den GitHub-Lauf ist keine lokale Installation erforderlich.

Der Spielcode liegt in src/MyGame.ts. Zum Entwickeln dient `npm run dev`. Öffne example.html über einen lokalen Webserver.
