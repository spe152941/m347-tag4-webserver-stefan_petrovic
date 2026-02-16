# M347 Tag 4 (KW8) – Webserver mit Nginx via Docker Compose + eigenes Image (GHCR)

Dieses Projekt gehört zu **Modul 347 – Dienst mit Container anwenden (FS26)**, **Tag 4 / KW8**.

**Ziel der Aufgabe**
- Eigenes Projekt erstellen (Webseite)
- Daraus ein Docker-Image erstellen
- Image in ein Repository pushen (GitHub Container Registry / GHCR)
- Anleitung schreiben, damit eine Lehrperson das Projekt einfach installieren und starten kann (z. B. in *Play with Docker*)

---

## ✅ Ergebnis (Was läuft?)
- **Nginx Webserver** läuft als Container
- Webseite ist erreichbar unter:  
  **http://localhost:8088**
- Ein Docker-Volume sorgt dafür, dass die Webseite **auch nach Stop/Start** weiterhin verfügbar bleibt.

---

## 📦 Verwendetes Container Image (GHCR)
Dieses Projekt nutzt ein bereits gepushtes Image aus der GitHub Container Registry:

- `ghcr.io/spe152941/m347-tag4-webserver-stefan-petrovic:1.0`

---

## 🧰 Voraussetzungen
- Docker installiert (z. B. Docker Desktop)  
  oder **Play with Docker**
- Docker Compose verfügbar (`docker compose ...`)

---

## 🚀 Installation & Start (für Lehrperson / Bewertung)

### 1) Repository klonen
```bash
git clone https://github.com/spe152941/m347-tag4-webserver-stefan_petrovic.git
cd m347-tag4-webserver-stefan_petrovic


2) Container starten (Compose)
docker compose up -d
docker compose ps



3) Webseite öffnen
Im Browser öffnen:
http://localhost:8088




Stop / Start (Persistenz-Test)
docker compose down
docker compose up -d

Danach erneut öffnen:
http://localhost:8088