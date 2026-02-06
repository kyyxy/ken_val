# Valentine proposal site

A small site to ask “Will you be my Valentine?” with a moving “No” button, rotating images, and a form that sends a custom invitation email.

## Run locally

```bash
npm install
npm run dev
```

Open the URL shown (e.g. http://localhost:5173). The **email feature only works when the API runs**: use [Vercel CLI](https://vercel.com/docs/cli) and run `vercel dev` in this folder to run both the app and the `/api/send-invitation` endpoint locally.

## Deploy (Vercel)

1. Push this repo and connect it to [Vercel](https://vercel.com).
2. In the project settings, add environment variables:
   - `RESEND_API_KEY` = your key from [Resend](https://resend.com)
   - `COPY_INVITATION_TO` = your email address (you’ll receive a copy of her choices every time she sends an invitation)
3. (Optional) After verifying a domain in Resend, set `RESEND_FROM` (e.g. `Valentine <hello@yourdomain.com>`). Otherwise emails send from Resend’s sandbox address.

Deploy. The site and `POST /api/send-invitation` will be live.

## Custom images

Replace the default Unsplash images with your own: put photos in `public/images/` and update the `HERO_IMAGES` array in `src/main.js` to use paths like `/images/photo1.jpg`.

## Behaviour

- **No button**: Each time she clicks “No”, the button moves to a new random position and the image above the question changes.
- **Yes**: Shows the preferences form (food, place, date/time, special request, her email). On “Send my invitation”, the app sends the invitation to her and, if `COPY_INVITATION_TO` is set, a copy to you with her choices.

## Tech

- Frontend: Vite + vanilla JS + CSS.
- API: Vercel serverless function in `api/send-invitation.js` using Resend to send the invitation email.
