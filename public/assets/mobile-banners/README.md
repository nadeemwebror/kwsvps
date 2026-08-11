# Mobile hero banners — 1:1

Drop every mobile hero banner in **this folder** (`public/assets/mobile-banners/`),
flat — no sub-folders. Use the exact filename listed below; the site looks the
file up by that name.

**The images currently in this folder are the existing desktop banners, copied in
under their target filenames.** They are the wrong shape on purpose — they are
the source material. Re-crop each one to a square and save over it, keeping the
filename identical. Nothing here is wired into the site yet, so a wrong-ratio
file sitting in the folder breaks nothing.

## Source resolution — read this before quoting the job

Only 8 of the 38 sources are big enough to yield a 1440 × 1440 crop. Squares are
cut from the **short side**, so a 1600 × 800 banner tops out at 800 × 800.

**Fine at 1440 (8):** about-directors-message, about-leadership,
about-our-community-mentor-empowerment, academics-performing-arts,
academics-visual-arts, community-outreach, house-system, outbound-adventures.

**Tops out near 1350 (5):** about-our-community-parents-as-partners,
about-our-spaces, achievements, enrichment-clubs,
socio-emotional-ethical-learning.

**Tops out at 1030 or below (25):** everything else — most of the
`*-hero.jpg` set is a 1600 × 800 web crop, giving only 800 × 800.

**Two are unusable and need fresh artwork:**

- `academics.jpg` — source is 580 × 350
- `admissions.jpg` — source is 300 × 300 (already square, but far too small)

So either the originals come back from the photographer for the sub-1080 group,
or the delivery spec drops to **1080 × 1080** and the handful that can't even
reach that get re-shot or re-designed. Worth settling before work starts.

## Specs for the designer

| | |
|---|---|
| Aspect ratio | **1:1 (square)** — the phone hero is a square, not a letterbox |
| Size | **1440 × 1440 px** where the source allows (covers 3× retina on the widest phone); see the resolution note above — most sources cap lower |
| Format | `.jpg`, quality ~80 |
| File size | keep under 300 KB — these are the largest image on the page |
| Safe area | the page title sits **bottom-left**. Keep faces and key subject matter out of the bottom-left third, and keep that corner mid-to-dark so white text stays readable. |
| Colour | a light dark wash (8% black) is applied over the whole image by the site — don't bake one in |

These are crops/re-frames of the existing desktop banners, not new photography,
unless noted. The desktop file is listed so the same shoot/frame can be reused.

## Files needed

### Main pages

| Page | Filename to deliver | Current desktop banner |
|---|---|---|
| /academics | `academics.jpg` | `/assets/acadamic-hero.jpg` |
| /achievements | `achievements.jpg` | `/assets/achievements-hero.jpg` |
| /admissions | `admissions.jpg` | `/assets/ParentWalk-in.jpg` |
| /admissions/enquiry | `admissions-enquiry.jpg` | `/assets/enquiry-hero.jpg` |
| /admissions/fee-structure | `admissions-fee-structure.jpg` | `/assets/fee-structure-hero.jpg` |
| /admissions/guidelines | `admissions-guidelines.jpg` | `/assets/guidelines-hero.jpg` |
| /admissions/online-registration | `admissions-online-registration.jpg` | `/assets/online-registration-hero.jpg` |
| /admissions/procedure | `admissions-procedure.jpg` | `/assets/procedure-hero.jpg` |
| /awards | `awards.jpg` | `/awards/hero.jpg` |
| /community-outreach | `community-outreach.jpg` | `/assets/community-outreach/banner.jpg` |
| /contact | `contact.jpg` | `/assets/contact-hero.jpg` |
| /enrichment-clubs | `enrichment-clubs.jpg` | `/assets/enrichment-clubs-hero.jpg` |
| /events | `events.jpg` | `/assets/events-hero.jpg` |
| /house-system | `house-system.jpg` | `/assets/houses/house-flags-hero.jpg` |
| /news | `news.jpg` | `/assets/news-hero.jpg` |
| /newsletters | `newsletters.jpg` | `/assets/newsletters-hero.jpg` |
| /outbound-adventures | `outbound-adventures.jpg` | `/assets/outbound-adventures/banner.jpg` |
| /socio-emotional-ethical-learning | `socio-emotional-ethical-learning.jpg` | `/assets/seel/banner.jpg` |
| /student-leadership | `student-leadership.jpg` | `/assets/student-leadership/banner-final.jpg` |
| /wellbeing | `wellbeing.jpg` | `/assets/wellbeing-hero.jpg` |

`/sewa` runs the same programme page as `/community-outreach` with different
wording — it reuses `community-outreach.jpg`, no separate file needed.

### About

| Page | Filename to deliver | Current desktop banner |
|---|---|---|
| /about/advisors | `about-advisors.jpg` | `/assets/advisors-hero.jpg` |
| /about/chairman-message | `about-chairman-message.jpg` | `/assets/aniup1.jpg` |
| /about/directors-message | `about-directors-message.jpg` | `/assets/executive-director-message.jpeg` |
| /about/faqs | `about-faqs.jpg` | `/assets/faqs-hero.jpg` |
| /about/guiding-principles | `about-guiding-principles.jpg` | `/assets/prupose.jpg` |
| /about/leadership | `about-leadership.jpg` | `/images/leadership/our_leadership_banner.jpg` |
| /about/our-community | `about-our-community.jpg` | `/assets/directorup.jpg` |
| /about/our-spaces | `about-our-spaces.jpg` | `/assets/our-spaces-hero.jpg` |
| /about/statutory-compliances | `about-statutory-compliances.jpg` | `/assets/kws-school-building.jpg` |
| /about/who-we-are | `about-who-we-are.jpg` | `/assets/who_we_are_banner.jpg` |

The four portrait-led ones above — chairman, directors, leadership, our-community
— are the ones that most need a real re-crop rather than a centre crop, since a
square cut of a wide group shot loses the people at the edges.

### Our Community sub-pages

| Page | Filename to deliver | Current desktop banner |
|---|---|---|
| /about/our-community/mentor-empowerment | `about-our-community-mentor-empowerment.jpg` | `/assets/mentor-empowerment/banner.jpg` |
| /about/our-community/parents-as-partners | `about-our-community-parents-as-partners.jpg` | `/assets/parents-as-partners/banner.jpg` |
| /about/our-community/didis-and-bhaiyas | `about-our-community-didis-and-bhaiyas.jpg` | `/assets/didis-and-bhaiyas/banner.jpg` |

### Academics sub-pages with a photo hero

| Page | Filename to deliver | Current desktop banner |
|---|---|---|
| /academics/visual-arts | `academics-visual-arts.jpg` | `/assets/visual-arts/hero.jpg` |
| /academics/performing-arts | `academics-performing-arts.jpg` | `/assets/performing-arts/hero.jpg` |
| /academics/sports | `academics-sports.jpg` | `/assets/sports/pe-hero-basketball.jpg` |
| /academics/digital-literacy | `academics-digital-literacy.jpg` | `/assets/digital-literacy/hero.jpg` |
| /academics/inclusion-every-child-belongs | `academics-inclusion-every-child-belongs.jpg` | `/assets/academics/inclusion.jpg` |

**Total: 39 images.**

## Not needed — these heroes are films, not photos

Home, `/campus-tour`, `/academics/foundation-school`, `/academics/junior-school`,
`/academics/senior-school`. The homepage already ships a phone cut of the film at
`/assets/kws-hero-mobile.mp4`.

`/academics/special-education` has no hero artwork at all yet — it renders the
grey placeholder. If a banner is being designed for it, ask for the desktop
version too.

## For developers

Nothing here is wired up until the file exists. Once an image lands, pass it to
the hero as the mobile source — the desktop banner stays untouched and keeps
serving everything from `md` up.
