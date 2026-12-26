<p align="center"><img src="assets/images/icon.png" width="96" alt=""></p>
<h1 align="center">StudiujWŁodzi</h1>

<p align="center">
  <a href="https://github.com/konradxmalinowski/StudyLodz/actions/workflows/ci.yml"><img src="https://github.com/konradxmalinowski/StudyLodz/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/konradxmalinowski/StudyLodz/releases/latest"><img src="https://img.shields.io/github/v/release/konradxmalinowski/StudyLodz" alt="Latest release"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT license"></a>
</p>

An Android and iOS app for people who study in Łódź, Poland, or are about to. Universities, the city, scholarships, student
discounts and a cost of living calculator, all in Polish and all available offline. Only the campus map needs internet.

**[Android: APK](https://github.com/konradxmalinowski/StudyLodz/releases/latest/download/StudiujWLodzi.apk)** (7.0+) · **[iOS: unsigned IPA](https://github.com/konradxmalinowski/StudyLodz/releases/latest/download/StudiujWLodzi-unsigned.ipa)** (15.1+) · **[Website](https://konradxmalinowski.github.io/StudyLodz/en/)**

The app is not in the App Store. The IPA has to be signed with your own Apple ID before an iPhone accepts it, for
example with Sideloadly or AltStore.

| City | Universities | Costs | Discounts |
|---|---|---|---|
| ![About Łódź screen](docs/screenshots/lodz.png) | ![University list](docs/screenshots/study.png) | ![Cost calculator](docs/screenshots/costs.png) | ![Discount list](docs/screenshots/discounts.png) |

The app took a TOP 3 place among 13 teams at *APPetyt na studiowanie w Łodzi*, a hackathon run by the University of
Łódź during Łódź IT Days in November 2025.

## What is inside

- **Universities**: 6 public and art universities with their fields of study, a search box and filters
- **Łódź**: districts, places worth seeing and a map of the 6 campuses
- **Scholarships**: 4 national programmes with amounts and links to gov.pl
- **Costs**: four sliders (rent, food, transport, the rest) with a live total and chart
- **Discounts**: 17 partners in 6 categories
- Light and dark theme, tablet layouts

There is no account, no analytics and no backend. All content is TypeScript constants shipped with the app, so prices
and discounts are as fresh as the last release. [docs/DATA_SOURCES.md](docs/DATA_SOURCES.md) says where each value
comes from. If one is out of date, [open an issue](https://github.com/konradxmalinowski/StudyLodz/issues/new/choose).

## Run it

You need Node.js 20 or newer. For Android you also need Android Studio, for iOS a Mac with Xcode.

```bash
git clone https://github.com/konradxmalinowski/StudyLodz.git
cd StudyLodz
npm install
npm run web                  # browser
npx expo run:android         # emulator or phone
npx expo run:ios             # simulator
```

| Command | What it does |
|---|---|
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript in strict mode |
| `npm test` | Jest: data consistency, map pins, error boundary, text component |

## How it is built

React Native 0.81, Expo SDK 54, Expo Router, TypeScript, Reanimated 4. The map is MapLibre with OpenFreeMap tiles inside a
WebView.

```
app/          screens, one file per tab, plus the shared modal
components/   themed text and views, cards, map preview
constants/    all content: universities, campuses, discounts, colours
hooks/        theme with a saved override, breakpoints
website/      static landing page, deployed to GitHub Pages
docs/         architecture, screens, data sources, builds
```

Every pull request that touches the app builds it for both systems and opens each screen on an Android 14 emulator
([android.yml](.github/workflows/android.yml)) and an iPhone 16 simulator ([ios.yml](.github/workflows/ios.yml)). Releases are described in [docs/09-deployment.md](docs/09-deployment.md).

## Contributing

Data fixes are the most useful contribution. Start with [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md). Security reports
go through [SECURITY.md](SECURITY.md).

## License

The code is [MIT](LICENSE). The photos of Łódź in `assets/images` are not covered by it: do not reuse them outside
this project. Map data © OpenStreetMap contributors, tiles © OpenMapTiles, served by OpenFreeMap.
