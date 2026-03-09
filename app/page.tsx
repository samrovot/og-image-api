'use client';

import { useState } from 'react';

const templates = [
  { id: 'tech-blog', name: 'Tech Blog', emoji: '📝' },
  { id: 'startup', name: 'Startup', emoji: '🚀' },
  { id: 'product-launch', name: 'Product Launch', emoji: '🎉' },
  { id: 'personal-brand', name: 'Personal Brand', emoji: '👤' },
  { id: 'event', name: 'Event', emoji: '📅' },
];

export default function Home() {
  const [title, setTitle] = useState('Build Beautiful OG Images in Seconds');
  const [subtitle, setSubtitle] = useState('Generate custom social media preview images with our simple API');
  const [author, setAuthor] = useState('');
  const [template, setTemplate] = useState('tech-blog');
  const [bgColor, setBgColor] = useState('');
  const [textColor, setTextColor] = useState('');
  const [accentColor, setAccentColor] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const generateImageUrl = () => {
    const params = new URLSearchParams({
      title,
      template,
    });
    if (subtitle) params.append('subtitle', subtitle);
    if (author) params.append('author', author);
    if (bgColor) params.append('bgColor', bgColor);
    if (textColor) params.append('textColor', textColor);
    if (accentColor) params.append('accentColor', accentColor);

    return `/api/generate?${params.toString()}`;
  };

  const handleGenerate = () => {
    const url = generateImageUrl();
    setImageUrl(url);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-black text-white mb-4">
            OG Image Generator API
          </h1>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto mb-8">
            Create stunning Open Graph images for your website with a simple API call.
            Perfect for blogs, landing pages, and social media.
          </p>
          <div className="flex gap-4 justify-center">
            <a
              href="/docs"
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-lg transition"
            >
              Read Documentation
            </a>
            <a
              href="#pricing"
              className="bg-white hover:bg-gray-100 text-purple-900 font-bold py-3 px-8 rounded-lg transition"
            >
              View Pricing
            </a>
          </div>
        </div>

        {/* Playground */}
        <div className="bg-slate-800 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-6">🎨 Live Playground</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Controls */}
            <div className="space-y-4">
              <div>
                <label className="block text-white font-semibold mb-2">Template</label>
                <div className="grid grid-cols-2 gap-2">
                  {templates.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setTemplate(t.id)}
                      className={`p-3 rounded-lg font-semibold transition ${
                        template === t.id
                          ? 'bg-purple-600 text-white'
                          : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                      }`}
                    >
                      {t.emoji} {t.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-700 text-white p-3 rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none"
                  placeholder="Your amazing title"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Subtitle</label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  className="w-full bg-slate-700 text-white p-3 rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none"
                  placeholder="Optional subtitle"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2">Author</label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="w-full bg-slate-700 text-white p-3 rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none"
                  placeholder="Optional author name"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-white font-semibold mb-2 text-sm">Background</label>
                  <input
                    type="text"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    className="w-full bg-slate-700 text-white p-2 rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none text-sm"
                    placeholder="#000000"
                  />
                </div>
                <div>
                  <label className="block text-white font-semibold mb-2 text-sm">Text</label>
                  <input
                    type="text"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    className="w-full bg-slate-700 text-white p-2 rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none text-sm"
                    placeholder="#ffffff"
                  />
                </div>
                <div>
                  <label className="block text-white font-semibold mb-2 text-sm">Accent</label>
                  <input
                    type="text"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-full bg-slate-700 text-white p-2 rounded-lg border border-slate-600 focus:border-purple-500 focus:outline-none text-sm"
                    placeholder="#6366f1"
                  />
                </div>
              </div>

              <button
                onClick={handleGenerate}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition"
              >
                Generate Preview
              </button>

              {imageUrl && (
                <div className="bg-slate-700 p-4 rounded-lg">
                  <p className="text-white font-semibold mb-2">API URL:</p>
                  <code className="text-purple-300 text-xs break-all block mb-2">
                    {window.location.origin + imageUrl}
                  </code>
                  <button
                    onClick={() => copyToClipboard(window.location.origin + imageUrl)}
                    className="text-sm bg-slate-600 hover:bg-slate-500 text-white px-4 py-2 rounded transition"
                  >
                    Copy URL
                  </button>
                </div>
              )}
            </div>

            {/* Preview */}
            <div>
              <label className="block text-white font-semibold mb-2">Preview</label>
              <div className="bg-slate-700 rounded-lg overflow-hidden aspect-[1.91/1] flex items-center justify-center">
                {imageUrl ? (
                  <img
                    src={imageUrl}
                    alt="Generated OG Image"
                    className="w-full h-full object-cover"
                    key={imageUrl}
                  />
                ) : (
                  <p className="text-gray-400">Click "Generate Preview" to see your image</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="bg-slate-800 p-6 rounded-xl">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-white mb-2">Lightning Fast</h3>
            <p className="text-purple-200">
              Generate images in under 200ms with edge computing on Vercel's global network.
            </p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-xl font-bold text-white mb-2">Beautiful Templates</h3>
            <p className="text-purple-200">
              5 professionally designed templates with full customization support.
            </p>
          </div>
          <div className="bg-slate-800 p-6 rounded-xl">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-bold text-white mb-2">Developer-Friendly</h3>
            <p className="text-purple-200">
              Simple REST API, comprehensive docs, and generous free tier to get started.
            </p>
          </div>
        </div>

        {/* Pricing */}
        <div id="pricing" className="mt-16">
          <h2 className="text-4xl font-black text-white text-center mb-12">Simple, Transparent Pricing</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-800 p-8 rounded-xl border-2 border-slate-700">
              <h3 className="text-2xl font-bold text-white mb-2">Free</h3>
              <p className="text-purple-200 mb-4">Perfect for trying out</p>
              <div className="text-4xl font-black text-white mb-6">$0<span className="text-lg font-normal">/month</span></div>
              <ul className="space-y-3 mb-8">
                <li className="text-purple-200">✓ 100 images/month</li>
                <li className="text-purple-200">✓ All 5 templates</li>
                <li className="text-purple-200">✓ Small watermark</li>
                <li className="text-purple-200">✓ API access</li>
              </ul>
              <button className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition">
                Get Started
              </button>
            </div>

            <div className="bg-purple-600 p-8 rounded-xl border-2 border-purple-500 transform scale-105">
              <h3 className="text-2xl font-bold text-white mb-2">Pro</h3>
              <p className="text-purple-100 mb-4">For serious projects</p>
              <div className="text-4xl font-black text-white mb-6">$9<span className="text-lg font-normal">/month</span></div>
              <ul className="space-y-3 mb-8">
                <li className="text-white">✓ 10,000 images/month</li>
                <li className="text-white">✓ All 5 templates</li>
                <li className="text-white">✓ No watermark</li>
                <li className="text-white">✓ Priority support</li>
              </ul>
              <button className="w-full bg-white hover:bg-gray-100 text-purple-600 font-bold py-3 rounded-lg transition">
                Start Pro Trial
              </button>
            </div>

            <div className="bg-slate-800 p-8 rounded-xl border-2 border-slate-700">
              <h3 className="text-2xl font-bold text-white mb-2">Business</h3>
              <p className="text-purple-200 mb-4">For scaling teams</p>
              <div className="text-4xl font-black text-white mb-6">$29<span className="text-lg font-normal">/month</span></div>
              <ul className="space-y-3 mb-8">
                <li className="text-purple-200">✓ 100,000 images/month</li>
                <li className="text-purple-200">✓ Custom templates</li>
                <li className="text-purple-200">✓ No watermark</li>
                <li className="text-purple-200">✓ Dedicated support</li>
              </ul>
              <button className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition">
                Contact Sales
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-950 py-8 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p className="text-purple-200">
            Built with ❤️ using <a href="https://vercel.com/docs/functions/edge-functions/og-image-generation" className="text-purple-400 hover:text-purple-300">@vercel/og</a>
          </p>
          <p className="text-purple-300 text-sm mt-2">© 2026 OG Image API</p>
        </div>
      </footer>
    </main>
  );
}
