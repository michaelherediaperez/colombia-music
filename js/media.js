/* =====================================================================
   MEDIA — every photo and sound in the deck.
   Drop files into the media/ folder with exactly these names.
   A missing file just shows a placeholder, so you can add them one by one.
   To use another name or format (.png, .webp, .m4a…), change it here.
   ===================================================================== */
window.MEDIA = {
  photo: {
    // slide 2 — Manizales
    manizales1: 'media/manizales-1.jpg', manizales2: 'media/manizales-2.jpg',
    manizales3: 'media/manizales-3.jpg', manizales4: 'media/manizales-4.jpg',
    manizales5: 'media/manizales-5.jpg', manizales6: 'media/manizales-6.jpg', manizales7: 'media/manizales-7.jpg', // 5 to 7: Nicolás Ramírez (@jnramirezgiraldo)
    // slide 5: relief map (Servicio Geológico Colombiano)
    relief: 'media/relieve.jpg',
    // slide 7 — postcards
    sierra: 'media/place-sierra-nevada.jpg', ruiz: 'media/place-nevado-del-ruiz.jpg',
    tatacoa: 'media/place-tatacoa.jpg', lajas: 'media/place-las-lajas.jpg',
    pacific: 'media/place-pacific-coast.jpg', cano: 'media/place-cano-cristales.jpg',
    amazon: 'media/place-amazon.jpg', sanandres: 'media/place-san-andres.jpg',
    // slides 9, 11 and 12: instruments
    gaita: 'media/inst-gaita.jpg', quena: 'media/inst-quena.jpg', maracas: 'media/inst-maracas.jpg',
    tamboralegre: 'media/inst-tambor-alegre.jpg', cununo: 'media/inst-cununo.jpg', marimba: 'media/inst-marimba.jpg',
    guitar: 'media/inst-guitar.jpg', accordion: 'media/inst-accordion.jpg', clarinet: 'media/inst-clarinet.jpg',
    tiple: 'media/inst-tiple.jpg', guacharaca: 'media/inst-guacharaca.jpg', arpa: 'media/inst-arpa.jpg',
    // slide 9 uses white-background versions
    'accordion-plain': 'media/inst-accordion-plain.jpg', 'cununo-plain': 'media/inst-cununo-plain.jpg', 'marimba-plain': 'media/inst-marimba-plain.jpg',
    // region slides — a landscape and a traditional costume for each
    'region-caribe': 'media/region-caribe.jpg', 'dress-caribe': 'media/dress-caribe.jpg',
    'region-pacifico': 'media/region-pacifico.jpg', 'dress-pacifico': 'media/dress-pacifico.jpg',
    'region-andes': 'media/region-andes.jpg', 'dress-andes': 'media/dress-andes.jpg',
    'region-llanos': 'media/region-llanos.jpg', 'dress-llanos': 'media/dress-llanos.jpg',
    'region-amazonia': 'media/region-amazonia.jpg', 'dress-amazonia': 'media/dress-amazonia.jpg',
    'region-islas': 'media/region-islas.jpg', 'dress-islas': 'media/dress-islas.jpg',
    // slide 19: música decembrina (seven circles, no captions)
    navidad1: 'media/navidad-1.jpg', navidad2: 'media/navidad-2.jpg', navidad3: 'media/navidad-3.jpg', navidad4: 'media/navidad-4.jpg',
    navidad5: 'media/navidad-5.jpg', navidad6: 'media/navidad-6.jpg', navidad7: 'media/navidad-7.jpg',
  },
  audio: {
    intro: 'records/intro-sample.mp3',   // slide 1: starts when the deck opens, stops on slide 2
    outro: 'records/outro-sample.mp3',   // last slide: starts when it comes on, fades if you go back
    tiple: 'records/sound-tiple.mp3',
    accordion: 'records/sound-accordion.mp3', guacharaca: 'records/sound-guacharaca.mp3',
    marimba: 'records/sound-marimba.mp3', cununo: 'records/sound-cununo.mp3', arpa: 'records/sound-arpa.mp3',
    caribe: 'records/music-caribe.mp3', pacifico: 'records/music-pacifico.mp3', andes: 'records/music-andes.mp3',
    llanos: 'records/music-llanos.mp3', amazonia: 'records/music-amazonia.mp3', islas: 'records/music-insular.mp3',
    decembrina: 'records/music-decembrina.mp3',
  },
  // Slide 20: my playlist. Each click shows the next cover and plays its clip (pre-cut, about 5 to 8 s).
  // Files: media/song-[artist].jpg and records/song-[artist].mp3
  playlist: [
    { song: 'Inevitable', artist: 'Shakira', photo: 'media/song-shakira.jpg', audio: 'records/song-shakira.mp3' },
    { song: 'Es por ti', artist: 'Juanes', photo: 'media/song-juanes.jpg', audio: 'records/song-juanes.mp3' },
    { song: 'De donde vengo yo', artist: 'ChocQuibTown', photo: 'media/song-choquibtown.jpg', audio: 'records/song-choquibtown.mp3' },
    { song: 'Te invito', artist: 'Herencia de Timbiquí', photo: 'media/song-herencia-timbiqui.jpg', audio: 'records/song-herencia-timbiqui.mp3' },
    { song: 'Las flores', artist: 'Tambor Hembra ft. Martina Camargo', photo: 'media/song-tambor-hembra.jpg', audio: 'records/song-tambor-hembra.mp3' },
    { song: 'Cómo quema el frío', artist: 'José Luis Carrascal', photo: 'media/song-jose-luis.jpg', audio: 'records/song-jose-luis.mp3' },
    { song: 'Alakrán', artist: 'Feid', photo: 'media/song-feid.jpg', audio: 'records/song-feid.mp3' },
    { song: 'Matadora', artist: 'KAROL G', photo: 'media/song-karolg.jpg', audio: 'records/song-karolg.mp3' },
  ],
  secs: 10,   // longest a playlist clip may play; shorter clips play to their end, fading out in the last second
  // Button labels: [title, subtitle]. Put the song names in the subtitles.
  audioLabel: {
    tiple: ['Listen: the tiple', 'Vino tinto (pasillo) · Fulgencio García'],
    accordion: ['Listen', ''], guacharaca: ['Listen', ''], marimba: ['Listen', ''], cununo: ['Listen', ''], arpa: ['Listen', ''],
    caribe: ['Listen: La puya rebelde', 'Vallenato'], pacifico: ['Listen: La guayabita', 'Juga'], andes: ['Listen: Flor de romero', 'Bambuco'],
    llanos: ['Listen: Zumba que zumba', 'Joropo'], amazonia: ['Listen: the Amazon', 'Instruments of the Colombian Amazon'], islas: ['Listen: Rub a Dub', 'Socca'],
    decembrina: ['Listen: Los sabanales', 'Los Corraleros de Majagual'],
  },
};
