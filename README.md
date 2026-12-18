# ResumeCraft – Professional Resume Builder

A redesigned React 19 + Vite resume builder based on the supplied `resume-builder-main` project. It retains the original student-focused resume workflow and adds a responsive dashboard, 12 template styles, multiple resume documents, an AI assistant interface, account flows, PDF export and DOCX export.

## 1. Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite. `npm run build` creates the production build in `dist/`.

## 2. Features

- Responsive workspace with sidebar, editor and live A4 preview.
- 12 selectable resume styles: Classic ATS, Modern, Professional, Minimal, Graduate Fresher, Creative, Executive, Technical, Academic CV, Compact, Elegant and Corporate Blue.
- Personal profile/photo, education, skills, strengths, experience/internships, projects, certifications, languages and interests.
- Save, reopen, duplicate and delete multiple resumes in browser storage.
- PDF export and actual DOCX generation using the `docx` package.
- AI assistant UI that calls a configurable server endpoint.
- Registration/login: Supabase Auth when configured; otherwise a local demo mode.
- Admin dashboard shell with a protected API integration point.

## 3. Authentication and cloud resume storage (Supabase)

Create a Supabase project and set these values in `.env`:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Restart Vite after editing `.env`. The app uses Supabase Auth REST endpoints and the Supabase PostgREST API. The anon key is designed for browser use; never put a service-role key in a `VITE_` variable.

Run this SQL in the Supabase SQL editor:

```sql
create table if not exists public.resumes (
  id uuid primary key,
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null default 'My Resume',
  data jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.resumes enable row level security;

create policy "Users can read their own resumes"
on public.resumes for select to authenticated
using (auth.uid() = owner_id);

create policy "Users can insert their own resumes"
on public.resumes for insert to authenticated
with check (auth.uid() = owner_id);

create policy "Users can update their own resumes"
on public.resumes for update to authenticated
using (auth.uid() = owner_id)
with check (auth.uid() = owner_id);

create policy "Users can delete their own resumes"
on public.resumes for delete to authenticated
using (auth.uid() = owner_id);
```

The app currently syncs resumes to Supabase when the user clicks **Save resume** and has a valid Supabase session. Browser storage remains a local fallback. For production, add cloud delete/duplicate synchronization and robust session refresh.

### Local demo mode warning

If Supabase settings are absent, account registration and login run in browser-only demo mode. Demo accounts and resume data are local to that browser and are not real, secure, multi-device accounts. A SHA-256 digest is used for the demo password comparison, but this is not a substitute for a production password-hashing/authentication service. Do not use demo mode for real user accounts or sensitive personal data.

## 4. AI resume assistant integration

Set `VITE_AI_API_URL` to your own backend endpoint. The frontend sends:

```json
{
  "task": "Rewrite my profile for a junior frontend developer role",
  "resume": { "...": "current resume object" }
}
```

Expected response:

```json
{ "text": "Suggested resume wording..." }
```

The backend should authenticate/authorize requests, validate and limit input, call the AI provider using a server-side secret, and return only the generated text. Never expose OpenAI or other provider API keys in frontend environment variables. The AI endpoint is optional; without it the app explains how to configure the service.

## 5. Admin dashboard integration

Set `VITE_ADMIN_API_URL` to a backend endpoint, for example `/api/admin`. It may return:

```json
{
  "users": [{ "id": "user-id", "email": "person@example.com", "role": "user" }],
  "totalUsers": 1,
  "totalResumes": 12
}
```

The server MUST validate the caller's Supabase access token and check an administrator role from a trusted server-side source (e.g. a protected `profiles` table or custom claim) before returning any data or performing actions. Never trust a role value supplied by the browser. The included admin page is a dashboard shell and preview; it is not a complete privileged backend or user-management console.

## 6. PDF / DOCX notes

- PDF export captures the rendered resume preview and paginates the captured content across A4 pages. Very long documents should be checked in print preview before distribution.
- DOCX export creates an editable Word document from the resume content. It preserves content and section order, but does not reproduce every visual detail of the selected HTML template.
- For production-grade selectable-text PDF output, consider a server-side HTML-to-PDF renderer or a dedicated print stylesheet and test against Chrome/Edge and target printers.

## 7. Deployment

Build with `npm run build` and deploy the `dist/` folder to Vercel, Netlify or another static host. Configure the same `VITE_` environment variables in the hosting dashboard. For GitHub Pages, restore a Vite `base` matching the repository path and add a deploy workflow.

## 8. Production checklist

- Configure Supabase Auth email confirmation, password reset and session refresh.
- Review RLS policies and test them with separate users.
- Implement server-side AI proxy, rate limiting, abuse controls and privacy disclosures.
- Implement trusted admin roles and server-side authorization; do not expose service-role credentials.
- Add cloud delete/duplicate sync and user data export/deletion.
- Test PDF pagination, image uploads, mobile layout and keyboard accessibility.

## Smart professional title and career objective suggestions

The Personal Information section now generates an editable professional title and career objective from the student's education, skills and optional career-interest field. The first suggestions are generated locally in the browser and do not require an AI API key.

- Enter a qualification such as B.Com, BCA, B.Sc or BBA in Education.
- Add relevant skills and (optionally) a career interest such as Accounting, Banking, Taxation or Web Development.
- The suggested title and objective appear automatically.
- Both fields remain fully editable. Editing either field marks that content as user-written, so later changes to education or skills will not overwrite it.
- Select **Regenerate suggestions** only when you explicitly want to replace both fields with fresh suggestions.

The suggestions are general starting points. Students should review them and keep only statements that accurately reflect their qualifications and abilities.


## Expanded resume information fields

The editor now collects the full set of fields commonly used in student resumes:

- Contact: full name, place/address, mobile, email, LinkedIn, GitHub and portfolio.
- Professional: career interest, editable professional title and editable auto-generated career objective.
- Personal details: father's name, mother's name, date of birth and gender (optional).
- Education: qualification, specialization/group, institution, board/university, location, passing year, marks/CGPA and result status.
- Skills and additional details: skills, strengths, languages, hobbies, certificates and declaration.
- Work experience and projects remain available for students who have them.

Optional fields may be left blank. The modern preview and DOCX export omit empty sections and show entered information. The five original template choices are retained; their declaration text is now connected to the editable declaration field.


## Company-inspired resume layouts

The template gallery includes five additional original layouts inspired by common hiring patterns associated with large technology companies and consulting firms: Google-inspired ATS, Amazon-inspired, Microsoft-inspired, Meta-inspired, and Consulting Firm. These are not official company-issued templates or endorsements. For most online applications, choose a simple single-column ATS-friendly layout, use standard section headings, and avoid tables, graphics, or skill-rating bars. Tailor the content to the specific job description and use measurable outcomes only when accurate.

### Original Template 3 layout improvements
Original Template 3 keeps its classic Arial typography, grey borders and table styling, with tighter section spacing, improved contact alignment, fixed education-table column proportions, safe text wrapping, cleaner strengths/certificates layout, and better personal-details alignment. PDF export scales moderately long Template 3 resumes to one A4 page when practical; longer content remains multi-page.

## Mobile PDF compatibility
- Original Template 3 PDF export is captured at a consistent desktop-width layout so mobile viewport styles do not change its page width or table layout.
- PDF output is split into A4 pages based on the captured content height. Longer resumes can create multiple pages on both mobile and desktop.
- The mobile editor and on-screen preview remain responsive; only the PDF capture uses the normalized A4 layout.
