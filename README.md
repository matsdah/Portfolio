<p align="center">
  <img src="/public/favicon.svg" width="50" alt="Logo" />
</p>
<h1 align="center">Personal portfolio</h1>

[![Site preview](/public/site-preview.png)](https://mateoandrioli.pages.dev)

My design portfolio to showcase a few projects. Built with [Remix](https://remix.run/), [Three.js](https://threejs.org/), and [Framer Motion](https://www.framer.com/motion/). View the [live site](https://mateoandrioli.pages.dev).

## Install & run

Make sure you have nodejs `19.9.0` or higher and npm `9.6.3` or higher installed. Install dependencies with:

```bash
npm install
```

Once it's done start up a local server with:

```bash
npm run dev
```

To view the components storybook:

```bash
npm run dev:storybook
```

## Deployment

I've set up the site using Cloudflare for hosting. Deploy the site to Cloudflare Pages:

```bash
npm run deploy
```

## Credits

The design and original code are by [Hamish Williams](https://github.com/HamishMW/portfolio), shared under the MIT license in [LICENSE](LICENSE). If you reuse the design largely unmodified, please credit Hamish as its designer.

My photo, logo and personal details are not covered by that license, so please replace them with your own.

## FAQs

<details>
  <summary>How do I change the color on the <code>DisplacementSphere</code> (blobby rotating thing in the background).</summary>
  
  You'll need to edit the fragment shader. [Check out this issue for more details](https://github.com/HamishMW/portfolio/issues/19#issuecomment-870996615).
</details>

<details>
  <summary>How do I get the contact form to work?</summary>
  
  Create a free [Resend](https://resend.com) account and an API key. Copy `.dev.vars.example` to `.dev.vars` and add `RESEND_API_KEY` and `EMAIL`. For the live site, add the same two in the Cloudflare dashboard, under the Pages project's variables and secrets. Then set `contactForm` to `true` in `app/config.json` and deploy. Until you verify a domain in Resend, `EMAIL` has to be the address of your Resend account.
</details>
