# Media Archive Website

A searchable archive for the organization's photos, videos, podcasts, workshops, and past activities. Visitors can browse without signing in. Authorized administrators maintain the archive listings through a private admin area.

This project follows the [Media Archive Website Product Requirements Document](media-archive-prd.pdf). Version 1 stores media files in Google Drive and archive records in Google Sheets. Administrators upload files to Drive separately, then register a Drive folder and its details in the website; the website does not upload files.

## What the site will provide

- **Home:** introduction, featured entries, and recently added entries.
- **Events:** photos and videos grouped by event.
- **Podcasts:** episodes and recordings.
- **Our History:** past activities organized by year.
- **Workshops:** workshop photos and recordings.
- **Search Archive:** keyword search across titles, descriptions, and tags, with year and category filters.
- **Entry details:** title, date, description, and access to associated media.
- **Admin:** sign-in, entry list, and forms to add, edit, or remove listings.

An archive record has a title/event name, date, category (`Event`, `Podcast`, or `Workshop`), short description, and Google Drive folder link. Keywords/tags and homepage featuring are optional. Each record has a unique ID and timestamp; its year is derived from its date. Removing a record does not delete its Drive files.

## Technology

- Next.js for the website and Express for the API.
- Google Sheets for archive records.
- Google Drive for media files.
- Google API credentials kept on the server; the browser must never receive service credentials.

## Current implementation status

The repository has a Next.js website and a separate Express API. The media
archive pages read entries and Drive media through the API when configured;
sample media is shown when no API URL is set. Not all features in the agreed
product scope, including the admin interface, are implemented yet.

## Getting started

### Requirements

- Node.js 22.10 or newer.
- pnpm (recommended; `package.json` and `pnpm-lock.yaml` are maintained in this repository).
- Google Cloud project credentials and a Google Sheet/Drive configuration when working on Google integration.

### Install and run

```sh
pnpm install
pnpm dev
```

Before running both apps locally, copy `apps/api/.env.example` to
`apps/api/.env` and configure the Google service-account and spreadsheet
values. Create `apps/web/.env.local` with:

```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

Share the spreadsheet and Drive folders with the service-account email. The API
health check is available at
[http://localhost:4000/api/health](http://localhost:4000/api/health).

`pnpm dev` starts both apps: the website at
[http://localhost:3000](http://localhost:3000) and the API at
[http://localhost:4000](http://localhost:4000). The web app requests archive
data from the API on the server, so its `NEXT_PUBLIC_API_URL` must be set in
the web app's environment and point to the API's `/api` base path.

For production, deploy the Express API as a separate service, set its required
environment variables there, and set `NEXT_PUBLIC_API_URL` in the web
deployment to the API's externally reachable `/api` URL. For a production
build, run:

```sh
pnpm build
pnpm start
```

Keep secrets in an untracked local environment file and in the deployment
environment. Never commit credentials, tokens, or private key files.

## Team work areas

The PRD divides the work across four areas. Coordinate shared interfaces before implementing dependent work:

1. **Public website:** responsive pages, entry details, and media gallery.
2. **Admin interface:** sign-in, entry form and list, edit/remove controls, and feedback.
3. **Backend integration:** admin authorization, secure endpoints, Sheets record operations, Drive folder validation, and media listing/delivery as needed.
4. **Search and release:** keyword search and filters, integration checks, deployment, and a short admin guide.

Agree together on the spreadsheet column mapping, API request/response formats, authentication approach, and media-link behavior before connecting the work areas.

## Product and security requirements

- Visitors can browse without an account; only authorized administrators can change records.
- The server validates required fields and confirms access to the linked Drive folder before saving.
- A valid create operation appends exactly one correctly mapped row. IDs and timestamps are unique; year is derived from the record date.
- Search covers titles, descriptions, and tags; filters cover year and category.
- Photos are shown in a gallery and supported recordings can be played or previewed.
- Archive data is cached and refreshed after administrator changes.
- Show clear success and error feedback and support mobile and desktop layouts.
- Keep Google credentials on the server and reject invalid or unauthorized changes.
- Removing a listing must not delete the files in Drive.

## Version 1 exclusions

Website-based file uploads, visitor accounts, comments, likes, and advanced media editing are outside the first release. Administrators place media in Drive separately.

## Acceptance checklist

- [ ] A valid admin submission creates exactly one correctly mapped sheet row.
- [ ] The new entry appears in the archive after refresh and its media can be opened.
- [ ] Search and year/category filters return the expected entries.
- [ ] Admin edits and listing removals appear in the archive; removing a listing leaves Drive files intact.
- [ ] Invalid submissions and unauthorized changes are rejected with clear feedback.
- [ ] Public browsing and admin workflows work on mobile and desktop.

## Development commands

```sh
pnpm dev
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm build
pnpm check
```

`pnpm check` runs formatting, lint, typecheck, tests, and the production build. Add or update tests for archive features as those features are implemented. See [CONTRIBUTING.md](CONTRIBUTING.md) for the team workflow and the checks that run in CI.

## License

No license has been selected yet.
