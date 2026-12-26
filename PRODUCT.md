# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Next.js (App Router) + TypeScript + Tailwind CSS, Supabase (Postgres + Auth), hosted on Vercel Hobby (free). Confirmed by the user.

## Users
One person (the owner) who reads books and wants a private daily reading log. Situation: a few minutes at the end of a reading session, often on a phone, writing down the concepts that stuck. Job: capture "what I read / what stayed with me today" fast, and later find and review those concepts. Inferred: the app may host other accounts (email login), each seeing only their own data.

## Product Purpose
A personal reading journal in Spanish. The user adds the books they are reading (searched in the Project Gutenberg catalog through Gutenberg API, or added by hand), and writes one or more daily entries per book with the concepts they retained. Everything persists in Supabase behind an email login. Success: writing today's entry takes under a minute, and a concept written months ago can be found again.

## Positioning
Not a book tracker or a social reading network: a daily notebook anchored to books. The unit is the day's entry, not the book's rating.

## Operating Context
- Solo, private use; no social features, no sharing, no reader inside the app (the user only wants a log).
- Books come from Gutenberg API (unofficial RapidAPI service over Project Gutenberg, public-domain, mostly English) or manual entry for anything else.
- Interface language: Spanish only (es, Argentina audience; use voseo where a second person is needed).
- Free-tier constraints: Supabase free project, Vercel Hobby, Gutenberg API free plan (limits unpublished).

## Capabilities and Constraints
- Login with email: email + password, and magic link. No Google / OAuth (explicitly removed by the user).
- Books: search the catalog, add to library, add manually, status (por leer, leyendo, terminado).
- Daily entries per book: date, free text of concepts, optional pages read, tags.
- Timeline of entries, reading streak, search across concepts by text, book or tag, weekly review.
- The Gutenberg API key is secret and only used from the server.
- Explicitly out of scope: security audits and reviews beyond the basics needed for login to work (user decision), Google login, in-app reader, file uploads.
- Undecided: Gutenberg API rate limits, language filter support, terms of use (to be probed).

## Brand Commitments
Name: "Diario de lectura". No existing logo, palette or voice. Voice: first-person-friendly, plain Argentine Spanish, no hype.

## Evidence on Hand
No real entries or data yet. A Gutenberg API key is held by the user. Do not fabricate testimonials or usage numbers.

## Product Principles
1. Writing today's entry is the main path and must be reachable in one tap from anywhere.
2. The user's own words are the content; the interface stays out of the way.
3. Everything the user wrote must be findable again.
4. Free-tier honest: fewer external calls, cache what was fetched.
5. Spanish only, plainly written.

## Accessibility & Inclusion
Inferred, not confirmed by the user: target WCAG AA contrast, full keyboard use, visible focus, usable one-handed on a phone.
