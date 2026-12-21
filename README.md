# OpenStreetMap Sound Demo Series

音楽に合わせて街の建物が伸び縮みする地図デモ、3つの実装を紹介するサイトです。[Astro](https://astro.build/) で作っています。

- [osm-sound-demo](https://github.com/smellman/osm-sound-demo)（MapLibre GL JS）
- [osm-sound-demo-navara](https://github.com/smellman/osm-sound-demo-navara)（MapLibre Navara）
- [osm-sound-demo-slint](https://github.com/smellman/osm-sound-demo-slint)（mln-rs + Slint）

## 開発

```bash
pnpm install
pnpm dev        # http://localhost:4321/openstreetmap-sound-demo-series/
pnpm build      # 型チェックをして dist/ に出力
pnpm preview
```

## 公開

`main` にpushすると、GitHub Actions（`.github/workflows/main.yml`）がビルドして [GitHub Pages](https://smellman.github.io/openstreetmap-sound-demo-series/) に公開します。公開先のURLは `astro.config.mjs` の `site` と `base` で決まります。

## 構成

- `src/i18n/ja.ts`、`src/i18n/en.ts`: 日本語（`/`）と英語（`/en/`）の文言。片方に項目を足すと、もう片方にも必要になります（型チェックで分かります）
- `src/data/editions.ts`: 各版のリンクと街の座標
- `src/data/levels.json`: `slint` の映像と1フレームずつ対応する、16音域の強さ（30fps、0〜255）。映像を差し替えるときは一緒に更新してください
- `public/media/`: 3つの版を実際に動かして撮った映像（音声なし）

## クレジット

- 地図: © OpenStreetMap contributors、© OpenMapTiles、タイル配信 OpenStreetMap Japan
- 映像で使った曲: miii「byoooki the lovegirl」（[Otherman Records](https://www.otherman-records.com/releases/OTMN004)、CC BY-NC 2.1 JP）
