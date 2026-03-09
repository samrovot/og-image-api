# Deployment Guide

## Prerequisites

1. A Vercel account (free tier works perfectly)
2. A Stripe account (free to set up)

## Step 1: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. Push your code to GitHub:
   ```bash
   # Create a new repo on GitHub first, then:
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js settings
6. Click "Deploy"

### Option B: Deploy via CLI

1. Login to Vercel:
   ```bash
   npx vercel login
   ```

2. Deploy:
   ```bash
   npx vercel --prod
   ```

Your app will be live at: `https://your-project-name.vercel.app`

## Step 2: Set Up Stripe

### Create Products and Prices

1. Go to [stripe.com/dashboard](https://dashboard.stripe.com) and sign in
2. Navigate to Products → Add Product
3. Create two subscription products:

   **Pro Plan:**
   - Name: Pro
   - Description: 10,000 images/month, no watermark
   - Price: $9/month
   - Copy the Price ID (starts with `price_xxx`)

   **Business Plan:**
   - Name: Business
   - Description: 100,000 images/month, custom templates
   - Price: $29/month
   - Copy the Price ID (starts with `price_xxx`)

### Configure Webhook

1. In Stripe Dashboard: Developers → Webhooks → Add endpoint
2. Endpoint URL: `https://your-domain.vercel.app/api/webhook/stripe`
3. Events to listen for:
   - `checkout.session.completed`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
4. Copy the webhook signing secret (starts with `whsec_xxx`)

### Add Environment Variables to Vercel

1. In Vercel Dashboard: Settings → Environment Variables
2. Add the following:
   ```
   STRIPE_SECRET_KEY=sk_live_xxx (or sk_test_xxx for testing)
   STRIPE_WEBHOOK_SECRET=whsec_xxx
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_xxx (or pk_test_xxx)
   NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
   ```
3. Redeploy to apply the environment variables

## Step 3: Update Landing Page with Real Stripe Price IDs

Edit `app/page.tsx` and update the pricing buttons to use real Stripe Checkout:

```typescript
// Replace the button onClick handlers with:
const handleCheckout = async (priceId: string) => {
  const response = await fetch('/api/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ priceId }),
  });
  const { url } = await response.json();
  window.location.href = url;
};

// Pro button:
<button onClick={() => handleCheckout('price_xxx_pro')}>
  Start Pro Trial
</button>

// Business button:
<button onClick={() => handleCheckout('price_xxx_business')}>
  Contact Sales
</button>
```

## Step 4: Test End-to-End

1. Visit your deployed site
2. Try generating images in the playground
3. Test a checkout flow (use Stripe test mode):
   - Test card: `4242 4242 4242 4242`
   - Any future expiry date
   - Any 3-digit CVC
4. Verify webhook receives events in Stripe Dashboard

## Step 5: Launch

Once everything is tested and working:

1. **Switch Stripe to live mode** (in Stripe Dashboard)
2. **Update environment variables** with live keys
3. **Share on social media:**
   - Post on X/Twitter with demo video
   - Share on Indie Hackers
   - Post in relevant subreddits (r/SideProject, r/webdev)
   - Share in dev Discord communities

## Monitoring

- **Vercel Analytics**: Built-in (free tier includes basic analytics)
- **Stripe Dashboard**: Monitor payments and subscriptions
- **Error logs**: Check Vercel Functions logs for any issues

## Next Steps (Post-Launch)

1. Add usage tracking and API key management
2. Implement rate limiting per plan
3. Add custom template upload for Business plan
4. Set up customer dashboard
5. Add more templates based on user feedback

## Cost Breakdown (Monthly)

- **Vercel**: $0 (free tier: 100GB bandwidth, unlimited edge requests)
- **Stripe**: $0 base + 2.9% + $0.30 per transaction
- **Total fixed costs**: $0
- **Variable costs**: Only pay when customers pay us (via Stripe fees)

This is a true $0 infrastructure cost until we hit Vercel's free tier limits, which should handle thousands of users easily.
