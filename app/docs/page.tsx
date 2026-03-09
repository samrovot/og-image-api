export default function DocsPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="mb-8">
          <a href="/" className="text-purple-400 hover:text-purple-300 mb-4 inline-block">
            ← Back to Home
          </a>
          <h1 className="text-5xl font-black text-white mb-4">API Documentation</h1>
          <p className="text-xl text-purple-200">
            Learn how to integrate the OG Image Generator API into your application.
          </p>
        </div>

        <div className="bg-slate-800 rounded-2xl p-8 space-y-8">
          {/* Quick Start */}
          <section>
            <h2 className="text-3xl font-bold text-white mb-4">Quick Start</h2>
            <p className="text-purple-200 mb-4">
              Generate an OG image by making a GET or POST request to our API endpoint:
            </p>
            <div className="bg-slate-900 p-4 rounded-lg overflow-x-auto">
              <pre className="text-purple-300">
                <code>{`GET https://your-domain.vercel.app/api/generate?title=Hello+World&template=tech-blog`}</code>
              </pre>
            </div>
          </section>

          {/* Parameters */}
          <section>
            <h2 className="text-3xl font-bold text-white mb-4">Parameters</h2>
            <div className="space-y-4">
              <div className="bg-slate-700 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">
                  <code className="text-purple-300">title</code> <span className="text-red-400">*required</span>
                </h3>
                <p className="text-purple-200">The main heading text for your image.</p>
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">
                  <code className="text-purple-300">template</code> <span className="text-red-400">*required</span>
                </h3>
                <p className="text-purple-200 mb-2">The template style to use. Options:</p>
                <ul className="list-disc list-inside text-purple-200 space-y-1">
                  <li><code className="text-purple-300">tech-blog</code> - Dark theme for technical content</li>
                  <li><code className="text-purple-300">startup</code> - Clean, centered gradient design</li>
                  <li><code className="text-purple-300">product-launch</code> - Bold launch announcement style</li>
                  <li><code className="text-purple-300">personal-brand</code> - Professional personal branding</li>
                  <li><code className="text-purple-300">event</code> - Vibrant event promotion</li>
                </ul>
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">
                  <code className="text-purple-300">subtitle</code> <span className="text-gray-400">optional</span>
                </h3>
                <p className="text-purple-200">Supporting text below the title.</p>
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">
                  <code className="text-purple-300">author</code> <span className="text-gray-400">optional</span>
                </h3>
                <p className="text-purple-200">Author name to display on the image.</p>
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">
                  <code className="text-purple-300">bgColor</code> <span className="text-gray-400">optional</span>
                </h3>
                <p className="text-purple-200">
                  Custom background color (hex format, e.g., <code className="text-purple-300">#1e293b</code>).
                </p>
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">
                  <code className="text-purple-300">textColor</code> <span className="text-gray-400">optional</span>
                </h3>
                <p className="text-purple-200">
                  Custom text color (hex format, e.g., <code className="text-purple-300">#ffffff</code>).
                </p>
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">
                  <code className="text-purple-300">accentColor</code> <span className="text-gray-400">optional</span>
                </h3>
                <p className="text-purple-200">
                  Custom accent color for highlights (hex format, e.g., <code className="text-purple-300">#6366f1</code>).
                </p>
              </div>

              <div className="bg-slate-700 p-4 rounded-lg">
                <h3 className="text-xl font-semibold text-white mb-2">
                  <code className="text-purple-300">watermark</code> <span className="text-gray-400">optional</span>
                </h3>
                <p className="text-purple-200">
                  Set to <code className="text-purple-300">false</code> to remove watermark (Pro plan only).
                </p>
              </div>
            </div>
          </section>

          {/* Examples */}
          <section>
            <h2 className="text-3xl font-bold text-white mb-4">Examples</h2>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">Basic Usage (GET)</h3>
                <div className="bg-slate-900 p-4 rounded-lg overflow-x-auto">
                  <pre className="text-purple-300 text-sm">
                    <code>{`https://your-domain.vercel.app/api/generate?title=My+Awesome+Blog+Post&template=tech-blog`}</code>
                  </pre>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-2">With All Options (GET)</h3>
                <div className="bg-slate-900 p-4 rounded-lg overflow-x-auto">
                  <pre className="text-purple-300 text-sm">
                    <code>{`https://your-domain.vercel.app/api/generate?title=Product+Launch&subtitle=Coming+Soon&author=John+Doe&template=product-launch&bgColor=%231e293b&textColor=%23ffffff`}</code>
                  </pre>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-2">POST Request (JavaScript)</h3>
                <div className="bg-slate-900 p-4 rounded-lg overflow-x-auto">
                  <pre className="text-purple-300 text-sm">
                    <code>{`const response = await fetch('https://your-domain.vercel.app/api/generate', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    title: 'My Awesome Blog Post',
    subtitle: 'Learn how to build amazing things',
    template: 'tech-blog',
    author: 'Jane Smith'
  })
});

const imageBlob = await response.blob();
// Use the image blob as needed`}</code>
                  </pre>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-white mb-2">HTML Meta Tags</h3>
                <div className="bg-slate-900 p-4 rounded-lg overflow-x-auto">
                  <pre className="text-purple-300 text-sm">
                    <code>{`<meta property="og:image" content="https://your-domain.vercel.app/api/generate?title=My+Page&template=startup" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="https://your-domain.vercel.app/api/generate?title=My+Page&template=startup" />`}</code>
                  </pre>
                </div>
              </div>
            </div>
          </section>

          {/* Rate Limits */}
          <section>
            <h2 className="text-3xl font-bold text-white mb-4">Rate Limits</h2>
            <div className="bg-slate-700 p-4 rounded-lg">
              <ul className="space-y-2 text-purple-200">
                <li><strong className="text-white">Free:</strong> 100 images per month</li>
                <li><strong className="text-white">Pro:</strong> 10,000 images per month</li>
                <li><strong className="text-white">Business:</strong> 100,000 images per month</li>
              </ul>
            </div>
          </section>

          {/* Response Format */}
          <section>
            <h2 className="text-3xl font-bold text-white mb-4">Response Format</h2>
            <p className="text-purple-200 mb-4">
              The API returns a PNG image with dimensions 1200x630 pixels, optimized for social media platforms.
            </p>
            <div className="bg-slate-700 p-4 rounded-lg">
              <p className="text-purple-200">
                <strong className="text-white">Content-Type:</strong> <code className="text-purple-300">image/png</code>
              </p>
              <p className="text-purple-200 mt-2">
                <strong className="text-white">Cache:</strong> Images are cached at the edge for fast delivery
              </p>
            </div>
          </section>

          {/* Error Codes */}
          <section>
            <h2 className="text-3xl font-bold text-white mb-4">Error Codes</h2>
            <div className="space-y-2">
              <div className="bg-slate-700 p-4 rounded-lg">
                <p className="text-white font-semibold">400 Bad Request</p>
                <p className="text-purple-200">Missing required parameters or invalid template</p>
              </div>
              <div className="bg-slate-700 p-4 rounded-lg">
                <p className="text-white font-semibold">429 Too Many Requests</p>
                <p className="text-purple-200">Rate limit exceeded for your plan</p>
              </div>
              <div className="bg-slate-700 p-4 rounded-lg">
                <p className="text-white font-semibold">500 Internal Server Error</p>
                <p className="text-purple-200">Error generating the image</p>
              </div>
            </div>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="/"
            className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-8 rounded-lg transition"
          >
            Try the Playground
          </a>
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
