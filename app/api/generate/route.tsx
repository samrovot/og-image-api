import { ImageResponse } from '@vercel/og';
import { NextRequest } from 'next/server';

export const runtime = 'edge';

interface TemplateParams {
  title: string;
  subtitle?: string;
  author?: string;
  bgColor?: string;
  textColor?: string;
  accentColor?: string;
  template: 'tech-blog' | 'startup' | 'product-launch' | 'personal-brand' | 'event';
  watermark?: boolean;
}

function TechBlogTemplate({ title, subtitle, author, bgColor, textColor, accentColor }: TemplateParams) {
  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        backgroundColor: bgColor || '#0f172a',
        padding: '80px',
      }}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            color: textColor || '#f1f5f9',
            lineHeight: 1.2,
            maxWidth: '900px',
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: 32,
              color: accentColor || '#94a3b8',
              maxWidth: '800px',
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
      {author && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              fontSize: 28,
              color: textColor || '#f1f5f9',
            }}
          >
            by {author}
          </div>
        </div>
      )}
    </div>
  );
}

function StartupTemplate({ title, subtitle, bgColor, textColor, accentColor }: TemplateParams) {
  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: bgColor || '#ffffff',
        padding: '80px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '30px',
        }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 900,
            background: `linear-gradient(to right, ${accentColor || '#6366f1'}, ${accentColor || '#8b5cf6'})`,
            backgroundClip: 'text',
            color: 'transparent',
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: 36,
              color: textColor || '#64748b',
              maxWidth: '800px',
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
}

function ProductLaunchTemplate({ title, subtitle, bgColor, textColor, accentColor }: TemplateParams) {
  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        backgroundColor: bgColor || '#1e293b',
        padding: '80px',
        gap: '40px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
        }}
      >
        <div
          style={{
            fontSize: 32,
            fontWeight: 700,
            color: accentColor || '#22c55e',
            textTransform: 'uppercase',
            letterSpacing: '4px',
          }}
        >
          🚀 LAUNCHING
        </div>
      </div>
      <div
        style={{
          fontSize: 76,
          fontWeight: 900,
          color: textColor || '#f8fafc',
          lineHeight: 1.1,
          maxWidth: '900px',
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            fontSize: 34,
            color: '#94a3b8',
            maxWidth: '800px',
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
}

function PersonalBrandTemplate({ title, subtitle, author, bgColor, textColor, accentColor }: TemplateParams) {
  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: bgColor || '#fafaf9',
        padding: '80px',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '30px',
        }}
      >
        {author && (
          <div
            style={{
              width: '120px',
              height: '120px',
              borderRadius: '60px',
              backgroundColor: accentColor || '#f59e0b',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 48,
              fontWeight: 900,
              color: '#ffffff',
            }}
          >
            {author.charAt(0).toUpperCase()}
          </div>
        )}
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            color: textColor || '#1c1917',
            lineHeight: 1.2,
            maxWidth: '800px',
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: 32,
              color: '#78716c',
              maxWidth: '700px',
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
}

function EventTemplate({ title, subtitle, bgColor, textColor, accentColor }: TemplateParams) {
  return (
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        backgroundColor: bgColor || '#7c3aed',
        padding: '80px',
      }}
    >
      <div
        style={{
          fontSize: 36,
          fontWeight: 700,
          color: textColor || '#ffffff',
          opacity: 0.9,
        }}
      >
        📅 EVENT
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        <div
          style={{
            fontSize: 80,
            fontWeight: 900,
            color: textColor || '#ffffff',
            lineHeight: 1.1,
            maxWidth: '900px',
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: 36,
              color: accentColor || '#e9d5ff',
              maxWidth: '800px',
            }}
          >
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
}

export async function POST(req: NextRequest) {
  try {
    const params = await req.json() as TemplateParams;

    const { title, subtitle, author, bgColor, textColor, accentColor, template, watermark = true } = params;

    if (!title) {
      return new Response('Title is required', { status: 400 });
    }

    if (!template) {
      return new Response('Template is required', { status: 400 });
    }

    let TemplateComponent;
    switch (template) {
      case 'tech-blog':
        TemplateComponent = TechBlogTemplate;
        break;
      case 'startup':
        TemplateComponent = StartupTemplate;
        break;
      case 'product-launch':
        TemplateComponent = ProductLaunchTemplate;
        break;
      case 'personal-brand':
        TemplateComponent = PersonalBrandTemplate;
        break;
      case 'event':
        TemplateComponent = EventTemplate;
        break;
      default:
        return new Response('Invalid template', { status: 400 });
    }

    return new ImageResponse(
      (
        <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative' }}>
          <TemplateComponent
            title={title}
            subtitle={subtitle}
            author={author}
            bgColor={bgColor}
            textColor={textColor}
            accentColor={accentColor}
            template={template}
            watermark={watermark}
          />
          {watermark && (
            <div
              style={{
                position: 'absolute',
                bottom: '40px',
                right: '40px',
                fontSize: 20,
                color: '#94a3b8',
                opacity: 0.6,
              }}
            >
              ogimage.dev
            </div>
          )}
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (error) {
    console.error('Error generating image:', error);
    return new Response('Error generating image', { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);

  const params: TemplateParams = {
    title: searchParams.get('title') || 'Welcome to OG Image API',
    subtitle: searchParams.get('subtitle') || undefined,
    author: searchParams.get('author') || undefined,
    bgColor: searchParams.get('bgColor') || undefined,
    textColor: searchParams.get('textColor') || undefined,
    accentColor: searchParams.get('accentColor') || undefined,
    template: (searchParams.get('template') as TemplateParams['template']) || 'tech-blog',
    watermark: searchParams.get('watermark') !== 'false',
  };

  let TemplateComponent;
  switch (params.template) {
    case 'tech-blog':
      TemplateComponent = TechBlogTemplate;
      break;
    case 'startup':
      TemplateComponent = StartupTemplate;
      break;
    case 'product-launch':
      TemplateComponent = ProductLaunchTemplate;
      break;
    case 'personal-brand':
      TemplateComponent = PersonalBrandTemplate;
      break;
    case 'event':
      TemplateComponent = EventTemplate;
      break;
    default:
      return new Response('Invalid template', { status: 400 });
  }

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative' }}>
        <TemplateComponent {...params} />
        {params.watermark && (
          <div
            style={{
              position: 'absolute',
              bottom: '40px',
              right: '40px',
              fontSize: 20,
              color: '#94a3b8',
              opacity: 0.6,
            }}
          >
            ogimage.dev
          </div>
        )}
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
