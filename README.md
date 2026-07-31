# Discord Player Music Bot — Zero Setup

Versi ini tidak membutuhkan instalasi FFmpeg manual di Windows.

## Dependency tambahan

- `ffmpeg-static`: menyediakan FFmpeg melalui `node_modules`
- `@snazzah/davey`: dukungan protokol DAVE untuk Discord voice

## Instalasi

```bash
npm install
```

Salin `.env.example` menjadi `.env`, lalu isi:

```env
DISCORD_TOKEN=token_bot
CLIENT_ID=application_id
GUILD_ID=id_server_pengujian
```

Daftarkan slash command:

```bash
npm run deploy
```

Jalankan:

```bash
npm run dev
```

Tidak perlu menjalankan `winget install ffmpeg`.

## Tes FFmpeg static

```bash
node -e "console.log(require('ffmpeg-static'))"
```

Output harus berupa path menuju `ffmpeg.exe` di dalam `node_modules`.

## Sumber musik

Discord Player v7 tidak menyediakan extractor YouTube bawaan. Gunakan SoundCloud, URL audio langsung, atau sumber lain yang didukung extractor.

Contoh:

```text
/play query:John Newman Love Me Again SoundCloud
```

## Migrasi dari folder lama

Hapus instalasi lama dan install ulang:

Git Bash:

```bash
rm -rf node_modules package-lock.json
npm install
```

Windows CMD:

```bat
rmdir /s /q node_modules
del package-lock.json
npm install
```
