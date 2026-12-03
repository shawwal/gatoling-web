# Gatoling Docs Template 

This is a template for creating documentation with [Gatoling](https://gatoling.shawwals.com/).

## Local Development

First, run `pnpm i` to install the dependencies.

Then, run `pnpm dev` to start the development server and visit localhost:3000.

## Waitlist setup

The `/waitlist` page stores emails in Supabase.

1. Create the table by running [`supabase/schema.sql`](./supabase/schema.sql) in your Supabase project's SQL editor.
2. Copy `.env.example` to `.env.local`.
3. Fill in `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` from **Project Settings → API**.
4. Restart the dev server after changing environment variables.

The service-role key is only used by the server-side API route and must never be prefixed with `NEXT_PUBLIC_` or committed to the repository.

## License

This project is licensed under the MIT License.
