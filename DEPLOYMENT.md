# Ayvan Solutions — Contact Form & Vercel Configuration

## 1. Web3Forms Setup (Owner Action)

1. Go to [https://web3forms.com/](https://web3forms.com/) and create an access key associated with **`hello@ayvansolutions.com`**.
2. Confirm the verification email sent to `hello@ayvansolutions.com`.
3. In the Web3Forms dashboard for your form, enable **hCaptcha** spam protection (uses Web3Forms' free hCaptcha integration).
4. Copy the generated access key (this is a public browser-side identifier used in Web3Forms `POST https://api.web3forms.com/submit` requests).

## 2. Local Development Setup

1. Copy `.env.example` to `.env.local` (already excluded from Git via `*.local` in `.gitignore`):
   ```bash
   cp .env.example .env.local
   ```
2. Set `VITE_WEB3FORMS_ACCESS_KEY` in `.env.local`:
   ```env
   VITE_WEB3FORMS_ACCESS_KEY=your_actual_access_key
   ```
3. Restart `npm run dev` so Vite picks up the environment variable.

## 3. Vercel Production & Preview Configuration

Because Vite embeds `VITE_*` variables at build time, `VITE_WEB3FORMS_ACCESS_KEY` must be configured in Vercel **before** running a production or preview build:

1. Open your project in the **Vercel Dashboard**.
2. Navigate to **Settings → Environment Variables**.
3. Add a new variable:
   - **Key:** `VITE_WEB3FORMS_ACCESS_KEY`
   - **Value:** Your Web3Forms access key for `hello@ayvansolutions.com`
   - **Environments:** Select **Production** and **Preview** (and **Development** if using `vercel env pull`).
4. Click **Save**, then trigger a redeploy so the new Vite build bundles the variable.

> **Security Note:** Never commit `.env.local` or hardcode a real access key into source files, and do not expose unrelated environment variables with the `VITE_` prefix.
