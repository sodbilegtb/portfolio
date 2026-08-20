# Portfolio — Sodbileg

Persönliche Portfolio-Seite. Statisch gebaut mit Next.js, ausgeliefert über
S3 und CloudFront, die gesamte AWS-Infrastruktur liegt als Terraform-Code in
diesem Repository. Ein Push auf `main` baut und deployed automatisch.

**Live:** _(Domain hier eintragen)_

---

## Stack

| Bereich    | Technologie                       |
| ---------- | --------------------------------- |
| Framework  | Next.js 16 (App Router, Static Export) |
| Sprache    | TypeScript                        |
| Styling    | Tailwind CSS 4                    |
| Animation  | Framer Motion                     |
| Icons      | Lucide React                      |
| Schriften  | Inter, JetBrains Mono (selbst gehostet) |
| Hosting    | AWS S3 (privat) + CloudFront      |
| TLS        | AWS Certificate Manager           |
| DNS        | Route 53                          |
| IaC        | Terraform                         |
| CI/CD      | GitHub Actions mit OIDC           |

Die Seite ist zweisprachig: `/` ist Englisch, `/de/` ist Deutsch. Beide
Fassungen werden beim Build vorgerendert und haben eigene Meta-Tags und
`hreflang`-Verweise — der Sprachumschalter ist ein normaler Link, kein
Client-State.

---

## Lokal starten

```bash
npm install
npm run dev        # http://localhost:3000
```

Produktions-Build erzeugen:

```bash
npm run build      # schreibt die fertige Seite nach ./out
npx serve out      # zum Nachschauen
```

---

## Inhalte bearbeiten

**Alles, was Text ist, steht in [`lib/content.ts`](lib/content.ts).**
Name, Kontaktdaten, Projekte, Skills, Werdegang und sämtliche Absätze —
jeweils auf Deutsch und Englisch. Für normale Änderungen musst du keine
Komponente anfassen.

`**Text**` in den Absätzen wird beim Rendern zu fettem Text.

Noch auszufüllen (im Code mit `TODO:` markiert):

- [ ] `profile.name` — vollständiger Name
- [ ] `profile.linkedin` — LinkedIn-URL
- [ ] `profile.siteUrl` — echte Domain
- [ ] `projects[].href` — Live-URLs und Repo-Links
- [ ] `timeline[0]` — Startdatum und Aufgaben bei Fraunhofer HHI
- [ ] `timeline[2]` — Thema der Bachelorarbeit
- [ ] `public/lebenslauf.pdf` — Lebenslauf ablegen

---

## Aufbau

```
app/
  (en)/            Englische Fassung  →  /
  (de)/de/         Deutsche Fassung   →  /de/
  globals.css      Farbtokens für Light und Dark
components/        Eine Datei pro Sektion
lib/content.ts     Sämtliche Inhalte
terraform/         AWS-Infrastruktur
.github/workflows/ Build und Deployment
```

Zwei Root-Layouts über Route Groups sind der Grund, warum `/de/` ein echtes
`<html lang="de">` bekommt und nicht nur clientseitig umgeschaltet wird.

---

## Deployment einrichten

Einmalig. Voraussetzung: ein AWS-Konto und die AWS CLI mit Admin-Rechten
(nur für diesen Schritt — die Pipeline selbst bekommt später deutlich weniger).

### 1. State-Bucket anlegen

Terraform merkt sich in einer State-Datei, was es angelegt hat. Die gehört
nicht ins Repository, sondern nach S3.

```bash
cd terraform
terraform -chdir=bootstrap init
terraform -chdir=bootstrap apply
```

Danach in `terraform/versions.tf` den `backend "s3"`-Block einkommentieren,
den Bucketnamen eintragen und den State umziehen:

```bash
terraform init -migrate-state
```

### 2. Infrastruktur anlegen

```bash
cp terraform.tfvars.example terraform.tfvars
# terraform.tfvars öffnen und github_repository eintragen
terraform validate
terraform plan
terraform apply
```

Ohne eigene Domain lässt du `domain_name` leer — die Seite läuft dann unter
der CloudFront-URL. Domain später nachrüsten: Hosted Zone in Route 53
anlegen, die drei Variablen setzen, erneut `apply`.

### 3. Secrets in GitHub hinterlegen

`terraform output` liefert die vier Werte. In GitHub unter
**Settings → Secrets and variables → Actions → New repository secret**:

| Secret                            | Aus dem Output          |
| --------------------------------- | ----------------------- |
| `AWS_ROLE_ARN`                    | `deploy_role_arn`       |
| `AWS_REGION`                      | z. B. `eu-central-1`    |
| `AWS_S3_BUCKET`                   | `bucket_name`           |
| `AWS_CLOUDFRONT_DISTRIBUTION_ID`  | `cloudfront_distribution_id` |

### 4. Deployen

```bash
git push origin main
```

Der Workflow baut, lädt nach S3 und leert den CDN-Cache. Nach etwa zwei
Minuten ist die Änderung weltweit sichtbar.

---

## Warum so und nicht anders

**S3 bleibt privat.** Statisches Hosting direkt aus S3 verlangt einen
öffentlich lesbaren Bucket. Stattdessen liest hier ausschließlich CloudFront
über eine Origin Access Control, abgesichert über eine Bucket-Policy, die
genau diese eine Verteilung erlaubt. Der Bucket selbst ist von außen
unsichtbar.

**Kein Access Key im Repository.** GitHub Actions meldet sich per OpenID
Connect an und bekommt für die Dauer des Laufs temporäre Credentials. Die
Vertrauensbeziehung der IAM-Rolle ist auf genau dieses Repository und diesen
Branch eingeschränkt — ein Fork kann sie nicht annehmen. Die Rolle darf
ausschließlich in diesen einen Bucket schreiben und diese eine Verteilung
invalidieren.

**Eine CloudFront-Function statt S3-Website-Endpoint.** Next.js exportiert
`/de/index.html`. S3 als reine Origin liefert bei `/de/` nichts aus, weil es
kein Verzeichnis-Listing macht. Eine winzige Edge-Function hängt `index.html`
an — das kostet etwa 0,1 ms und erspart den öffentlichen Website-Endpoint.

**Zwei Cache-Strategien.** Dateien unter `_next/static/` tragen einen Hash im
Namen und werden ein Jahr lang gecacht. HTML wird nie gecacht, damit ein
Deploy sofort sichtbar ist. Beides setzt der Workflow beim Upload.

**Schriften liegen im Repository.** Google Fonts per CDN einzubinden
überträgt die IP-Adresse jedes Besuchers an Google — in Deutschland ein
bekanntes Datenschutzproblem. Inter und JetBrains Mono kommen deshalb über
`@fontsource` aus dem eigenen Bundle.

---

## Kosten

Bei üblichem Portfolio-Traffic etwa **1 bis 2 € im Monat**, im Wesentlichen
CloudFront-Traffic und die Route-53-Hosted-Zone (0,50 $). S3-Speicher für ein
paar Megabyte ist vernachlässigbar. Eine `.dev`-Domain kostet zusätzlich rund
12 € im Jahr.

---

## Nächste Schritte

- `terraform plan` als eigener Workflow auf Pull Requests
- Open-Graph-Bild für Link-Vorschauen in Slack und LinkedIn
- Lighthouse-CI im Build, um Performance-Regressionen zu bemerken
