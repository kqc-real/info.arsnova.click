# info.arsnova.click

Diese GitHub-Pages-Site ist die Informationsseite der Instanz `arsnova.click`.
Die Seiten sind in fünf Sprachen verfügbar. Die Startlinks führen zur jeweiligen
Sprachversion von `arsnova.click`.

## Landingpage neu bauen

Die veröffentlichten Dateien basieren auf dem Commit
`6a3c8d5cc198d4555d20dc81e1dfd4804df08576` aus
[kqc-real/arsnova.eu](https://github.com/kqc-real/arsnova.eu). Der Patch
[`.github/landing-click.patch`](.github/landing-click.patch) ergänzt die Texte
für die Instanz mit deaktivierten serverseitigen LLM-Funktionen und konfiguriert
die URL der Informationsseite für die Rechtsseiten.

Den Commit in einem Checkout von `kqc-real/arsnova.eu` auschecken, den Patch
anwenden und den Build dort ausführen. Die i18n-Prüfung baut die Seite neu.

```sh
git apply /pfad/zu/info.arsnova.click/.github/landing-click.patch
npm ci
export PUBLIC_GITHUB_REPO=kqc-real/arsnova.eu
export PUBLIC_SITE_URL=https://info.arsnova.click/
export PUBLIC_APP_URL_V3=https://arsnova.click
export PUBLIC_LEGAL_SITE_URL=https://info.arsnova.click
export PUBLIC_LANDING_SERVER_LLM_ENABLED=false
export BASE_PATH=/
npm run test:i18n -w @arsnova/landing
```

GitHub Pages veröffentlicht die Dateien aus dem Root des Branches `main`.
Den Inhalt von `apps/landing/dist/` dorthin kopieren, veraltete Build-Dateien
entfernen und `CNAME`, `.nojekyll`, `LICENSE`, `README.md` sowie den Patch im
Repository behalten.

Der DNS-CNAME von `info.arsnova.click` zeigt auf `kqc-real.github.io`.
GitHub Pages verwaltet das HTTPS-Zertifikat.
