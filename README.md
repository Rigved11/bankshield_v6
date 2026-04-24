# 🛡️ BankShield Pro v5

**AI-Powered UPI Fraud Detection Platform for India**

![Version](https://img.shields.io/badge/version-5.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178c6.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

---

## 🌟 Overview

BankShield Pro is a comprehensive UPI fraud detection platform designed specifically for India's digital payment ecosystem. Built with React, TypeScript, and Tailwind CSS, it provides real-time fraud analysis, payment monitoring, and WhatsApp integration for seamless communication.

## ✨ Features

### v5.0 — WhatsApp Integration (Latest)
- 📱 **WhatsApp Sharing** — Share receipts, alerts, and reports
- 💳 **Make Payment Page** — Send/receive money with QR codes
- 🇮🇳 **India Flag Logo** — Tricolor branding with Ashoka Chakra
- 🔒 **Real-time Fraud Detection** — AI-powered risk scoring
- 📊 **Payment Tracking** — Complete transaction monitoring

### v4.0 — India-Ready Features
- 📷 **QR Code Scanner** — Scan UPI payment QR codes
- 🌍 **Multilingual Support** — English, Hindi, Marathi
- 📤 **Template Import/Export** — JSON-based templates
- ✅ **VPA Validation** — Real-time UPI ID verification

### Core Features
- 🛡️ **Fraud Detection Engine** — 0-1000 risk scoring
- 📊 **Admin Dashboard** — Real-time metrics and KPIs
- 🎨 **Dark Mode** — System preference detection
- 📱 **Mobile Responsive** — Optimized for all devices
- 🔐 **Type-Safe** — Full TypeScript coverage

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ or Bun 1.0+
- npm, pnpm, or yarn

### Installation

```bash
# Clone or extract
cd bankshield-pro-v5

# Install dependencies
npm install
# or
pnpm install
# or
yarn install

# Start development server
npm run dev

# Open browser
http://localhost:5173
```

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
bankshield-pro-v5/
├── src/
│   ├── components/
│   │   ├── bankshield/           # Custom components
│   │   │   ├── WhatsAppShare.tsx
│   │   │   ├── QRScanner.tsx
│   │   │   ├── LanguageSelector.tsx
│   │   │   ├── RiskBadge.tsx
│   │   │   └── IndiaFlag.tsx
│   ├── pages/                    # Page components
│   │   ├── AdminOverview.tsx
│   │   ├── MakePayment.tsx
│   │   ├── PayDetect.tsx
│   │   └── ...
│   ├── lib/                      # Utilities
│   │   ├── bankshield-utils.ts
│   │   ├── whatsapp-utils.ts
│   │   ├── template-utils.ts
│   │   └── constants.ts
│   ├── types/                    # TypeScript types
│   │   └── bankshield.ts
│   ├── i18n.ts                   # i18n configuration
│   ├── App.tsx                   # Main app
│   └── main.tsx                  # Entry point
├── public/                       # Static assets
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🎯 Key Features Guide

### 1. Make Payment Page

**Location**: Second tab in navigation (🇮🇳 icon)

**Features**:
- Send/receive money modes
- QR code scanning for merchants
- Real-time VPA validation
- UPI app selection (GPay, PhonePe, etc.)
- Risk meter with fraud analysis
- WhatsApp receipt sharing

**Usage**:
1. Click "Make Payment" tab
2. Choose Send or Receive mode
3. Enter VPA and amount
4. For sending: Scan QR or select UPI app
5. For receiving: Generate QR code
6. Complete payment

### 2. WhatsApp Integration

**Available on**: All transaction rows, templates, payment receipts

**Features**:
- One-click sharing to WhatsApp
- Pre-formatted messages
- Mobile-optimized layout
- Security details included
- Fraud alerts with warnings

**Usage**:
1. Find green WhatsApp button (💬 icon)
2. Click to open WhatsApp
3. Message is pre-filled
4. Select contact or group
5. Send!

### 3. QR Code Scanner

**Available on**: Make Payment page, Pay & Detect page

**Features**:
- Camera-based scanning
- Real-time detection (1-2 seconds)
- UPI protocol validation
- Fraud warnings
- VPA verification

**Usage**:
1. Click QR icon (📷)
2. Grant camera permission
3. Point at QR code
4. Wait for auto-detection
5. Review and confirm

### 4. Multilingual Support

**Languages**: English, Hindi (हिन्दी), Marathi (मराठी)

**Usage**:
1. Click language button (🌐) in header
2. Select your language
3. UI updates instantly
4. Preference saved automatically

---

## 🎨 Design System

### Color Palette

```css
/* Primary Colors */
--primary: #2563eb (Blue)
--success: #22c55e (Green)
--warning: #f59e0b (Amber)
--destructive: #ef4444 (Red)

/* India Flag Colors */
--saffron: #FF9933
--white: #FFFFFF
--green: #138808
--navy: #000080 (Chakra)
```

### Typography

- **Font Family**: DM Sans, system fonts
- **Weights**: Regular (400), Medium (500), Semibold (600), Bold (700)
- **Scale**: xs, sm, base, lg, xl, 2xl, 3xl

---

## 🔧 Configuration

### Environment Variables

No environment variables required! The app works out of the box.

### Optional Customization

**Change App Name**:
Edit `src/App.tsx` line 75:
```tsx
<h1>Your App Name</h1>
```

**Change Colors**:
Edit `src/index.css` CSS variables

**Add UPI Apps**:
Edit `src/lib/constants.ts`

---

## 📱 Mobile Experience

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

### Mobile Features
- ✅ Touch-friendly buttons (44x44px)
- ✅ Swipe gestures
- ✅ Responsive tables
- ✅ Mobile-optimized forms
- ✅ Portrait layout priority

---

## 🧪 Testing

```bash
# Lint code
npm run lint

# Type check
npm run type-check

# Build
npm run build

# Preview production build
npm run preview
```

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload dist/ folder
```

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 5173
CMD ["npm", "run", "preview"]
```

---

## 🐛 Troubleshooting

### Dependencies won't install
```bash
rm -rf node_modules package-lock.json
npm install
```

### Port 5173 already in use
Edit `vite.config.ts`:
```ts
export default defineConfig({
  server: { port: 3000 }
})
```

### WhatsApp doesn't open
- Install WhatsApp on device
- Check browser allows external apps
- Try WhatsApp Web
- Disable popup blocker

### QR scanner not working
- Grant camera permission
- Use HTTPS (required for camera)
- Try Chrome browser
- Check camera not used by another app

---

## 📊 Performance

- **Bundle Size**: ~321 KB (compressed)
- **First Paint**: < 1s
- **Interactive**: < 2s
- **Full Load**: < 3s

### Optimization
- ✅ Code splitting
- ✅ Lazy loading
- ✅ Tree shaking
- ✅ Minification
- ✅ Asset optimization

---

## 🔒 Security

### Features
- ✅ Real-time fraud detection
- ✅ VPA validation
- ✅ QR code verification
- ✅ Risk scoring (0-1000)
- ✅ Pattern analysis

### Best Practices
- ✅ No sensitive data in localStorage
- ✅ Client-side validation
- ✅ Secure WhatsApp sharing
- ✅ HTTPS recommended
- ✅ No API keys required

---

## 🛠️ Tech Stack

- **React 18** — UI framework
- **TypeScript 5.4** — Type safety
- **Tailwind CSS 3.4** — Styling
- **Vite** — Build tool
- **i18next** — Internationalization
- **html5-qrcode** — QR scanning
- **Recharts** — Data visualization

---

## 📝 License

MIT License — Free for personal and commercial use

---

## 🙏 Support

- **Documentation**: See included docs folder
- **Issues**: Create an issue on GitHub
- **Questions**: Stack Overflow with tag `bankshield`

---

## 🎉 Credits

Built with ❤️ for India's UPI ecosystem

**Version**: 5.0.0  
**Last Updated**: April 2026  
**Made in India** 🇮🇳

---

**Enjoy building with BankShield Pro!** 🛡️
