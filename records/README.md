# records/

The sound clips for the deck. Photos live in `media/`.

Save each clip here with exactly the name below (or change the name in `js/media.js`).
A missing clip just shows "add records/…" under its play button.

## The 13 clips

### Instruments: 5–10 s, the instrument alone if possible

| Slide | File | What to look for |
|---|---|---|
| 10 · Tiple | `sound-tiple.mp3` | Tiple solo playing a bambuco or pasillo |
| 11 · Instruments | `sound-accordion.mp3` | Vallenato accordion intro |
| 11 | `sound-guacharaca.mp3` | Guacharaca scraping a vallenato rhythm |
| 11 | `sound-marimba.mp3` | Marimba de chonta (currulao) |
| 11 | `sound-cununo.mp3` | Cununo drums (currulao) |
| 11 | `sound-arpa.mp3` | Arpa llanera, joropo |

### Regions: 15–20 s of a song

| Slide | File | Rhythm | Suggestions (check before using) |
|---|---|---|---|
| 13 · Caribbean | `music-caribe.mp3` | Cumbia | "La pollera colorá" (matches the dance photo) |
| 14 · Pacific | `music-pacifico.mp3` | Currulao | "Mi Buenaventura" (Petronio Álvarez); groups: Grupo Bahía, Herencia de Timbiquí |
| 15 · Andes | `music-andes.mp3` | Bambuco | "Soy colombiano" (Rafael Godoy) |
| 16 · Los Llanos | `music-llanos.mp3` | Joropo | "Ay, mi llanura" (Arnulfo Briceño) |
| 17 · Amazon | `music-amazonia.mp3` | Indigenous ritual song | A Tikuna or Uitoto song from a cultural archive |
| 18 · Insular Region | `music-islas.mp3` | Calypso / schottische | Elkin Robinson, or a Raizal string band from San Andrés or Providencia |
| 19 · Música decembrina | `music-decembrina.mp3` | Porro / cumbia | "La víspera de año nuevo" (Guillermo Buitrago) or "El año viejo" |

### Slide 20 · My playlist: 8 songs by contemporary Colombian artists

`song-[artist].mp3` (about 5 to 8 s each), plus a cover for each in `media/` (`song-[artist].jpg`). Song and artist names are in `playlist` in js/media.js.
Cut each one to **10 s** (the part you like best, e.g. the chorus) and write the song and artist in `js/media.js` (`playlist`). Each click on the slide shows the next cover and plays its clip; the deck fades it out over the last second, so no fade-out is needed when cutting (a short fade-in still helps).

After choosing, put the song name in `MEDIA.audioLabel` in `js/media.js` (it shows under the play button).

## Where to find them

- **Señal Memoria** (RTVC, Colombia's public media archive): traditional music recordings. Good for Amazon and Pacific.
- **Biblioteca Nacional de Colombia**, Centro de Documentación Musical: digitised traditional music collections.
- **Wikimedia Commons** and **Freesound.org**: free (Creative Commons) instrument sounds, useful for the short instrument clips. Note the author and license.
- **Festival channels** on YouTube: Festival Petronio Álvarez (Pacific), Festival de la Leyenda Vallenata (accordion), Festival del Bambuco, Torneo Internacional del Joropo. Good for finding performances; downloading from YouTube goes against its terms, so prefer one of the other sources for the file itself.
- **Buying the track** (Amazon Music, iTunes) gives you a file you can cut. Streaming apps (Spotify) don't let you export audio.
- **In China without VPN:** NetEase Cloud Music (网易云音乐) and QQ Music carry some of the classics (cumbia, vallenato, decembrina).

## Cutting the clips

Use **Audacity** (free): select 15–20 s (5–10 s for instruments), *Effect → Fade In* / *Fade Out* about 1 s at each end, then *File → Export Audio* as MP3. Any format is fine to drop here; it gets converted to .mp3.

Write each clip's source in the Credits table of the main README.
