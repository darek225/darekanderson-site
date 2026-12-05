# ANDOLA PAGE OVERHAUL — report (2026-12-05)

Scope: `work/andola.html` + new page-scoped `assets/andola-page.css` + 23 new photos under `assets/photos/jobs/andola-gallery/`. No other page touched; shared files (`pass3.js`, `pass3.css`, `web2.css`, `pass2.css`) untouched.

## 1. Story + description added

Two new sections sit between the index card and the case-file tabs. All copy is factual record in plain neutral language; no first-person belief/motive/pitch copy was written. Sources: this page's own numbers panel, story.html, businesses.html, and andolalandscaping.com.

**THE BUSINESS** (verbatim as published):

> Andola Landscape Services is a landscaping company based in Matthews, North Carolina. It works across Matthews, Weddington, Waxhaw, Indian Trail, Stallings, and South Charlotte, on residential yards and commercial properties: recurring lawn care and grounds maintenance on one side, project work like patios, drainage, and planting installs on the other.
>
> The field work started before the company did. The Novant Health property in Wesley Chapel has been maintained under subcontract with North American Lawn and Landscape since the summer of 2025. The business itself started in November 2025, and the business bank account opened in January 2026. The first eight months on the books, February to October 2026, are in the numbers panel below.
>
> Andola sells the work on a fixed model, listed on the company website: a flat price in writing before any work is dispatched, photo proof of the finished job and the customer's sign-off before payment is charged, and a fixed roster of insured, verified local pros, so the same people return to a property visit after visit. Work that North Carolina reserves to license holders, like pesticide applications and irrigation, is arranged through licensed partners and coordinated by Andola. Plans are fixed-term, with no auto-renew.

**THE WORK**: intro line "Eleven services, as listed on andolalandscaping.com, plus commercial contracts." followed by a 12-block grid (11 services + Commercial), each name + the one-line description published on the Andola site. Index card CONTENTS line updated to match ("The business · The work · Built · What broke · How I judge it · Results").

### Services enumerated from andolalandscaping.com

| # | Service | Source URL | Description as published there |
|---|---------|-----------|-------------------------------|
| 1 | Basic Mowing | https://andolalandscaping.com/services/mowing | Weekly or bi-weekly mowing and edging on a consistent route schedule, flat priced per visit. |
| 2 | Core Aeration & Overseeding | https://andolalandscaping.com/services/core-aeration-overseeding | Core aeration and overseeding that breaks up red clay compaction and thickens fescue lawns for the fall growing window. |
| 3 | Leaf Removal & Full Cleanup | https://andolalandscaping.com/services/leaf-removal | Full-service leaf removal and haul away, sold as single visits or the Leaf Season Pass. You never touch a leaf bag. |
| 4 | Mulch & Pine Straw | https://andolalandscaping.com/services/mulch-pine-straw | High-quality mulching and pine straw for weed control, moisture retention, and stunning beds. |
| 5 | Pruning | https://andolalandscaping.com/services/pruning | Shrub and crepe myrtle pruning, shaping and maintenance for healthy, beautiful ornamental plants. |
| 6 | Gutter Cleaning | https://andolalandscaping.com/services/gutter-cleaning | Gutter clean-out and roof blow-off to protect your home, bundled with leaf visits in season. |
| 7 | Pressure & Soft Wash | https://andolalandscaping.com/services/pressure-soft-wash | House and driveway pressure and soft washing that restores curb appeal without damaging siding or concrete. |
| 8 | Stump Grinding | https://andolalandscaping.com/services/stump-grinding | Stump grinding arranged and coordinated through Andola: the stump is ground out and the area left clean, quoted flat before dispatch. |
| 9 | Weed Control & Fertilization | https://andolalandscaping.com/services/weed-control-fertilization | Season-long turf programs arranged through licensed partners, because NC law requires a licensed applicator for treatments. |
| 10 | Irrigation | https://andolalandscaping.com/services/irrigation | Irrigation installation, service, and winterization arranged through licensed partners and coordinated by Andola. |
| 11 | Hardscaping | https://andolalandscaping.com/services/hardscaping | Paver patios, retaining walls, and walkways arranged through licensed, insured specialist partners and coordinated by Andola. |
| + | Commercial | https://andolalandscaping.com/services/commercial | Grounds maintenance for businesses in Charlotte, Matthews, and Indian Trail, with monthly commercial contracts available (homepage). |

## 2. Card hover bend — removed on this page

- Mechanism: `assets/pass3.js` §5 adds `.p3-tilt` to `.index-card`/`.job-card` and on pointermove sets inline `perspective(700px) rotateX(±2.5deg) rotateY(±2.5deg)` (factor 5 × pointer offset ±0.5), with a .12s transition so it tracks the mouse tightly.
- Why it read as extreme here: the angle is small but the job cards are thousands of px tall (photo cards), so a center-origin tilt swings the top and bottom edges far on every mouse move.
- Before: rotateX/rotateY up to ±2.5deg at perspective(700px), live pointer tracking. After: **no bend at all on work/andola.html** (`transform:none !important` in the page-scoped sheet; pass3.js and other pages unchanged). Hover still answers with a border-color + shadow change (static, no motion). Reduced-motion users were already exempt from the tilt and stay exempt.
- Proof (headless Chrome, CDP): simulated pass3.js's exact worst-case inline transform on the Novant job card; computed transform read back `none`. 

## 3. Mouse bloom — removed on this page

- Mechanism: `.p3-tilt::after` in `assets/pass3.css` — a `radial-gradient(220px circle at var(--p3mx) var(--p3my), rgba(255,255,255,.20), transparent 65%)` whose center is the live pointer position (pass3.js writes `--p3mx/--p3my` on every pointermove), opacity 1 on hover. A white glow that follows the mouse across the card.
- Fix: `.p3-tilt::after` is `display:none` under the page scope. CDP proof: computed `display` of the ::after with the tilt class and pointer vars applied = `none`.

## 4. Project photos added — 23, from the Andola gallery

Source page for all 23: https://andolalandscaping.com/gallery (titles below are the gallery's own captions, used verbatim as the page captions). Downloaded, self-hosted in `assets/photos/jobs/andola-gallery/`, resized to max 1200px on the long edge, JPEG quality 80: 19.0 MB of originals → 6.7 MB total (132–479 KB each). No hotlinks.

| # | Caption (source title) | Local file | Source URL |
|---|------------------------|-----------|------------|
| 1 | Commercial Lawn Maintenance | commercial-lawn-maintenance-1.jpg | https://andolalandscaping.com/assets/IMG20260608162244_1781200142507-nPhmMKN0.jpg |
| 2 | Commercial Property Grounds | commercial-property-grounds.jpg | https://andolalandscaping.com/assets/IMG20260603192305_1781200145622-CbP9Ao6d.jpg |
| 3 | Commercial Parking Lot Care | commercial-parking-lot-care.jpg | https://andolalandscaping.com/assets/IMG20260603192221_1781200162603-__lLRqoF.jpg |
| 4 | Commercial Mowing Stripes | commercial-mowing-stripes.jpg | https://andolalandscaping.com/assets/IMG20260527153937_1780273031628-ClTwg2vd.jpg |
| 5 | Commercial Grounds Care | commercial-grounds-care.jpg | https://andolalandscaping.com/assets/IMG20260414123230_1778164340205-BDVKU4oW.jpg |
| 6 | Commercial Planting | commercial-planting.jpg | https://andolalandscaping.com/assets/IMG20260515103008_1780273031627-ByVMkFiX.jpg |
| 7 | Commercial Landscape Care | commercial-landscape-care.jpg | https://andolalandscaping.com/assets/IMG20260527165855_1780273031628-BOcf-p-E.jpg |
| 8 | Commercial Lawn Maintenance | commercial-lawn-maintenance-2.jpg | https://andolalandscaping.com/assets/IMG20260521110645_1780273031628-CvkrBOu1.jpg |
| 9 | Drainage System Installation | drainage-system-installation.jpg | https://andolalandscaping.com/assets/Untitled_design_(8)_1781200133731-za6wtZ8t.jpg |
| 10 | Rock Border & Drainage | rock-border-and-drainage.jpg | https://andolalandscaping.com/assets/Untitled_design_(9)_1781200130956-BfYF2Oxm.jpg |
| 11 | Landscape Lighting Install | landscape-lighting-install.jpg | https://andolalandscaping.com/assets/IMG_2785_(1)_1778164776985-Cw9YTHgj.jpg |
| 12 | Landscape Lighting | landscape-lighting.jpg | https://andolalandscaping.com/assets/IMG_2798_1778164767573-CDkfzjs3.jpg |
| 13 | Irrigation Installation | irrigation-installation.jpg | https://andolalandscaping.com/assets/IMG_3170_1778164785693-C__Qmkmd.jpg |
| 14 | Irrigation Repair | irrigation-repair.jpg | https://andolalandscaping.com/assets/IMG_3167_(1)_1778164801440-CPqm_s-6.jpg |
| 15 | Residential Lawn Care | residential-lawn-care.jpg | https://andolalandscaping.com/assets/IMG20260504190530_1778164348062-CTHhxZMG.jpg |
| 16 | Premium Turf Management | premium-turf-management.jpg | https://andolalandscaping.com/assets/IMG20260504190523_1778164352484-DKgRNf1H.jpg |
| 17 | Pine Straw Installation | pine-straw-installation.jpg | https://andolalandscaping.com/assets/IMG20260303125839_1778164324147-ChhEtTgg.jpg |
| 18 | Leaf Removal Service | leaf-removal-service.jpg | https://andolalandscaping.com/assets/IMG20251113152921_(2)_1778164306485-C6S8nT7i.jpg |
| 19 | Core Aeration | core-aeration.jpg | https://andolalandscaping.com/assets/IMG_2338_1778164362309-Ic2k2nNb.jpg |
| 20 | Property Cleanup | property-cleanup.jpg | https://andolalandscaping.com/assets/IMG_3158_1778164828642-DIvpcmRx.jpg |
| 21 | Custom Outdoor Structures | custom-outdoor-structures.jpg | https://andolalandscaping.com/assets/IMG_2554_1778164369138-BzOMHgo7.jpg |
| 22 | The Andola Team | the-andola-team.jpg | https://andolalandscaping.com/assets/IMG_9736_1778164306484-DVBHvvKD.jpg |
| 23 | Professional Equipment | professional-equipment.jpg | https://andolalandscaping.com/assets/IMG20260403160058_1778164331296-KEcjtFzN.jpg |

## 5. Gallery display

- Pattern: native `<details class="gal-more">` with a styled `<summary>` ("SHOW ALL 9 PHOTOS" / "SHOW ALL 23 PHOTOS"). No JS involved: closed by default in plain HTML, opens natively, keyboard reachable, focus-visible outline, and content can never be stranded by a script failure. This collapse is Darek's explicit order for this page.
- Initial sets: Novant card 4 of 9 visible (5 in the expander); new gallery card 6 of 23 visible (17 in the expander); patio before/after stays 4 of 4 (it is the written-up job story, and 4 small cells is the "few photos" size).
- Sizes: gallery cells are a uniform grid (min 140px columns, 4:3 crop via aspect-ratio + object-fit) instead of the old two-column masonry that ran 700×1543 portraits at full column width. Measured cell: 151×113 px at desktop width. The PLATE 01 specimen photo is capped at 400px wide / 520px tall (measured 396×520 rendered; was full column width at 1543px intrinsic height).
- Checks (headless Chrome): no horizontal overflow at 1280 (scrollWidth 1265) or 390 (390 = viewport, zero elements wider than the viewport); details closed on load with correct figure counts; 12 service blocks present; story text present.

## Gaps flagged for Darek (not filled)

1. **Partner history**: the brief for this lane listed "ran it with a partner, now sole owner" as an available story fact, but the buyout content was ordered removed from the site today (buyout-remove lane), so no partner/ownership narrative was re-added to this page. One factual line can be added if he wants it.
2. **Founding detail**: nothing on the site or the business site attests how the Novant subcontract started, who the first customers were, or why the name Andola. Not invented; available if he dictates it.
3. **Start-date wording**: the lane brief said "started it up in early 2026"; the site's own record (this page's numbers panel and story.html) says the business started Nov 2025 with the bank account opened Jan 2026. The page copy uses the site's dates.
