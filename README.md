# Colombia: a country that sounds like its geography

A 10-minute presentation on Colombian music by region, for the *General View of China* course at Tongji University.
By **Michael Heredia Pérez**.

**Live:** https://michaelherediaperez.github.io/colombia-music/

## Present it

Open `index.html` in a browser (it also works offline, straight from the folder).

| Key | Action |
|---|---|
| → / Space / click | next step or slide |
| ← / click on the left quarter | back |
| F | full screen |
| N | speaker notes with timings |

## Structure

```
index.html        the slides (markup)
css/deck.css      styles and animations
js/deck.js        slide builders + presentation engine
js/media.js       list of every photo and sound — edit names here
js/mapdata.js     generated maps (do not edit by hand)
media/            photos and sounds (see media/README.md)
img/qr.svg        QR code to the live page
fonts/            Fraunces and DM Sans (SIL Open Font License)
tools/            scripts that generate the maps and the QR code
```

Regenerate maps or the QR code:

```
cd tools
npm install
npm run maps
npm run qr          # or: node make-qr.mjs https://your/other/url/
```

## Sources

- Musical axes: “Ejes musicales de Colombia”, Wikipedia (es).
- Instruments: “The sound of music: traditional Colombian instruments”, colombia.co.
- Indigenous peoples: DANE, Censo Nacional de Población y Vivienda 2018 (115 peoples); Ministerio de Cultura / Ministerio de Educación (65 Indigenous languages).
- Map borders: DANE Marco Geoestadístico Nacional 2018 (departments), Natural Earth via `world-atlas` (countries).
- Size comparisons: computed in equal-area projections; idea from thetruesize.com.

## Credits for media

| File | Author / source | License |
|---|---|---|
| `relieve.jpg` | Servicio Geológico Colombiano, *Mapa Geológico de Colombia en Relieve 2020* (sgc.gov.co) | Not checked — see source |
| `manizales-1.jpg` | [nomadicniko.com](https://nomadicniko.com/colombia/manizales/what-to-do/) | Not checked — see source |
| `manizales-2.jpg` | [colombia.co](https://colombia.co/en/western-colombian-andes/caldas/Manizales) | Not checked — see source |
| `manizales-3.jpg` | [internationalliving.com](https://internationalliving.com/countries/colombia/manizales-colombia/) | Not checked — see source |
| `manizales-4.jpg` | [manizales.gov.co](https://manizales.gov.co/atencion-ciudadania/informacion-general/) | Not checked — see source |
| `manizales-5.jpg` … `manizales-7.jpg` | Nicolás Ramírez, [@jnramirezgiraldo](https://www.instagram.com/jnramirezgiraldo/) | Ask the photographer’s permission (credited on slide 2) |
| `place-sierra-nevada.jpg` | [facebook.com](https://www.facebook.com/100063839224534/posts/sierra-nevada-de-santa-marta-el-coraz%C3%B3n-del-mundo-la-sierra-nevada-de-santa-mart/1449920493812578/) | Not checked — see source |
| `place-san-andres.jpg` | [bytheseaguesthouse.com](https://bytheseaguesthouse.com/san-andres/san-andres-el-mar-de-los-7-colores-y-mucho-mas/) | Not checked — see source |
| `place-pacific-coast.jpg` | [old.parquesnacionales.gov.co](https://old.parquesnacionales.gov.co/portal/es/inicia-temporada-de-avistamiento-de-ballenas-en-la-region-pacifico-de-colombia/) | Not checked — see source |
| `place-nevado-del-ruiz.jpg` | [elgrandtour.com.co](https://www.elgrandtour.com.co/producto/tour-volcan-nevado-del-ruiz-y-murillo-tolima/) | Not checked — see source |
| `place-tatacoa.jpg` | [aventurecolombia.com](https://aventurecolombia.com/es/desierto-de-tatacoa-guia-de-viaje/) | Not checked — see source |
| `place-cano-cristales.jpg` | [mytriptocolombia.com](https://mytriptocolombia.com/visit-cano-cristales/) | Not checked — see source |
| `place-las-lajas.jpg` | [commons.wikimedia.org](https://commons.wikimedia.org/wiki/File:Santuario_de_Las_Lajas,_Ipiales,_Colombia,_2015-07-21,_DD_21-23_HDR.jpg) | Wikimedia — check the file page (usually CC BY-SA) |
| `place-amazon.jpg` | [viajes.nationalgeographic.com.es](https://viajes.nationalgeographic.com.es/a/colombia-tiene-amazonas-y-estos-son-lugares-donde-hacer-ecoturismo_20495) | Not checked — see source |
| `inst-gaita.jpg` | [fundacionmigaita.com](https://fundacionmigaita.com/producto/gaita-colombiana/) | Not checked — see source |
| `inst-quena.jpg` | [musicaleselclarin.com](https://musicaleselclarin.com/product/quena-afinada-en-sol-el-clarin/) | Not checked — see source |
| `inst-maracas.jpg` | [luthierscolombianos.com](https://www.luthierscolombianos.com/producto/maracas-llaneras/) | Not checked — see source |
| `inst-tambor-alegre.jpg` | [luthierscolombianos.com](https://www.luthierscolombianos.com/producto/tambor-alegre/) | Not checked — see source |
| `inst-cununo.jpg` | [corpografias.com](https://corpografias.com/los-cununos/) | Not checked — see source |
| `inst-marimba.jpg` | [ich.unesco.org](https://ich.unesco.org/en/RL/marimba-music-traditional-chants-and-dances-from-the-colombia-south-pacific-region-and-esmeraldas-province-of-ecuador-01099) | Not checked — see source |
| `inst-guitar.jpg` | [guitarrasandalucia.com.co](https://www.guitarrasandalucia.com.co/producto/guitarra-clasica-de-la-casa-cedro/) | Not checked — see source |
| `inst-clarinet.jpg` | [palaciodelamusica.com.uy](https://www.palaciodelamusica.com.uy/catalogo/clarinete-lincoln-jycl1301_JYCL1301_JYCL1301) | Not checked — see source |
| `inst-accordion.jpg` | [radionacional.co](https://www.radionacional.co/cultura/tradiciones/historia-del-acordeon-en-la-guajira-vallenato-en-colombia) | Not checked — see source |
| `inst-accordion-plain.jpg` | [hohner.de](https://hohner.de/en/instruments/accordions/diatonic/musica-tipica/el-rey-del-vallenato) | Not checked — see source |
| `inst-cununo-plain.jpg` | [colecciones.banrepcultural.org](https://colecciones.banrepcultural.org/es/documento/cununo-tipo-de-objeto-fisico/63a069025d96b8790f266a08) | Not checked — see source |
| `inst-marimba-plain.jpg` | [forestalmaderero.com](https://www.forestalmaderero.com/wp-content/uploads/2018/04/Marimba-madera-de-palma-y-bambu.jpg) | Not checked — see source |
| `inst-tiple.jpg` | Frame from a [YouTube video](https://www.youtube.com/watch?v=jnSOERySch4) | Not checked — see source |
| `inst-guacharaca.jpg` | [portalvallenato.net](https://portalvallenato.net/2013/07/29/la-historia-de-la-guacharaca/) | Not checked — see source |
| `inst-arpa.jpg` | [oc.wikipedia.org](https://oc.wikipedia.org/wiki/Arpa_llanera) | Wikimedia — check the file page (usually CC BY-SA) |
| `region-caribe.jpg` | [uncovercolombia.com](https://uncovercolombia.com/blog/mompox/) | Not checked — see source |
| `dress-caribe.jpg` | [elmeridiano.co](https://elmeridiano.co/sucre/dia-7/la-pollera-colora-la-herencia-de-un-since-amante-del-folclor-voxzuw) | Not checked — see source |
| `region-pacifico.jpg` | [tomplanmytrip.com](https://www.tomplanmytrip.com/es/blog-colombia/destinos/costa-pacifica/viajar-nuqui/) | Not checked — see source |
| `dress-pacifico.jpg` | [enciclopediacultural.com](https://enciclopediacultural.com/wp-content/uploads/2020/03/Currulao-2048x1363.jpg) | Not checked — see source |
| `region-andes.jpg` | [spanishincolombia.caroycuervo.gov.co](https://spanishincolombia.caroycuervo.gov.co/regiones/region-andina/#gsc.tab=0) | Not checked — see source |
| `dress-andes.jpg` | [corposanpedro.org](https://corposanpedro.org/el-bambuco-tradicional-y-la-musica-campesina-mas-vivas-que-nunca/) | Not checked — see source |
| `region-llanos.jpg` | [tomplanmytrip.com](https://www.tomplanmytrip.com/travel-to-colombia/destinations-in-colombia/llanos-orientales/) | Not checked — see source |
| `dress-llanos.jpg` | [musicallanera.net](https://www.musicallanera.net/noticias/el-joropo-origen-y-caracteristicas/) | Not checked — see source |
| `region-amazonia.jpg` | [colombiamove.com](https://colombiamove.com/blog/amazon-colombia-leticia-triple-border-guide/) | Not checked — see source |
| `dress-amazonia.jpg` | [tierracolombiana.org](https://tierracolombiana.org/musica-de-la-region-amazonica/) | Not checked — see source |
| `region-islas.jpg` | [es.wikipedia.org](https://es.wikipedia.org/wiki/Providencia_y_Santa_Catalina_Islas) | Wikimedia — check the file page (usually CC BY-SA) |
| `dress-islas.jpg` | [regionesnaturalescolombia.com](https://regionesnaturalescolombia.com/insular/bailes-tipicos-de-la-region-insular/) | Not checked — see source |

Code: MIT (see LICENSE). Photos and sounds keep their own licenses, listed above.
