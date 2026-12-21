import type { Text } from '.'

export const ja: Text = {
  language: '日本語',
  description:
    '音楽に合わせて街の建物が伸び縮みする地図デモ。MapLibre GL JS、MapLibre Navara、mln-rs + Slintの3つの実装を紹介します。',
  ogImage: 'og.jpg',
  nav: {
    label: 'ページ内',
    how: 'しくみ',
    compare: '比較',
    pause: '映像を止める',
    play: '映像を動かす',
  },
  intro:
    '音楽に合わせて、街の建物が伸び縮みする地図のデモです。同じアイデアを、3つの異なる技術で作りました。下の映像は、同じ東京・丸の内を同じ曲で動かしたものです。',
  github: 'GitHubで見る',
  editions: {
    maplibre: {
      title: 'MapLibre GL JS 版',
      lead: 'シリーズの原点となるWeb版です。白黒の地図の上で建物が音に合わせて伸び縮みし、光の色が少しずつ移り変わります。ブラウザで開けばすぐに遊べます。',
      action: 'デモを開く',
      points: [
        {
          title: '16の高さ、16の音域',
          body: '建物を高さごとに16のレイヤーに分け、それぞれを1つの周波数帯域で動かします。',
        },
        {
          title: 'ウェーブモード',
          body: '画面の中心から80m幅の輪を24本広げ、ビートを波紋のように外へ伝えます。',
        },
        {
          title: 'PMTilesを直接読み込み',
          body: 'OpenStreetMap Japanが配信する1つのplanet.pmtilesから、必要な部分だけを読み込みます。',
        },
        {
          title: 'カラフルモード',
          body: 'パレットのボタンを押すと、16のレイヤーを1つずつ別の色で塗り分けます。ウェーブモードでは、24本の輪がそれぞれ別の色になります。',
        },
      ],
      alt: 'MapLibre GL JS版の画面。白黒の地図の上に、半透明の建物が色のついた光を受けて伸びている。途中でカラフルモードに切り替わり、建物が高さごとに赤、青、黄色、紫などに塗り分けられる。',
    },
    navara: {
      title: 'MapLibre Navara 版',
      lead: 'Rust/WASMのGISコアとThree.jsを組み合わせた3D地図エンジン、MapLibre Navaraへの移植です。夜の模型のような街が、陰影と光をまとって動きます。',
      action: 'デモを開く',
      points: [
        {
          title: '街の形を保ったまま踊る',
          body: '建物1棟ごとに高さを計算し、本来の高さを基準に伸ばします。動いていても、どこの街かが分かります。',
        },
        {
          title: 'ビートで光る',
          body: '建物は、自分の音域のビートに合わせて、その音域の色で光ります。低い街並みは低音で、高層ビルは高音で光ります。アンビエントオクルージョンが建物の間に影を落とします。',
        },
        {
          title: '輪郭、道路、地面も光る',
          body: '強いビートでは、建物の輪郭と屋根の線が一瞬だけ光ります。道路は低音に合わせて光り、強い低音が来ると、画面の中心から地面に光の輪が広がります。',
        },
        {
          title: '道路を走る光',
          body: '幹線道路には、上から見た車のライトのような白と赤の光が、左側通行で走ります。ビートの間は一定の速さで流れ、低音が来ると一気に加速します。',
        },
        {
          title: '音で揺れる水と木',
          body: '川や湾には専用の水マテリアルを使い、皇居や社寺の森には木を立てています。音が大きいほど波が荒くなり、木も強く揺れます。',
        },
      ],
      alt: 'MapLibre Navara版の画面。暗い地図の上に、影をつけた不透明な建物が、それぞれ違う色に光り、輪郭が光って浮かび上がる。道路には白と赤の小さな光が走っている。',
    },
    slint: {
      title: 'mln-rs + Slint 版',
      lead: 'ブラウザを使わないネイティブアプリです。地図はMapLibreのRust製レンダラーmln-rs、画面はSlint、音はrodioが担当します。全画面で開き、ゲームパッドで操縦できます。手元の音楽ファイルも鳴らせます。',
      action: 'ダウンロード',
      points: [
        {
          title: 'ゲームパッドで演奏する',
          body: 'スティックで街を飛び、Aで一気に引く「ドロップ」、Bで一回転する「オービット」を決められます。',
        },
        {
          title: '高さで塗り分ける',
          body: '光で染める表示と、建物の高さごとに色を変える表示を切り替えられます。分割数は16と64から選べます。',
        },
        {
          title: 'デスクトップからモバイルまで',
          body: 'macOS、Linux、Windows用のバイナリを配布しています。iOSとAndroidはソースからビルドできます。',
        },
      ],
      alt: 'mln-rs + Slint版の画面。白黒の地図の上で、建物が高さごとに水色、青、紫、黄色などに塗り分けられている。',
    },
  },
  localMusic: {
    title: '手元の音楽で街を動かす「Local Music」',
    body: [
      '「Local Music」ボタンを押すと、曲の一覧がOtherman Recordsのカタログから手元のアルバムに切り替わります。FLAC、MP3、AAC（.m4a / .aac）に対応し、タグを読んでアルバムごとにまとめます。',
      'Linuxでは<code>~/Music</code>を自動で読み込みます。macOSでは、環境変数<code>OSM_SOUND_DEMO_MUSIC</code>で音楽フォルダを指定すると使えます。iOSとAndroidでは使えません。',
    ],
  },
  build: {
    title: 'ソースから動かす',
    note: '配布バイナリには署名がありません。macOSでは、展開後に<code>xattr -d com.apple.quarantine osm-sound-demo-slint</code>を実行してから起動してください。',
  },
  how: {
    title: '音が建物の高さになるまで',
    body: [
      '再生中の音を16の音域に分け、音域ごとの強さを測ります。その値を、建物の表示上の高さに割り当てます。低い音は背の低い建物を、高い音は超高層ビルを動かします。',
      '下のグラフは、映像と同じ曲をmln-rs + Slint版の解析器に通した実際の値です。棒の色は、映像の建物の色と対応しています。',
    ],
    videoAlt: 'mln-rs + Slint版の映像。グラフと同じタイミングで建物が伸び縮みする。',
    chartAlt:
      '16の音域の強さを、建物の高さに換算して示す棒グラフ。左が低い音、右が高い音。',
    low: '低い建物',
    high: '高い建物',
  },
  compare: {
    title: '3つの実装を比べる',
    label: '3つの実装の比較表',
    rows: [
      ['動く場所', 'ブラウザ', 'ブラウザ', 'macOS / Linux / Windows / iOS / Android'],
      ['言語', 'TypeScript', 'TypeScript', 'Rust、Slint'],
      ['地図の描画', 'MapLibre GL JS', 'MapLibre Navara（Rust/WASM + Three.js）', 'mln-rs（wgpu）'],
      ['地図の見た目', '白黒のトナースタイル', 'コードで組んだ暗い配色', '白黒のトナースタイル'],
      [
        '再生できる曲',
        'Otherman Records',
        'Otherman Records',
        'Otherman Records、手元のFLAC / MP3 / AAC（Linux、macOS）',
      ],
      ['音の再生と解析', 'Web Audio API', 'Web Audio API', 'rodio + 自前のFFT'],
      ['音域の分け方', '等間隔で16分割', '等間隔で16分割', '対数で16分割'],
      ['操作', 'マウス、タッチ', 'マウス、タッチ', 'マウス、タッチ、キーボード、ゲームパッド'],
      ['コードのライセンス', 'MIT', 'BSD 3-Clause', 'MIT'],
    ],
  },
  cities: {
    title: '好きな街で鳴らす',
    body: 'どの版にも、12の街へ飛ぶメニューがあります。下のリンクは、MapLibre GL JS版をその街で開きます。曲を選んで再生してください。',
    names: {
      tokyo: '東京',
      osaka: '大阪',
      sapporo: '札幌',
      hiroshima: '広島',
      fukuoka: '福岡',
      sendai: '仙台',
      kyoto: '京都',
      shimane: '島根',
      firenze: 'フィレンツェ',
      prishtina: 'プリシュティナ',
      nairobi: 'ナイロビ',
      manila: 'マニラ',
    },
  },
  vj: {
    title: 'VJとして使う',
    body: [
      '3つの版はどれもVJモードを備えています。内蔵プレイヤーの代わりに音声入力を解析するので、DJやライブの音に街を反応させて、そのまま投影できます。',
      'パソコンで鳴っている音を使うには、macOSならLoopback.app、LinuxならPipeWireとHelvumで、出力を入力へつなぎます。Web版のVJモードはデスクトップのブラウザ向けです。',
    ],
  },
  credits: [
    {
      title: '音楽',
      body: 'デモに付属する曲はすべて<a href="https://www.otherman-records.com/">Otherman Records</a>の作品です（CC BY-NC 2.1 JP）。このページの映像は<a href="https://www.otherman-records.com/releases/OTMN004">miii「byoooki the lovegirl」</a>で動かしています。',
    },
    {
      title: '地図',
      body: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>、<a href="https://openmaptiles.org/">© OpenMapTiles</a>。タイルは<a href="https://openstreetmap.jp/">OpenStreetMap Japan</a>が配信しています。',
    },
    {
      title: '制作',
      body: '<a href="https://github.com/smellman">Taro Matsuzawa（smellman）</a>。元になったアイデアは、Mapboxのサンプル<a href="https://docs.mapbox.com/mapbox-gl-js/example/dancing-buildings/">Dancing buildings</a>です。',
    },
  ],
}
