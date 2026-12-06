# mop-brand

Huisstijl en logobestanden van **Mike Online Productions (MOP)**. Eén centrale plek: alle apps verwijzen hierheen, dus een wijziging hier werkt overal door.

Huisstijlpagina: https://mismi65.github.io/mop-brand/ (zodra GitHub Pages aan staat)

## Inhoud

| Map | Bestanden |
|---|---|
| `logo/` | `mop-logo-mark.svg` (beeldmerk), `mop-logo-horizontaal.svg` + `-donker`, `mop-footer.svg` + `-donker`, `mop-logo-512.png` |
| `icons/` | `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png` |
| `footer/` | `mop-footer.js`: het web component `<mop-footer>` |

## Footer in een app

```html
<script src="https://mismi65.github.io/mop-brand/footer/mop-footer.js" defer></script>
<mop-footer></mop-footer>                <!-- lichte achtergrond -->
<mop-footer theme="dark"></mop-footer>   <!-- donkere achtergrond -->
<mop-footer theme="auto"></mop-footer>   <!-- volgt licht/donker van het apparaat -->
```

Opties: `label="Gemaakt door"` (of `label=""` voor alleen het logo), `href="https://…"`, `size="24"` (logohoogte in px, standaard 28).

In React werkt dezelfde tag: zet het script in `index.html` en gebruik `<mop-footer />` in je component.

Het logo zit in het script zelf, dus er zijn geen losse afbeeldingen nodig.

## Favicon

```html
<link rel="icon" href="https://mismi65.github.io/mop-brand/icons/favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="https://mismi65.github.io/mop-brand/icons/apple-touch-icon.png">
```

Gebruik het MOP-favicon alleen voor apps zonder eigen merk (TeamTune en MoralCompass houden hun eigen icoon).

## Kleuren

Rood `#E53935` · Oranje `#FB8C00` · Geel `#FDD835` · Groen `#43A047` · Blauw `#1E88E5` · Inkt `#2B2730` · Grijs `#6B6670`

Letter: Inter (ExtraBold voor "MOP", Regular voor de ondertitel).

## Regels

- Footer-variant onderaan apps, standaard 28 px hoog, nooit kleiner dan 20 px.
- Op donkere achtergrond de donkere variant.
- In TeamTune en MoralCompass is MOP de bescheiden afzender: klein, onderaan, nooit naast of boven hun eigen logo.
- Niet uitrekken, herkleuren of versieren; houd rondom minstens één kleurstreek-breedte vrij.

Het beeldmerk is gebaseerd op een schilderij van Mike (december 2026): ideeën die uit een hoofd ontspruiten.
