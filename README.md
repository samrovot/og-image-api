# OG Image Generator API

A fast, beautiful Open Graph image generation API built with Next.js and @vercel/og.

## Features

- ⚡ Lightning-fast edge generation (sub-200ms)
- 🎨 5 professionally designed templates
- 🎯 Simple REST API (GET/POST)
- 💅 Fully customizable (colors, text, templates)
- 🚀 Deployed on Vercel Edge Functions (free tier)
- 📖 Comprehensive documentation
- 🎮 Live playground for testing

## Templates

1. **Tech Blog** - Dark theme perfect for technical content
2. **Startup** - Clean, centered gradient design
3. **Product Launch** - Bold announcement style with emoji
4. **Personal Brand** - Professional personal branding with avatar
5. **Event** - Vibrant event promotion design

## Quick Start

### Local Development

1. Clone the repository:
```bash
git clone <your-repo-url>
cd og-image-api
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

Or manually:

```bash
npm install -g vercel
vercel
```

## API Usage

### Basic GET Request

```
https://your-domain.vercel.app/api/generate?title=Hello+World&template=tech-blog
```

### POST Request (JavaScript)

```javascript
const response = await fetch('https://your-domain.vercel.app/api/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    title: 'My Awesome Post',
    subtitle: 'A great description',
    template: 'tech-blog',
    author: 'Jane Doe'
  })
});

const imageBlob = await response.blob();
```

### HTML Meta Tags

```html
<meta property="og:image" content="https://your-domain.vercel.app/api/generate?title=My+Page&template=startup" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
```

## Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `title` | string | Yes | Main heading text |
| `template` | string | Yes | Template ID: `tech-blog`, `startup`, `product-launch`, `personal-brand`, `event` |
| `subtitle` | string | No | Supporting text |
| `author` | string | No | Author name |
| `bgColor` | string | No | Background color (hex) |
| `textColor` | string | No | Text color (hex) |
| `accentColor` | string | No | Accent color (hex) |
| `watermark` | boolean | No | Show watermark (default: true) |

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Image Generation**: @vercel/og (Satori)
- **Styling**: Tailwind CSS
- **Deployment**: Vercel Edge Functions
- **Payments**: Stripe (planned)

## Pricing

- **Free**: 100 images/month with watermark
- **Pro** ($9/mo): 10,000 images/month, no watermark
- **Business** ($29/mo): 100,000 images/month, custom templates

## License

MIT

## Author

Built with ❤️ for the indie dev community
