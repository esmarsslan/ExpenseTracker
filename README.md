# ExpenseTracker

Kişisel gelir / gider takibi için geliştirilmiş full-stack bir uygulama.

- **Backend:** ASP.NET Core Web API (`ExpenseTracker.Api`)
- **Frontend:** Angular (`Fintrack.Web`)
- **Veritabanı:** PostgreSQL

## Gereksinimler

- [.NET SDK 8+](https://dotnet.microsoft.com/download)
- [Node.js 18+](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/download/)

## Kurulum

1. Repoyu klonla:
   ```bash
   git clone <repo-url>
   cd ExpenseTracker
   ```

2. `appsettings.json` dosyasını örnek dosyadan oluştur ve kendi değerlerini gir:
   ```bash
   cp ExpenseTracker.Api/appsettings.Example.json ExpenseTracker.Api/appsettings.json
   ```
   Sonra `ConnectionStrings.DefaultConnection` ve `Jwt.SecretKey` değerlerini doldur.

3. Backend bağımlılıklarını yükle ve migration'ları çalıştır:
   ```bash
   cd ExpenseTracker.Api
   dotnet restore
   dotnet ef database update
   ```

4. Frontend bağımlılıklarını yükle:
   ```bash
   cd ../Fintrack.Web
   npm install
   ```

## Çalıştırma

Kök klasörden tek komutla ikisini birden başlatabilirsin:

```bash
npm run start
```

Ya da ayrı ayrı:

```bash
npm run start:api    # API  -> http://localhost:5000
npm run start:web    # Web  -> http://localhost:4200
```

## Build

```bash
npm run build
```

## Proje yapısı

```
ExpenseTracker/
├── ExpenseTracker.Api/    # ASP.NET Core Web API
├── Fintrack.Web/          # Angular frontend
├── start-dev.ps1          # İki tarafı birlikte başlatan script
└── stop-dev.ps1           # Çalışan servisleri durduran script
```
