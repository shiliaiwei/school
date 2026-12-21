# SNP International School Website Design Skill

Read this file before changing the SNP website. These are the owner rules.

## Brand and header

- Keep the SNP logo and brand name grouped in the center of the header top,
  on PC and phone, with quick links split left and right.
- **Never add any element to the logo anywhere: header, footer, homepage, or favicon.**
  No ring, border, outline, double ring, glow, circle frame, white circle background,
  shadow, padding frame, or decorative element around the logo.
- The logo image itself stays clean and visible.
- **Only the words `SINCE 2013` use blue sky color `#0284C7`.**
- `SNP`, `International School`, and `Cambodia` stay black.
- Complete white top navigation. Black text and black icons.
- No line between header top and main navigation. Brand title must never be cut.
- Header top padding stays tight. Brand and logo size stay clear.
- Quick links order: Application, Reenrol, Admissions, Inquire, Tour, Campus.
  Inquire is not first. Quick links are not centered inline with the logo.
- No hamburger menu. No floating navigation. Standard header only.
- Scroll down: header top hides, only main navigation sticks at the top.
- Scroll up: all header shows again.
- Menu tap goes instantly to the top. No slide scroll, no bottom-to-top scroll.

## Main navigation and dropdowns

- Main titles only: Home, About, Academics, Admissions, Student Life, News, Contact.
- Detail opens in dropdown selection: hover on PC, tap on phone.
- Only one dropdown can open at the same time.
- Dropdown items slide one by one, top to bottom, smooth and fast.
- Hover text stays stable. Text never moves or glitches.
- Hover highlight is background color only, sliding left to right quickly.
- Active menu: bold title text only, uniform/logo green. No pill, no underline, no chip.
- Active text show animation stays smooth.
- Program dropdown icon must be clear and recognizable: large bold chevron.
- Main navigation dropdown icon: tiny green chevron, 9px, no circle (user pick, icon 4). Simple and subtle.
- Category filter chips stay in one row and scroll sideways. Never wrap to many rows.

## Color and surface rules

- Solid colors only. **Never mix colors. No gradients.**
- No colored-top cards. No background shapes. Clean solid premium backgrounds.
- No colored shadows. No bright shadow blocks. No left highlight blocks.
- Body text is black and strong. Description text aligns left always.
- Only header and section titles may center.
- Blue sky is an accent for `SINCE 2013`, selected program controls, and clear
  admissions emphasis. Do not spread mixed color everywhere.
- Noto Sans everywhere.

## Homepage and images

- Homepage focus: quality education is the principal goal, and why parents choose SNP
  with confidence.
- Cover shows uniform students walking to school as a group activity.
- Hero image is full width left to right, no padding or margin, crop fit, child focus.
- Images are clear HD WebP, no blur background, no duplicate image, no ball-only image.
- One image, one place. Easy replace later by keeping the same file name.
- Homepage second section shows boys and girls school uniform photo.
- No 3D uniform anywhere. No View Uniform in Shop button.
- Founder section uses generated office-professional image. Never use original founder image.
- School structure people wear professional clothes. Teachers wear teacher uniform.
  All staff wear uniforms based on work role. Role only, no invented names.
- Do not count teachers or people in headings.

## Shop and library

- Shop and Library are separate pages.
- Shop categories: All, Boys, Girls, Uniform, Carry, Write, Learn, Daily, Sport, Art.
- Boys uniform and girls uniform are different products.
- Every shop item image is transparent PNG: no background, no shadow, item never cut.
- Pencils, pens, lunch box, and every item must show fully with safe padding.
- View Detail opens a dialog with image, description, material, made and design,
  cost, and Buy at School Office.
- Prices are always `Ask Office`. Never invent prices.
- Library meaning: Read, Learn, Study, Discover. Quiet reading, research,
  imagination. Nothing is sold in the library.

## Forms, structure, and content

- Forms are simple and premium. No shadow on top of the form.
- Never show encryption or API technology text to parents.
- Every form stays encrypted-API ready for the future backend.
- Calendar popup is standard: white, black, grey, one clear accent, no mixed colors.
- School structure is an official tree/board map with at least six roles.
- Teacher title is bold and colored for focus.
- Use original collected SNP information only. Do not invent fees, student numbers,
  accreditation, rankings, staff names, or programs.
- English is primary. Static website, no database. Forms open email to the school
  office until the backend API is ready.

## Responsive and speed

- Mobile first. PC responsive too. No horizontal overflow.
- Every page must work on phone and PC.
- Use optimized public images. Do not embed large base64 images in page code.
- Keep pages fast: static routes, lazy below-fold images, clear image sizes.

## SEO and Google sitelinks

- Preferred search name: **SNP International School Siem Reap**.
- Every page title includes useful school, location, Siem Reap, and Cambodia keywords
  where natural. Friendly school keywords, no keyword stuffing.
- Keep sitemap, robots, llms.txt, canonical metadata, Open Graph, Twitter cards,
  School JSON-LD, WebPage and Breadcrumb schema, FAQ schema, and internal links updated.
- Clear sitelink structure: Admissions, Academics, Book a Tour, About, Campus, Contact.
- Google decides sitelinks and ranking. Never promise a rank or a date.

## Repository and deploy rules

- Personal deploy repo: `shiliaiwei/snp-website`, branch `main`.
- Org mirror repo: `GroupCapstone/school-and-siemreap`, branch `main`.
- Push the same code to both repos in the same task.
- Push means push to GitHub only. Vercel auto-deploys https://snpis.eu.cc.
- Never deploy directly to Vercel.
- Watch CI, verify live pages, and report repo, commit, CI, and live domain.


## Policy, admissions, calendar and key stages

- Only two policy pages: Policy (`/policy`) and Privacy (`/privacy`).
  Policy page has two clear parts: School Policy, then Website Terms.
  Privacy page has two clear parts: School Privacy, then Website Privacy.
  Old four routes redirect to these two pages. Never add more policy pages.
- Footer background is solid blue sky `#0284C7`, white text, no gradient.
  `SINCE 2013` is white in the footer only for contrast; header stays blue sky.
  Logo in footer stays clean, never add any element to it.
- Notice is a center popup. Red only on the Notice word, no other red,
  no shadow. Text starts from the left. It never shows on homepage entry;
  it shows only after scrolling into the Welcome section, once per session,
  and the user can close it. One simple sentence only: developer learning
  project, not an official school website, and for more information or to
  negotiate, please contact the developer. Never use student, sell or price wording in the Notice.
  Below it: Contact the developer with the developer email. That email is
  developer only, not school contact.
- Privacy page uses standard education wording for student records, parent
  contact, safety, photos, sharing, security, retention and parent rights.
- Admissions shows enrollment meaning, academic background, required documents,
  placement checkpoint, returning-student re-enrollment, policy highlights and refund.
- Required documents include previous report, student photos, birth certificate or
  passport copy, vaccination or health record, parent or guardian identification,
  and authorized pickup details for mother, father, guardian or nanny.
- Fee table is demo only and must stay clearly labeled demo price. Columns: key
  stage, year group, registration fee, annual enrollment fee, half day tuition,
  full day tuition and consumables. Never present demo prices as a real offer.
- Primary, secondary/high school and returning-student enrollment forms are
  different. PDF download is future work until real approved PDF files exist.
- Partnership and facilities content must not invent named partners, insurance
  cover or accreditation. Insurance is a demo option until provider and terms
  are confirmed by the school office.
- Academic calendar is demo full year until official dates are approved.
- Key Stages page shows age, year group, full time or part time mode and
  curriculum focus. Years 12-13 AS/A Level style pathway is demo future planning
  only, subject to school license, approved curriculum, staffing and confirmation.
- Tables must be responsive: full table on PC, readable stacked rows on phone,
  no horizontal page overflow and no overlapping text.
- Footer links never use underline, in any state (normal, hover, focus, active).
- Footer labels stay short and easy: Founder, Mission, Structure, Teachers,
  Primary 1-6, Secondary 7-12, Enroll, Documents, Forms, Tour, Campus, Shop, News.
- School contact email stays the school Gmail in footer, Contact page,
  forms and Policy/Privacy. Owner email `info@snpinternationalschool.tech`
  appears only in the Notice popup, labeled Contact the developer.
  Footer bottom line: Policy, Privacy, Contact (school email link).
- Footer design is premium blue sky: solid `#0284C7`, generous spacing, white
  heading accent bar under each column title, balanced brand/contact/link columns,
  center Notice popup after Welcome scroll, red only on the Notice word.

- News is simple: `/news` shows three article cards linking to static article
  pages, plus one School Story page and one Events page. Keep article text
  short, left aligned and easy for parents. Do not invent news facts.
