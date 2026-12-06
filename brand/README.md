# Huurbaken identity

The symbol uses a roof, an open doorway and a cross-shaped transom on a 64-unit drawing grid. Its silhouette sits on a horizontal baseline so it can be paired with the Newsreader wordmark, outlined at weight 550 with hand-adjusted spacing and a small roof peak in the H crossbar. Use the horizontal mark on light surfaces, reversed on ink, and mono where only one ink is available. Keep at least one doorway width of clear space around the mark, approximately one fifth of its height. Use the full mark from 120 CSS px wide and the compact mark from 16 px.

| Colour  | Hex       | RGB           | Role                             | WCAG contrast                                       |
| ------- | --------- | ------------- | -------------------------------- | --------------------------------------------------- |
| Ink     | `#192F29` | 25, 47, 41    | Headings, body text, footer      | 13.12:1 on Paper, 13.98:1 on White, 11.71:1 on Sage |
| Paper   | `#F8F6EF` | 248, 246, 239 | Main background, reverse text    | 13.12:1 on Ink                                      |
| White   | `#FFFDFA` | 255, 253, 250 | Form and card surface, CTA text  | 6.28:1 on Brick                                     |
| Brick   | `#99472E` | 153, 71, 46   | Actions, labels, rule accents    | 5.89:1 on Paper, 6.28:1 on White, 5.26:1 on Sage    |
| Muted   | `#53645B` | 83, 100, 91   | Secondary text                   | 5.81:1 on Paper, 6.19:1 on White, 5.18:1 on Sage    |
| Sage    | `#E6EBE0` | 230, 235, 224 | Section and progress backgrounds | 11.71:1 with Ink                                    |
| Line    | `#D8DBD0` | 216, 219, 208 | Decorative dividers              | Decorative                                          |
| Light   | `#DEE8DD` | 222, 232, 221 | Supporting text on dark surfaces | 11.28:1 on Ink                                      |
| Error   | `#982D27` | 152, 45, 39   | Validation text                  | 7.55:1 on White                                     |
| Transom | `#EDAB8B` | 237, 171, 139 | Reverse-mark and social artwork  | Decorative                                          |
| Control | `#79887D` | 121, 136, 125 | Input border                     | 3.45:1 against Paper                                |

Ink and paper evoke the contrast of a printed property prospectus. Brick marks the primary action and picks up the brickwork in the central façade. Sage defines the property and enquiry sections without introducing another action colour. Newsreader gives the headlines a compact editorial shape, while Manrope keeps long Dutch labels and compact navigation legible.

| Family              | Source and licence                    | Weights used       |
| ------------------- | ------------------------------------- | ------------------ |
| Newsreader Variable | Fontsource, SIL Open Font License 1.1 | 500                |
| Manrope Variable    | Fontsource, SIL Open Font License 1.1 | 400, 550, 750, 800 |

Headlines run from 49.6–96 px, section headings from 37.6–64 px, supporting headings from 25–35 px, and body text starts at 16 px. Use the wordmark SVG as supplied for consistent spacing and outlines. To regenerate the favicon family, run `npm run icons`.
