# Christmas Island

Christmas Island is an interactive 3D holiday web application created by Tervux Technologies. It presents a stylized snowy island environment in WebGL where visitors can explore the 3D scene and generate personalized Christmas greeting links to share with friends and family.

## Preview

### Interactive 3D Island View

![Christmas Island 3D Environment](./docs/images/christmas-island-3d-view.jpg)

### Personalized Greeting Generator & Countdown

![Christmas Island Greeting Card](./docs/images/christmas-island-wish-card.jpg)

## Key Features

- **Interactive 3D Island Environment**: Built with Three.js and React Three Fiber, loading a web-optimized Draco-compressed GLB scene (`web/public/models/Christmas_Island.glb`) with local Draco WASM decoders (`web/public/draco/`).
- **Festive Visual Effects**: Dynamic multi-channel blinking Christmas tree and mansion lights, continuous snowfall, luminous ocean water with a coastal ice shelf, sky banner balloons, and interactive falling balloons.
- **Personalized Greeting Links**: Visitors enter the recipient name (`to`) and sender name (`from`) to generate a shareable URL (`/?to=Amina&from=Juma`) with direct WhatsApp sharing and one-click link copying.
- **Dynamic Host Domain Detection**: Generated share links automatically detect the active domain (`window.location.origin` in the browser and Vercel environment URLs during build), so links adapt automatically to any Vercel `.vercel.app` subdomain or custom domain without hardcoding.
- **3D Gift Box Reveal**: Recipients opening a shared link are greeted with an interactive 3D gift box animation that opens with confetti to reveal the Christmas message and sender name.
- **Mobile & Desktop Responsive**: Adaptive camera field-of-view and orbit distance on mobile viewports (`< 768px`) alongside compact UI cards, navigation controls, and 60 FPS mobile GPU optimizations.
- **Synthesized Holiday Audio**: Lightweight Web Audio API Jingle Bells chime loop enabled by default with a mute/unmute toggle.

## Tech Stack

- **Framework**: Next.js 15 (App Router, Static Export)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3 + Outfit Google Font
- **3D Engine**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **State & Utilities**: Zustand, Lucide React, `canvas-confetti`

## Project Structure

```text
Christmass-3D-Island/
├── docs/
│   └── images/                 # Website preview screenshots for README
├── web/
│   ├── public/
│   │   ├── draco/              # Bundled Draco WASM/JS decoders
│   │   └── models/
│   │       └── Christmas_Island.glb
│   ├── src/
│   │   ├── app/                # Next.js App Router pages and layout
│   │   ├── components/         # 3D scene, camera, wishes, navigation, and UI components
│   │   ├── config/             # Site configuration and dynamic origin resolver
│   │   ├── lib/                # Wish link builder, WhatsApp sharing, validation, Web Audio
│   │   ├── store/              # Zustand application state
│   │   └── types/              # TypeScript interfaces
│   ├── next.config.ts
│   ├── package.json
│   └── tailwind.config.ts
└── README.md
```

## Local Development

1. Navigate to the `web` directory and install dependencies:

```bash
cd web
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open `http://localhost:3000` in your browser.

## Deploying to GitHub and Vercel

### 1. Push to GitHub

From the repository root (`Christmass-3D-Island`):

```bash
git init
git add .
git commit -m "Initial release of Christmas Island"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Heavy Blender production directories (`project/`, `exports/`, `renders/`, `screenshots/`, `assets/`), `node_modules/`, and build outputs (`.next/`, `out/`) are excluded via `.gitignore` so only clean source code and the optimized `1.56 MB` web model are pushed.

### 2. Deploy on Vercel

1. Sign in to Vercel and import your GitHub repository.
2. Set **Root Directory** to `web` in the Vercel import settings and click **Deploy**.
3. No environment variables are required. Every generated greeting link automatically uses the live Vercel domain assigned to your deployment (or any custom domain attached later).

## Organization

Built and maintained by **Tervux Technologies**.
