/**
 * Receives the comment form. Runs on demand (a Cloudflare Worker); the rest
 * of the site is static.
 *
 * 1. Drop obvious bots (hidden "website" field filled in).
 * 2. Check the Turnstile token with Cloudflare.
 * 3. Save the comment to Sanity as a draft. Drafts are private: it appears
 *    on the site only after she publishes it in the Studio and the site
 *    rebuilds.
 *
 * Answers JSON ({ result: 'sent' | 'error' }) to the page's script. Without
 * JavaScript, it redirects back to the article with ?comment=sent|error.
 */
import type { APIRoute } from 'astro';
import { SANITY_WRITE_TOKEN, TURNSTILE_SECRET_KEY } from 'astro:env/server';
import { isLang } from '../../i18n/ui';
import { articlePath } from '../../lib/content';
import { sanityClient } from '../../lib/sanity';

export const prerender = false;

const LIMITS = { name: 80, message: 2000 };

export const POST: APIRoute = async ({ request }) => {
  const form = await request.formData();
  const field = (key: string) => String(form.get(key) ?? '').trim();

  // Where to send the reader back to. Built from checked parts only, so the
  // form can't be used to redirect anywhere else.
  const lang = field('lang');
  const slug = field('slug');
  if (!isLang(lang) || !slug || slug.length > 200 || /[/?#\\]/.test(slug)) {
    return new Response('Bad request', { status: 400 });
  }
  // The page's script sends the form in the background and asks for JSON, so
  // the reader keeps what they typed if something goes wrong. Without
  // JavaScript, the browser follows a redirect back to the article instead.
  const wantsJson = request.headers.get('accept')?.includes('application/json');
  const back = (result: 'sent' | 'error') =>
    wantsJson
      ? Response.json({ result })
      : new Response(null, {
          status: 303,
          headers: { Location: `${encodeURI(articlePath({ lang, slug }))}?comment=${result}#comments` },
        });

  // Bots fill every field; people never see this one. Pretend it worked.
  if (field('website')) return back('sent');

  const articleId = field('article');
  const name = field('name');
  const message = field('message');
  if (
    !/^[A-Za-z0-9_-][A-Za-z0-9._-]*$/.test(articleId) ||
    articleId.startsWith('drafts.') ||
    !name ||
    name.length > LIMITS.name ||
    !message ||
    message.length > LIMITS.message
  ) {
    return back('error');
  }

  if (!TURNSTILE_SECRET_KEY || !SANITY_WRITE_TOKEN) {
    console.error('Comments are not configured: TURNSTILE_SECRET_KEY or SANITY_WRITE_TOKEN is missing.');
    return back('error');
  }

  const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({
      secret: TURNSTILE_SECRET_KEY,
      response: field('cf-turnstile-response'),
      remoteip: request.headers.get('cf-connecting-ip') ?? '',
    }),
  })
    .then((r) => r.json() as Promise<{ success: boolean }>)
    .catch(() => ({ success: false }));
  if (!verification.success) return back('error');

  const client = sanityClient.withConfig({ token: SANITY_WRITE_TOKEN });
  try {
    // Only published articles take comments.
    const exists = await client.fetch<boolean>('defined(*[_type == "article" && _id == $id][0]._id)', {
      id: articleId,
    });
    if (!exists) return back('error');

    await client.create({
      // An ID ending in "." makes Sanity generate the rest, so this becomes
      // a new private draft: drafts.<random id>.
      _id: 'drafts.',
      _type: 'comment',
      article: { _type: 'reference', _ref: articleId, _weak: true },
      name,
      message,
      submittedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Could not save comment', error);
    return back('error');
  }

  return back('sent');
};
