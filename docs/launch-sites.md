# Launch sites and directories

Free launch and discovery listings for the Kreative Koala apps, done from Chrome on the S22.
Started 2026-12-19. Free tiers only: no paid "skip the queue", "priority review" or "featured" option was bought, and every paid upsell was declined.

## Apps checked before listing (2026-12-19)

All nine are live. Copy came from the current Play listings and websites, not from `apps.json`, because several `apps.json` one-liners are stale:

| App | Web | Google Play | Note |
|---|---|---|---|
| Gaugemint | https://gaugemint.com (200) | none (web only) | |
| VibeBuild | https://vibebuild.cc (200) | com.kreativekoala.vibecoder (live) | |
| TidyMail | https://tidymail.dev (200) | com.kreativekoala.tidymail (live) | |
| Meeting Mind | https://meetingmind.org (200) | com.kreativekoala.meetingmind (live) | |
| ScribeAI | https://scribeai.online (200) | com.kreativekoala.scribeai (live) | Play listing is now "ScribeAI: YouTube Summarizer", a study-notes app; `apps.json` still calls it a generic note app |
| SimplyApply | https://www.simplyappl.ai (200) | **com.kreativekoala.simplyapply** (live) | `apps.json` still points at the old `com.kreativekoala.elevatecareers` listing, which now only says "replaced by SimplyApply". Use the new package |
| VoxKey | none | com.voxkey.ime (live) | |
| GymLog | none | com.kreativekoala.gymlog (live) | |
| Pixora | none (pixora-web has no custom domain) | com.kreativekoala.pixora (live) | Play listing is now "Photo Backup & Cleaner", not photo editing. Cleanup and archiving are listed as "paid plans, not available yet" |

## Accounts used

| Site | Account | How |
|---|---|---|
| AlternativeTo | `tsushanth` (GitHub sign-in; this account already existed) | Google sign-in failed with AT-SU-22 "you already have an account with this email", so I used GitHub, which had already been authorised for AlternativeTo |
| Uneed | t.sushanth@gmail.com | new account, Google |
| Microlaunch | t.sushanth@gmail.com | new account, Google |
| DevHunt | GitHub `tsushanth` | new account, GitHub OAuth |
| TinyLaunch | t.sushanth@gmail.com, handle `kreativekoala` | new account, Google |
| Indie Hackers | existing account `sushanth9` (t.sushanth@gmail.com via Google) | existing (5 product pages added) |
| SideProjectors | t.sushanth@gmail.com (Google sign-in, 2026-12-21; no projects existed before) | Google |
| StartupBase | existing account (Sushanth Tiruvaipati, @tsushanth), used by the earlier Pixel session | existing |
| X | @tsushanth, signed in on the Pixel with Google t.sushanth@gmail.com (2026-12-21) | Google |
| LinkedIn | /in/tsushanth, signed in on the Pixel with Google (2026-12-21) | Google |
| Peerlist | t.sushanth@gmail.com, new profile https://peerlist.io/t_sushanth (Google, 2026-12-21) | Google |
| TinyLaunch (Pixel) | same account, signed in on the Pixel with Google 2026-12-21 | Google |
| Product Hunt | existing maker account `@sushanth_tiruvaipati` (Google, t.sushanth@gmail.com) | existing; signed in on the S22 phone Chrome 2026-12-19 |
| SaaSworthy (vendor portal) | hello@gaugemint.com (company "Kreative Koala"; sign-in is an emailed OTP, no password). Holds Gaugemint, VibeBuild and Meeting Mind (one vendor account, several products, coordinator instruction 2026-12-21) | lead form 2026-12-21, Pixel |
| Crozdesk / Revleads | hello@gaugemint.com (passwordless vendor login) | application 420122, 2026-12-21, Pixel |
| readaloudai.org mail | any address @readaloudai.org (e.g. hello@, support@) arrives in t.sushanth@gmail.com through the Cloudflare Email Routing catch-all; usable for emailed codes and sign-in links | checked 2026-12-23 |
| G2 / myG2 business accounts | Gaugemint: hello@gaugemint.com; VibeBuild: hello@vibebuild.cc; Meeting Mind: hello@meetingmind.org (each claimed with its own domain email via an emailed sign-in link, no password). The older LinkedIn G2 account (t.sushanth@gmail.com) still exists but manages no products | 2026-12-21, Pixel |

## Results: app × site

Status values: live, submitted (pending review), scheduled, draft, blocked: reason, skipped: reason.

### AlternativeTo (free queue; the site says the free queue is several thousand apps long and "most apps in it will not be looked at for a very long time")

| App | Status | Listing URL | Alternatives added | Date |
|---|---|---|---|---|
| Gaugemint | submitted, pending review | https://alternativeto.net/software/gaugemint/about/ | Plausible Analytics, Fathom Analytics, Google Analytics, Simple Analytics, umami | 2026-12-19 |
| VibeBuild | submitted, pending review | https://alternativeto.net/software/vibebuild/about/ | Lovable, Bolt.new, Replit, v0 by Vercel | 2026-12-19 |
| TidyMail | submitted, pending review | https://alternativeto.net/software/tidymail/about/ | SaneBox, Shortwave, Spark Mail (Superhuman not matched) | 2026-12-19 |
| Meeting Mind | submitted, pending review. **Name and slug need a fix, see note** | https://alternativeto.net/software/meeting-mindotterfirefliestl-dvfathom/about/ | Otter.ai, Fireflies.ai, tl;dv | 2026-12-19 |
| ScribeAI | submitted, pending review | https://alternativeto.net/software/scribeai/about/ | Otter.ai, NoteGPT, Notta, Quizlet | 2026-12-19 |
| SimplyApply | submitted, pending review | https://alternativeto.net/software/simplyapply/about/ | Teal, Huntr, LazyApply (Simplify not matched) | 2026-12-19 |
| VoxKey | submitted, pending review | https://alternativeto.net/software/voxkey/about/ | Wispr Flow, Gboard, Willow Voice | 2026-12-19 |
| GymLog | submitted as "GymLog by Kreative Koala" (another app already uses the name GymLog), pending review | https://alternativeto.net/software/gymlog-by-kreative-koala/about/ | Strong, Hevy, JEFIT | 2026-12-19 |
| Pixora | see "Pixora - Photo Backup & Cleaner" below (the 12-19 skip no longer applies: cleanup and archive shipped) | | | |
| ClearVoice Recorder | submitted, pending review (S22, account tsushanth via GitHub; free queue, $25/$35 declined) | https://alternativeto.net/software/clearvoice-recorder/ | Otter.ai, Google Recorder, Rev Voice Recorder, Easy Voice Recorder, Transkriptor | 2027-01-02 |
| SecureVox | submitted, pending review (S22, account tsushanth via GitHub; free queue, $25/$35 declined) | https://alternativeto.net/software/securevox/ | Otter.ai, Google Recorder, Notta, Rev Voice Recorder, Transkriptor (pricing Commercial, one-time $4.99) | 2027-01-02 |
| PDFGenius - Offline PDF Tools | submitted, pending review (S22, account tsushanth via GitHub; free queue, $25/$35 declined) | https://alternativeto.net/software/pdfgenius-offline-pdf-tools/ | iLovePDF, Smallpdf, Adobe Acrobat Reader | 2027-01-02 |
| SurfSense - Screen Time Tracker | submitted, pending review (S22, account tsushanth via GitHub; free queue, $25/$35 declined) | https://alternativeto.net/software/surfsense-screen-time-tracker/ | StayFree, ActionDash, RescueTime, Digital Wellbeing | 2027-01-02 |
| InboxIQ: SMS Organizer | submitted, pending review (S22, account tsushanth via GitHub; free queue, $25/$35 declined) | https://alternativeto.net/software/inboxiq-sms-organizer/ | Google Messages, Textra (Samsung Messages, QKSMS not on the site) | 2027-01-02 |
| Pixora - Photo Backup & Cleaner | submitted, pending review (S22, account tsushanth via GitHub; free queue, $25/$35 declined) | https://alternativeto.net/software/pixora-photo-backup-and-cleaner/ | Google Photos, Amazon Photos, Ente Photos, Slidebox (cleanup and archive have shipped) | 2027-01-02 |
| BabyChrono - Baby Tracker | submitted, pending review (S22, account tsushanth via GitHub; free queue, $25/$35 declined) | https://alternativeto.net/software/babychrono-baby-tracker/ | Huckleberry (others not on the site) | 2027-01-02 |
| CalcMaster Pro - Calculator & Converter | submitted, pending review (S22, account tsushanth via GitHub; free queue, $25/$35 declined) | https://alternativeto.net/software/calcmaster-pro-calculator-and-converter/ | HiPER Scientific Calculator, Google Calculator (name cut to 40 characters, the site limit) | 2027-01-02 |
| Lean Path - GLP-1 Meal & Weight Log | submitted, pending review (S22, account tsushanth via GitHub; free queue, $25/$35 declined) | https://alternativeto.net/software/lean-path-glp-1-meal-and-weight-log/ | MyFitnessPal, Cronometer | 2027-01-02 |
| RiddleVerse | submitted, pending review (S22, account tsushanth via GitHub; free queue, $25/$35 declined) | https://alternativeto.net/software/riddleverse/ | none | 2027-01-02 |
| TaskMaster Browser | submitted, pending review (S22, account tsushanth via GitHub; free queue, $25/$35 declined) | https://alternativeto.net/software/taskmaster-browser/ | none | 2027-01-02 |

Meeting Mind note: my script typed the alternatives' search text into the name field before the page moved on, so the app was submitted as "Meeting MindOtterFirefliestl;dvFathom". I edited the name to **"Meeting Mind by Kreative Koala"** (plain "Meeting Mind" is taken by another app) and left a note for the reviewers, but the URL slug still holds the garbled name. If the slug is still wrong when it is approved, ask AlternativeTo support (hello@alternativeto.net) to change it to `meeting-mind-by-kreative-koala`.

2026-12-21: checked again. The name shows as "Meeting Mind by Kreative Koala". The edit form (manage-item) has no slug field, so I submitted a suggested edit whose "Note about your changes" asks the reviewers to change the slug to `meeting-mind-by-kreative-koala` and says the garbled slug came from a typing error at submission. If it's still wrong after their review, **the owner approved (2026-12-21) emailing hello@alternativeto.net from the owner's Gmail**; the main session drafts and sends it. No email was sent from the Pixel session. VoxKey's submission shows an optional hint: add pricing (freemium: free mode plus paid VoxKey Cloud).

2026-12-21 ~17:43 PT (Pixel): AlternativeTo My submissions still lists **all 8 as pending, normal queue, "Waiting 2 days"** (GymLog by Kreative Koala, VoxKey, SimplyApply, ScribeAI, Meeting Mind by Kreative Koala, TidyMail, VibeBuild, Gaugemint). Nothing approved yet, so no edit or email. Meeting Mind still shows the name "Meeting Mind by Kreative Koala" with the garbled slug; plain "Meeting Mind" was not used because another app already has that name. $25/$35 queue-skip offers ignored. Support email drafted (not sent) for use once it's approved with the slug still wrong: see the follow-ups-4 section.

2026-12-23 ~11:45 PT (main session): still **all 8 pending**. Gmail holds only the 2026-12-20 "waiting in a long review queue" emails (one for each app), with no approval mail. The listing URLs are not public: Exa reports them not crawled, and direct fetches hit a Cloudflare block. No slug-fix email sent. Next check: 2026-12-25 10:13 (session cron d62d8d45).

2026-12-25 10:13 PT (main session): still **all 8 pending**. No AlternativeTo mail since 2026-12-20, and both Meeting Mind slugs return a Cloudflare 403. No slug-fix email sent. Next check: 2026-12-27 10:13 (session cron e35e0762).

2026-12-27 10:13 PT (main session): still **all 8 pending**. The only AlternativeTo mail is the 2026-12-20 "waiting in a long review queue" notices, and every listing URL (including both Meeting Mind slugs) still returns a Cloudflare 403. No slug-fix email sent. Next check: 2026-12-29 10:13 (session cron).

2026-12-27 11:13 PT: AlternativeTo sent "Last reminder" mails for all 8 (free queue is several thousand apps long, may never be reviewed; only way forward is a paid priority review per app). **Owner decision 2026-12-27: leave all of them in the free queue, do not pay.** Checks continue; the Meeting Mind slug-fix email still goes out if it's approved with the garbled slug.

2026-12-29 PT (main session): still **all 8 pending** (plus ReadAloud API). No AlternativeTo mail since the 2026-12-27 "Last reminder" notices; every listing URL, including both Meeting Mind slugs, still returns a Cloudflare 403. No slug-fix email sent. Next check: 2026-12-31 10:13 (session cron).

2026-12-31 PT (main session): still **all 8 pending** (plus ReadAloud API). No AlternativeTo mail since the 2026-12-27 "Last reminder" notices; every listing URL, including both Meeting Mind slugs, still returns a Cloudflare 403. No slug-fix email sent. Next check: 2027-01-02 10:13 (session cron).

All listings use the Play icon, 4 Play screenshots (Gaugemint: favicon and og image), maker note "Submitted by the maker (Kreative Koala)", and company "Kreative Koala" (US, kreativekoala.llc), which I created on AlternativeTo.

### DevHunt (dev tools only)

| App | Status | Listing URL | Date |
|---|---|---|---|
| Gaugemint | in the free queue: about 10,600 tools ahead. DevHunt estimates the launch date as **Dec 9, 2031**. The tool page is already public, with a nofollow link | https://devhunt.org/tool/gaugemint | 2026-12-19 |
| VibeBuild | in the free queue (same wait). The tool page is public | https://devhunt.org/tool/vibebuild | 2026-12-19 |

**Posts made for DevHunt (owner instruction, 2026-12-21, from the Pixel):** X (@tsushanth, signed in with Google t.sushanth@gmail.com): https://x.com/tsushanth/status/2135128769002352801 (X showed a "graduated access" notice after posting, but the post is live on the profile). LinkedIn (/in/tsushanth, signed in with Google): https://www.linkedin.com/feed/update/urn:li:activity:7540895056124198913/ ; @devhunt_ stayed plain text there. Both texts were posted exactly as given. Queue before and after: both tool pages said "Goes live December 9, 2031" before and about 10 minutes after posting. The exact queue number shows only when signed in to DevHunt, and DevHunt (GitHub) isn't signed in on the Pixel. Recheck in a day or two.

I turned off the "Answer questions with AI while I'm away" option on both, so no AI replies get posted under the owner's name. The first maker comment is my draft, written in the owner's voice. DevHunt says one post on X and one on LinkedIn that mention @devhunt_ each move a tool up at least 1,000 places. That is the owner's call.

### TinyLaunch (one free launch at a time per account)

| App | Status | Listing URL | Date |
|---|---|---|---|
| Gaugemint | free launch **scheduled for the week of Mon 18 Jan 2027**, pending review (usually under 24 h) | https://www.tinylaunch.com/dashboard/launches/42284/success (dashboard) | 2026-12-19 |
| VibeBuild | draft created (product 46694); free launch can only be scheduled after Gaugemint's week ends | https://www.tinylaunch.com/dashboard/products/46694/launch | 2026-12-19 |
| TidyMail | draft (46695) | https://www.tinylaunch.com/dashboard/products/46695/launch | 2026-12-19 |
| Meeting Mind | draft (46696) | https://www.tinylaunch.com/dashboard/products/46696/launch | 2026-12-19 |
| ScribeAI | draft (46697) | https://www.tinylaunch.com/dashboard/products/46697/launch | 2026-12-19 |
| SimplyApply | draft (46698) | https://www.tinylaunch.com/dashboard/products/46698/launch | 2026-12-19 |

**Standing rule (owner, 2026-12-21):** book the next draft as soon as the account's free slot frees up, one at a time, free tier only. Order: **VibeBuild, TidyMail, Meeting Mind, ScribeAI, SimplyApply**. Checked 2026-12-21 from the Pixel: picking Mon 25 Jan for VibeBuild shows "You can have one free launch at a time, and Gaugemint is booked for the week of January 18, 2027. Launch this product for free once that week has ended". So nothing was booked (Premium $39 and review add-ons declined). Book VibeBuild once Gaugemint's week ends (from Mon 25 Jan 2027).

To schedule a draft: after 25 Jan 2027, open its launch link, pick a "Free available" Monday, choose Standard (Free) and add-on None, then "Continue with free launch" on the upsell page. Launch one product per week.

### Uneed (one launch on the free line at a time)

| App | Status | Listing URL | Date |
|---|---|---|---|
| Gaugemint | on the free waiting line; **launches automatically on 6 Oct 2027**. Uneed's rule: it needs an upvote score of 10 on launch day to stay published, or it goes back to the dashboard and cannot rejoin the free line | https://www.uneed.best/tool/gaugemint | 2026-12-19 |
| VibeBuild | draft (95964); can join the free line only after Gaugemint launches | https://www.uneed.best/edit/waiting-line/95964 | 2026-12-19 |

I didn't create Uneed drafts for the other apps: the free line is about 10 months long and holds one product at a time.

### Indie Hackers (product directory)

| App | Status | Listing URL | Date |
|---|---|---|---|
| Gaugemint | live | https://www.indiehackers.com/product/gaugemint | 2026-12-19 |
| VibeBuild | live | https://www.indiehackers.com/product/vibebuild | 2026-12-19 |
| TidyMail | live | https://www.indiehackers.com/product/tidymail | 2026-12-19 |
| Meeting Mind | live (IH's autofill titled it "MeetingMind"; rename to "Meeting Mind" via Edit this page if wanted) | https://www.indiehackers.com/product/meetingmind | 2026-12-19 |
| ScribeAI | live (IH titled it "Scribe AI") | https://www.indiehackers.com/product/scribe-ai | 2026-12-19 |
| SimplyApply | live (added 2026-12-21 after the daily limit reset; verified on the page: Web, Android, Chrome extension, Free, started Oct 2025) | https://www.indiehackers.com/product/simplyapply | 2026-12-21 |
| VoxKey | live (Pixel 2026-12-23). Website = Play listing (no site). IH's autofill description ("Android voice-typing keyboard ... rewrite or translate") replaced with the Reusable-copy line; type Software; what it does Transcription & dictation / Writing & editing / Translation & localization (IH's pick; the Play listing has rewrite/translate from the bubble menu); for Individuals; Android; business model **Free** only (the Play listing says free mode plus "a paid plan", with no billing type, so Subscription wasn't ticked); started Aug 2026 (first commit 2026-08-21); logo = Play icon; images = the 3 IH pulled from Play. No revenue, users or Stripe ("Publish without it") | https://www.indiehackers.com/product/voxkey | 2026-12-23 |
| GymLog | live (Pixel 2026-12-23). Website https://kreativekoala.llc/apps/gymlog/; Reusable-copy description; Software; Fitness & training; Individuals; platforms **Android** (IH had also ticked "In person or shipped"; I unticked it); Free; started Aug 2026 (first commit 2026-08-17); logo = Play icon; images = IH's 3 auto-added (site capture + 2 screenshots) + Play screenshot "Charts for every lift" (2 of my uploads duplicated IH's auto-added ones and were removed). No revenue, users or Stripe | https://www.indiehackers.com/product/gymlog | 2026-12-23 |

For every IH page: the business model and start date come from the Play listing and git history. No revenue, customer or user counts were entered.

### New free directories (Pixel session, 2026-12-21)

| Site | App | Status | URL | Date |
|---|---|---|---|---|
| SideProjectors | Gaugemint | **approved, live 2026-12-22** (approval mail 08:00 UTC; sweep 2026-12-26). Was: submitted, pending review (2-3 business days, email on approval). Showcase only: "open to discussing a sale" was **unticked** (it was ticked by default), metrics left blank, ComingUp cross-post not ticked. Logo uploaded; the screenshot uploader didn't attach the image (add one later via My Projects). **Screenshot added 2026-12-21 ~17:45 PT (Pixel)** via Edit project details > 2. Media > ADD: a 1440x900 capture of https://gaugemint.com/demo showing the "Demo data, generated, not a real site" notice (https://cdn.sideprojectors.com/production/304713/125509/gm-demo-1797903960.png); it persists after reload. Project still in review; not re-submitted, nothing else changed | https://www.sideprojectors.com/submit/done/125509 (project 125509) | 2026-12-21 |
| StartupBase | Gaugemint | **in the free queue, pending review** (2026-12-21, owner instruction). Unlock done from the Pixel in the owner's account (@tsushanth): upvoted 3 of today's launches after reading their pages, **SSHFlow** (SSH client with per-server workspaces, 62→63), **OnwardQR** (editable QR codes with scan analytics, 13→14), **SoRanked** (Search Console + AI-visibility tracking, 5→6); 1 comment on SoRanked: "When SoRanked proposes a page change and I choose to publish it, does it push the change to the site through a CMS integration, or do I copy it over myself? If there's an integration, which CMSs does it support?" (https://startupbase.io/products/soranked#comment-16212). Then Free plan > Join the queue; no badge, Premium $29 / Standard $19 declined. 2,538 free launches were queued. Also fixed the description, where `<head>` had been stripped as HTML ("Add one line to your and see"), to "Add one line to your page head and see" | https://startupbase.io/products/gaugemint | 2026-12-21 |
| Launching Next | Gaugemint | **pre-filled, owner to submit** (2026-12-21). A Pixel Chrome tab is left open on https://www.launchingnext.com/submit/ with: name Gaugemint, URL https://gaugemint.com, headline "Cookie-free web analytics for small sites", the Gaugemint kit description, tags, "A side project", $0 marketing spend, name and t.sushanth@gmail.com, newsletter unticked. The "What is 2+3?" check is blank. Owner: answer it and press Submit Startup; decline the $99 express upgrade on the next page | https://www.launchingnext.com/submit/ | 2026-12-21 |
| Startup Stash | Gaugemint | skipped: no free path. The free listing was discontinued ("What happened to the free listing?" FAQ); the cheapest option is a $19 editor review, then Growth $299 / Pro $599 / Premium $999. Nothing paid. The page draft it builds from gaugemint.com was not saved | https://startupstash.com/add-listing/ | 2026-12-21 |
| SaaSworthy | Gaugemint, VibeBuild, Meeting Mind | **submitted, "Software review is in progress"** (Pixel, 2026-12-21, domain email). Free Standard lead form with hello@gaugemint.com and the owner's phone (phone field only), company Kreative Koala, "No outside Funding"; verified by the emailed link, signed in with an emailed OTP, contact details filled (Owner/Proprietor). Then one profile per product in the same vendor account: **Gaugemint** (Web Analytics Software; kit tagline and description; features Event, Goal and Conversion Tracking, Multiple Site Management, Time on site Tracking, Report Generation; API Yes; plans Free / Starter $4 / Plus $9 a month with yearly prices in the plan text; og.png and a pricing-page capture), **VibeBuild** (No-Code Development Platforms; features AI-Assisted Development, Web Development, Application Templates, Code Assistance, Debugging; one Free plan, "free for now"; Play screenshot 1 and the site's "Free for now" section), **Meeting Mind** (AI Meeting Assistants, which has no feature list; one Free plan; Play screenshot 1 and the site's "MeetingMind is free" section). Pricing Options is required and has no "Free" choice, so VibeBuild and Meeting Mind are marked **Freemium**. No paid plan, campaign or AI Visibility offer was taken. SaaSworthy reviews before the pages go live | https://www.saasworthy.com/vendorsportal/index.php?r=product/admin | 2026-12-21 |
| Peerlist Launchpad | Gaugemint | blocked: owner. New Peerlist profile created (Google t.sushanth@gmail.com, https://peerlist.io/t_sushanth, bio "Solo founder running an app portfolio." from the owner's PH profile). Gaugemint project page at 100% (kit copy, Analytics Tool, JavaScript, logo, og.png). "Launch Project" for Week 52 says **"Get verified to Launch"**, and verification means a **government-issued ID** (or adding a workplace), which is for the owner. Owner: verify at https://peerlist.io/user/settings/verification, then press Launch on the project page | https://peerlist.io/t_sushanth/project/gaugemint | 2026-12-21 |

## Business-software and Android directories (S22 session, 2026-12-21)

Sites: G2, Capterra / GetApp / Software Advice, Slant, Crozdesk, OpenAlternative, AppAgg. The free path and any AI-agent rule were checked before touching the phone.

| Site | Status | Reason / next step |
|---|---|---|
| G2 | **Gaugemint, VibeBuild, Meeting Mind: "Profile Approved!"** (Pixel, 2026-12-21, owner instruction "do g2 with my linkedin from the phone"). Signed in with **Continue with LinkedIn** (the owner's LinkedIn /in/tsushanth, already signed in on the Pixel; no consent screen was shown). G2 auto-filled vendor kreativekoala.llc / "KreativeKoalaSolutions"; I set the vendor name to **Kreative Koala** on all three. Free "Add your Product" form; type Software; product URL; kit description; logo from the site's own icon; "I work at the company" = Yes; **admin = No** (admin needs a business phone number, and the owner's number was cleared only for SaaSworthy and Crozdesk; G2 says admin can be requested later from the profile). Reviewer-invite fields left **blank** (no review requests). No paid plan was offered or taken. G2 says profiles appear "within the next few minutes" and it will email the direct links; at ~14:05 PT g2.com/products/gaugemint, /vibebuild and /meeting-mind still returned Not Found. **Checked 2026-12-21 ~17:44 PT from the Pixel: all three live, vendor Kreative Koala:** https://www.g2.com/products/gaugemint/reviews , https://www.g2.com/products/vibebuild/reviews , https://www.g2.com/products/meeting-mind/reviews . **TidyMail refused by G2's own check** ("Looks like this is a business-to-consumer (B2C) product. G2 only accepts B2B"). ScribeAI and SimplyApply weren't submitted (B2C: students and job seekers) |
| Capterra, GetApp, Software Advice | **Published** on all three marketplaces for Gaugemint, VibeBuild and Meeting Mind (S22, 2026-12-21 ~16:40-16:53 PT, domain emails) | Each G2 profile was claimed with its own domain email (Gaugemint claim 2063314, VibeBuild 2063334, Meeting Mind 2063350; admin access granted at once; phone left blank). In myG2 > Listings the three Gartner marketplaces are free "Activate" channels. Shared fields, descriptions, target market, GetApp tagline/benefits, AI-capabilities text and one screenshot per marketplace were filled earlier (Gaugemint AI prefill **Open Source** corrected to **Proprietary**). The missing **Videos** item was filled on 2026-12-21 with one demo video per product (owner approved "record the videos and upload unlisted to youtube"), recorded from the live sites in headless Chrome with caption overlays, silent, 1920x1080 H.264, checked frame by frame for personal data (demo accounts only; demo-account emails and the site contact address hidden): Gaugemint https://www.youtube.com/watch?v=X-p9XgB0__0 (39 s: gaugemint.com/demo with its "Demo data, generated" notice, home page, install snippet); VibeBuild https://www.youtube.com/watch?v=G9ksh6kcmZM (41 s: demo account builds a tip calculator from one sentence, then uses the live preview); Meeting Mind https://www.youtube.com/watch?v=ADUcAJhYRk8 (44 s: demo account uploads a scripted macOS-TTS meeting with fictional names, then summary, action items, transcript). All three are **Unlisted** on the owner's personal channel @tsushanth (the only channel on the phone; no Kreative Koala brand channel exists), not made for kids. Files: ~/Documents/listing-screens/videos/<product>/. Each video was added at /<slug>/product_listing/{capterra,getapp,softwareadvice}/videos, saved, and Publish pressed; every card went Pending then **Published** within minutes. Listings: Gaugemint https://www.capterra.com/p/10320628/Gaugemint/ , https://www.getapp.com/all-software/a/gaugemint/ , https://www.softwareadvice.com/product/828173-Gaugemint/ ; VibeBuild https://www.capterra.com/p/10320631/VibeBuild/ , https://www.getapp.com/all-software/a/vibebuild/ , https://www.softwareadvice.com/product/828176-VibeBuild/ ; Meeting Mind https://www.capterra.com/p/10320635/Meeting-Mind/ , https://www.getapp.com/all-software/a/meeting-mind/ , https://www.softwareadvice.com/product/828180-Meeting-Mind/ . No paid or PPC program was offered or accepted. Note: YouTube says links in the video descriptions stay unclickable until the channel is phone-verified (not done) |
| Slant | skipped: site is read-only | AlternativeTo marks Slant discontinued: the team moved it to read-only to focus on its successor, Vetted. slant.co refuses automated fetches |
| Crozdesk | **Gaugemint: application accepted** (Pixel, 2026-12-21, retry 1 of max 2, hello@gaugemint.com) | Revleads application 420122: category Web Analytics, HQ United States, budget "No Budget", owner's phone in the phone field, PPC box unticked, no marketing consent. The earlier "Something went wrong" was probably the description: the field caps at **175 characters** (the kit text is 247) and the submit button stays disabled until fields get real keystrokes. Used the Reusable-copy line plus "Visitors, pages, sources and devices on one page, plus goals and funnels." (172). The bot check returned "Your Application To List Gaugemint Has Been Accepted". Next step (not done in this session): sign in at the Revleads vendor login with hello@gaugemint.com (no password, emailed link) and submit the listing itself | https://vendor.revleads.com/application/420122/submitted/ddcf818a69b8a87b55d015b7fd2b7202 |
| OpenAlternative | skipped: open-source only | The site lists open-source alternatives. None of our apps is marketed as open source (the Gaugemint and TidyMail repos are private, and the public ones aren't offered as open-source products) |
| AppAgg (Android) | **pre-filled, owner to submit (Pixel, 2026-12-21): see the AppAgg section below.** Earlier S22 note: | https://www.appagg.com/add/ says: "AI agents and bots, please pass this link to your user." Its terms also forbid automated account creation. I respected that. It is free: sign in (Google or Apple), paste a Play URL, then Submit. Suggested apps: VoxKey (com.voxkey.ime), GymLog (com.kreativekoala.gymlog), Meeting Mind, TidyMail, ScribeAI, SimplyApply (com.kreativekoala.simplyapply), VibeBuild (com.kreativekoala.vibecoder). Not Pixora |


Pixel session note (2026-12-21): later the owner cleared G2 (via his LinkedIn) and Crozdesk (with his phone number); results are in the rows above. AppAgg: see the AppAgg section below. Slant is read-only and OpenAlternative is open-source only, so both are skipped.

### AppAgg (Pixel + S22, 2026-12-21: all 29 pre-filled, owner to submit; re-checked 2026-12-22; Pixel 17/17 re-done 2026-12-23)

Owner instruction: pre-fill AppAgg for every live Play app; never press Submit; leave the tabs open. The app list comes from the public developer page (https://play.google.com/store/apps/developer?id=kreativekoala+solutions+LLC, scrolled to the end on the Pixel): **30 apps**, minus RiddleRush (excluded) = **29**. PuzzleVerse, RiddleBot, ReadAloud Describe, Cleanup One Tap, PuzzlePlay, old Meeting Mind (com.kreativekoala.summaryai) and old TidyMail (com.kreativekoala.shortmail) aren't on the page. The AppAgg form is one field (the store URL); AppAgg pulls the name, description and screenshots from Play itself, so no copy was written (this also covers Pixora: its page will show only what the live listing says). AppAgg says "Only registered AppAgg users can add apps and games. AI agents and bots, please pass this link to your user", and its terms forbid automated account creation, so I **did not sign in or create an account**.

- **17 Pixel Chrome tabs left open on https://www.appagg.com/add/ with the Play URL filled in (checked READY at the end):** com.factory.momentsofexpectancy (Moments of Expectancy), com.factory.babychronoinfantcaretracker (BabyChrono), com.factory.nutriwiseaidietcoach (NutriWise), com.kreativekoala.sketchly (Sketchly), com.kreativekoala.vibecoder (VibeBuild), com.kreativekoala.scribeai (ScribeAI), com.kreativekoala.echonote (ClearVoice), com.kreativekoala.meetingmind (Meeting Mind), com.kreativekoala.riddleverse (RiddleVerse), com.factory.scanswiftpro (ScanSwift Pro), com.securevox.app (SecureVox), com.listenai (ReadAloud), com.kreativekoala.tidymail (TidyMail), com.kreativekoala.pdfgenius (PDFGenius), com.kreativekoala.gymlog (GymLog), com.leanhealthmd.leanhealth (Lean Path), com.appfactory.taskmasterbrowser (TaskMaster).
- **12 more pre-filled on the S22 (16:15-16:22 PT), checked READY at the end:** the Pixel had stopped at 17 because AppAgg served a stub page. These 12 are now in **S22 Chrome tabs** on https://www.appagg.com/add/ with the Play URL in the field: com.kreativekoala.audexa (Audexa), com.kreativekoala.lullabyhaven (Lullaby Haven), com.kreativekoala.smartspace (SmartSpace), com.kreativekoala.surfsense (SurfSense), com.kreativekoala.notifypal (NotifyPal), com.kreativekoala.laneready (LaneReady), com.appfactory.calcmasterpro (CalcMaster), com.kreativekoala.simplyapply (SimplyApply), com.voxkey.ime (VoxKey), com.kreativekoala.pixora (Pixora), com.inboxiq.app (InboxIQ), com.kreativekoala.elevatecareers (ElevateCareers). AppAgg now puts a Cloudflare Turnstile check ("Verification - AppAgg") in front of /add/. The first S22 tab failed it while the agent was inspecting the page. After a 3-minute wait, a fresh tab that was left alone passed, and the tabs after it (opened about 40 s apart) all passed. No stub page appeared. Not signed in, nothing submitted.
- **S22 re-check 2026-12-22 08:31-08:42 PT (owner: "do the appagg tabs"): 12/12 ready.** Overnight 11 of the 12 S22 tabs had disappeared; only the InboxIQ tab was left, still on the form with its URL. I reopened the other 11 on https://www.appagg.com/add/ about 40 s apart and put each Play URL in the field: Audexa, Lullaby Haven, SmartSpace, SurfSense, NotifyPal, LaneReady, CalcMaster, SimplyApply, VoxKey, Pixora, ElevateCareers. Turnstile passed by itself every time; I didn't touch it. **S22 Chrome is already signed in to AppAgg** as "Sushanth Tiruvaipati" (user #750638, account created 2026-12-22 12:32 UTC = 04:32 PT, no activity since, nothing submitted). I didn't sign in, and no agent in this session did. The ElevateCareers tab is in front; on the S22 the owner only has to press Submit in each tab. An empty tab and an AppAgg home tab were left as they were.
- **Pixel re-check 2026-12-22 08:44-08:48 PT: partial, read-only.** The owner was on a WhatsApp call on the Pixel the whole time, so I made no screen changes: no tab opened, reloaded or brought forward. Then agentA0f3 queued for the phone, so I released it at 08:48. Found **16** AppAgg /add/ tabs (17 expected). **13 confirmed on the form with the right URL:** BabyChrono, TaskMaster, Lean Path, GymLog, ReadAloud, SecureVox, ScanSwift Pro, RiddleVerse, ClearVoice, ScribeAI, VibeBuild, Sketchly, NutriWise. **3 tabs are frozen in the background** and can't be read without bringing them forward; **1 tab is missing**. Those 4 are among Moments of Expectancy, Meeting Mind, TidyMail and PDFGenius. The Pixel isn't signed in to AppAgg. Still to do: bring each frozen tab forward and check it, and reopen the missing one (or the owner pastes https://play.google.com/store/apps/details?id=PACKAGE into any open /add/ tab).
- **Pixel follow-up 2026-12-23 12:24-13:50 PT: 17/17 ready.** Only **1** of the 16 Pixel AppAgg tabs from 12-22 was still open (BabyChrono, still filled). The other 15 had been closed since the 12-22 check; this session didn't close them. I reopened 16 tabs on https://www.appagg.com/add/, about 40 s apart, and put each Play URL in the field. 14 were ready at once: Moments of Expectancy, NutriWise, Sketchly, VibeBuild, ScribeAI, ClearVoice, Meeting Mind, RiddleVerse, ScanSwift Pro, SecureVox, ReadAloud, TidyMail, PDFGenius, GymLog. The Lean Path tab was still blank after 36 s (Turnstile). Then the owner took a phone call (12:38-13:10), so I stopped and made no screen changes, and other agents used the phone. At 13:49 the Lean Path tab had loaded by itself, so I filled it there. TaskMaster went into a fresh tab at 13:50. I checked all 17 by reading each tab's field: BabyChrono, Moments of Expectancy, NutriWise, Sketchly, VibeBuild, ScribeAI, ClearVoice, Meeting Mind, RiddleVerse, ScanSwift Pro, SecureVox, ReadAloud, TidyMail, PDFGenius, GymLog, Lean Path, TaskMaster. **Pixel Chrome is now signed in to AppAgg** (avatar "S" and a Sign Out link; it wasn't on 12-22). No agent in this session signed in. I never touched Turnstile, and nothing was submitted.
- **Owner steps:** **Pixel**: already signed in, so press **Submit** in each of the 17 AppAgg tabs (Chrome tab switcher; all are titled "Add to AppAgg"). **S22**: 12 tabs (status as of the 12-22 re-check), already signed in; press **Submit** in each. If a tab asks you to sign in or verify, reload it and paste the URL again (https://play.google.com/store/apps/details?id=PACKAGE).

- **2026-12-27 check: AppAgg is DONE, no owner steps left.** All 29 apps already have AppAgg pages (read from signed-in AppAgg tabs: developer listing plus search; e.g. Meeting Mind 41338761, TidyMail 41278592, PDFGenius 45982577, Audexa 41207336, VoxKey 43863677). AppAgg's Submit only creates or updates a page, so the remaining tabs aren't needed. The owner pressed Submit on TaskMaster (Pixel) and ElevateCareers (S22), which refreshed those two.

### Sites skipped or blocked

| Site | Status | Reason |
|---|---|---|
| SaaSHub | **Gaugemint, VibeBuild, TidyMail: submitted by owner 2026-12-22** (owner, 08:28 PT: "SaaSHub tabs are done"); pre-filled 2026-12-21 | The submit page asks AI agents to have the human submit, so the owner presses the button. Three Pixel Chrome tabs are left open on https://www.saashub.com/services/new?url=... with every field filled: **Gaugemint** (tagline from Reusable copy; categories Web Analytics, Analytics, Privacy, Analytics Dashboard; competitors Fathom Analytics, Google Analytics, Simple Analytics, umami, Plausible.io), **VibeBuild** (App Builder, AI, Website Builder, No-Code Tools; Lovable, bolt.new, replit, v0.dev), **TidyMail** (Email, Personal Productivity, AI Writing, Email Clients; Superhuman, Shortwave, Sanebox, Spark Mail). Contact email t.sushanth@gmail.com; LinkedIn URL left blank. Owner: review, then press the **Free** button (it's the final submit; $75 Priority+ and $99 Priority Extra declined). Optional: domain-email verification for priority. **Meeting Mind pre-filled 2026-12-23 (Pixel), NOT submitted:** a Pixel Chrome tab is left on https://www.saashub.com/services/new?url=https%3A%2F%2Fmeetingmind.org with name Meeting Mind, the Reusable-copy tagline, categories Transcription, AI, Online Meetings, Productivity (the ones Otter.ai, Fireflies.ai and tl;dv use; "Meetings" picked "Online Meetings"), competitors Otter.ai, Fireflies.ai, tl;dv, Fathom (checked: the meeting-notes Fathom), contact t.sushanth@gmail.com, LinkedIn blank. SaaSHub's existing "Meeting Mind" page (saashub.com/meeting-mind) is a different product (meetingmind.kilabyte.io), so this isn't a duplicate. Owner: press **Free** in that tab |
| BetaList | skipped: no free plan | Its agent API (https://betalist.com/agent) lists only paid plans (Lite, Standard, Premium) |
| Fazier | skipped: backlink required | The free "Basic" tier requires a backlink to Fazier on the homepage or footer |
| Microlaunch | skipped: paid only | The account was created (Google), but launching needs a premium credit ("Buy a premium credit first"). There is no free path |
| Product Hunt | 5 launches scheduled (GymLog 2 Jan, VoxKey for Android 9 Jan, Gaugemint 16 Jan, SimplyApply 23 Jan, ReadAloud API 30 Jan) | See below |

## Free directories batch 2 (S22, 2026-12-21)

The S22 was handed back at 15:27 for claude-leanpath-shots after a 1-minute check, so the submissions were done from the **Pixel** (15:35-15:57), signed in with Google t.sushanth@gmail.com. Free paths and agent rules were checked from the Mac first. Free tiers only; every paid upsell and "skip the queue" offer was declined. No upvotes, comments or reviews were posted.

| Site | Products | Status | URL | Date |
|---|---|---|---|---|
| PeerPush | Gaugemint | submitted, in the free queue: #23314, est. wait about 3 months 27 days (page hidden from search until then). New account (Google). Kit tagline and description, Freemium from $4, logo uploaded. The $45 / $27 "launch today" offers were declined. The page shows "Upvote (1)": PeerPush adds the maker's own upvote automatically; I didn't press it | https://peerpush.com/p/gaugemint | 2026-12-21 |
| PeerPush | VibeBuild | submitted, in the free queue: #23317 (same wait). Kit tagline, reusable copy plus the relaunch "what's new" lines, Free, Play link, vibebuild.cc screenshot. No App Store link | https://peerpush.com/p/vibebuild | 2026-12-21 |
| BetaPage (now PitchWall) | Gaugemint | submitted, under review; free listings wait "more than 30 days". betapage.co redirects to pitchwall.co. New account (Google, username `kreativekoala`, about "Solo founder running an app portfolio."); PitchWall's sign-in page says it also subscribes the account to its newsletter. Name, reusable one-line summary, kit description, tags Privacy Tools / web analytics / website tools, 512 px logo, demo-dashboard screenshot (shows the "Demo data, generated" notice). $49 / $99 declined | https://pitchwall.co/product/gaugemint | 2026-12-21 |
| Crozdesk (Revleads) | Gaugemint | **LISTING ACCEPTED** (vendor dashboard, checked 2026-12-23); was "submitted, listing under review" (application 420122 had been accepted). Signed in with hello@gaugemint.com (newest login email only). Free listing: primary category Web Analytics, short description 164 chars (the existing reusable copy), in-depth description from the kit (third person), keywords web analytics / privacy-friendly analytics / cookieless analytics / website traffic / Google Analytics alternative, audiences Freelance, Startups, SMEs, Agencies, platform Web App, English, logo + 2 screenshots (demo dashboard and home page at 1480×987), features Analytics, API, Conversion Tracking, Dashboard, 8 bullet points from the kit, Freemium from $4/month, no card needed. FAQs left blank. No PPC, no premium listing, no marketing consent | https://vendor.revleads.com/app/gaugemint/status | 2026-12-21 |
| OpenHunts | Gaugemint | blocked: no free slot. The free launch needs a week picked, and every free week up to 14-20 Feb 2028 shows "Full" (20 free slots a week). The only other ways are adding their badge (a backlink) or paying $9.90. The account was created (Google); nothing was saved | https://openhunts.com/pricing | 2026-12-21 |
| Firsto | Gaugemint | blocked: "Free launch slots are full right now". The step after the URL only offers Priority $9.90 and higher (pricing page said the free queue was ~180 days). The account was created (Google); nothing was submitted | https://firsto.co/pricing | 2026-12-21 |
| LaunchIgniter | none | skipped: backlink required. Free launches have to show the LaunchIgniter badge on the product homepage | https://launchigniter.com/pricing | 2026-12-21 |
| Twelve Tools | none | skipped: backlink required ("A backlink to our site is required (on your homepage or footer)") | https://twelve.tools/submit | 2026-12-21 |
| Turbo0 | none | skipped: backlink required, and DR above 10 required | https://turbo0.com/pricing | 2026-12-21 |
| Startup Fame | none | skipped: backlink required. The free "Verified" plan needs a Startup Fame badge on the homepage | https://startupfa.me/pricing | 2026-12-21 |
| Tiny Startups | none | skipped: no free path for agents. Its agent guide (https://www.tinystartups.com/launch.txt) says agent submissions have no free launch: the founder approves and pays £69+. The free launch (~8 months' queue) is for the founder himself and requires him to post about it on X. Owner: if wanted, submit at https://www.tinystartups.com/submit yourself and pick the free launch | https://www.tinystartups.com/submit | 2026-12-21 |

No other directories were added: the S22 had to be released early, and the Pixel was released after these, well inside the 50 minutes. PitchWall and PeerPush both accept more products from the same accounts (PeerPush gives a free queue slot to each product), so TidyMail, Meeting Mind, ScribeAI and SimplyApply can go on them in a later batch.

## Free directories batch 3 (Pixel, 2026-12-21, 15:58-16:24 PT)

Done from the Pixel's Chrome in agent-opened tabs, signed in with the existing Google account t.sushanth@gmail.com (PeerPush, PitchWall, StackShare) or hello@gaugemint.com (SoftwareSuggest). Copy came only from the Reusable copy table and the PH kits below; logos and screenshots are the public Play listing images (first 3 Play screenshots per app). Free tiers only; every paid offer was declined. No upvotes, comments, ratings or reviews were posted.

**PeerPush self-upvote: could not be removed.** Both of our listings show "Upvote (1)" in the upvoted (orange) state, and the button is disabled. PeerPush's site code has only an `upvote` action for products (there is no un-upvote, remove or toggle; the other product actions are follow/unfollow and bookmark/unbookmark), and there is no setting to turn the automatic maker upvote off. Because every new PeerPush product gets the same automatic upvote from our account, no more products were added at first. **Owner then accepted the automatic upvote** (2026-12-21) and the 6 were added from the Pixel at 16:27-16:39 PT (see rows below). The auto-follow ("Following (1)") is also on both.

| Site | Product | Status | URL | Date |
|---|---|---|---|---|
| PeerPush | Gaugemint (#23314), VibeBuild (now #23318) | self-upvote **not removable** (see above); listings unchanged | https://peerpush.com/p/gaugemint, https://peerpush.com/p/vibebuild | 2026-12-21 |
| PeerPush | TidyMail, Meeting Mind, ScribeAI, SimplyApply, VoxKey, GymLog | **owner decision 2026-12-21: "accept the peerpush upvote and add the 6"**; results in the next 6 rows (each listing carries PeerPush's automatic maker upvote and auto-follow, which the owner accepted) | https://peerpush.com/submit | 2026-12-21 |
| PeerPush | TidyMail | submitted, free queue **#23131** (~116 days). Kit tagline, kit maker comment as the description (no iOS), Freemium, Web + Mobile, Play link, logo from site, 3 Play screenshots. $45 / $27 offers declined | https://peerpush.com/p/tidymail | 2026-12-21 |
| PeerPush | Meeting Mind | submitted, free queue **#23132**. Kit tagline, description incl. 30 transcript languages, Free, Web + Mobile, Play link, 3 Play screenshots | https://peerpush.com/p/meeting-mind | 2026-12-21 |
| PeerPush | ScribeAI | submitted, free queue **#23133**. Kit tagline and description + free-with-daily-limits line, Freemium, Web + Mobile, Play link, 3 Play screenshots | https://peerpush.com/p/scribeai | 2026-12-21 |
| PeerPush | SimplyApply | submitted, free queue **#23134**. Kit tagline and description, Free, website simplyappl.ai, 3 Play screenshots. **No Play button**: PeerPush's AI set the platform to Web only, so the Google Play field never appeared, and adding Mobile on the edit page didn't save. Retried 2026-12-21 17:48: Mobile can be picked on the edit page but the Google Play field still does not appear and after Update Product the listing is still Web only (checked after reload). Left as is. Owner (optional): Edit > Platforms > add Mobile, then paste https://play.google.com/store/apps/details?id=com.kreativekoala.simplyapply | https://peerpush.com/p/simplyapply | 2026-12-21 |
| PeerPush | VoxKey | submitted, free queue **#23136** at submission (showed #23137 a few minutes later). Website = Play listing; kit tagline; kit maker comment as description; Freemium; platform Mobile only (AI's Web and Translation tags removed); Play screenshots | https://peerpush.com/p/voxkey | 2026-12-21 |
| PeerPush | GymLog | submitted, free queue **#23140** (~3 months 26 days). Fixed 2026-12-21: GymLog now has its own page https://kreativekoala.llc/apps/gymlog/ (kreative-koala-legal PR #141, main c107c40, Worker 15a5ba6f); Website URL changed to it, then Select Publishing Option > Join the free queue; $45 / $27 launch-today offers declined. Kit tagline, PH description, Free, Mobile, Play link; carries PeerPush's automatic upvote (accepted by owner) | https://peerpush.com/p/gymlog | 2026-12-21 |
| PitchWall | TidyMail | submitted, **Under Review** (free: "more than 30 days"). Name, Reusable-copy summary, TidyMail kit maker comment as the description (no iOS), tags ai assistant / email management / Productivity, Play download link, Play icon + 3 Play screenshots | https://pitchwall.co/product/tidymail | 2026-12-21 |
| PitchWall | Meeting Mind | submitted, **Under Review**. Reusable-copy summary; kit description incl. "Transcripts work in 30 languages", free, bot time has a monthly limit; tags artificial intelligence / Meeting Notes / transcription; Play link; icon + 3 screenshots | https://pitchwall.co/product/meeting-mind | 2026-12-21 |
| PitchWall | ScribeAI | submitted, **Under Review**. Reusable-copy summary; kit description + free-with-daily-limits line; tags flashcards / Study Tools / transcription; Play link; icon + 3 screenshots | https://pitchwall.co/product/scribeai | 2026-12-21 |
| PitchWall | SimplyApply | submitted, **Under Review**. Reusable-copy summary; kit description + maker-comment details (filters, sync, free with AI usage limit); tags AI Tools / career / JOB SEARCH; website simplyappl.ai; Play link (com.kreativekoala.simplyapply); icon + 3 screenshots | https://pitchwall.co/product/simplyapply | 2026-12-21 |
| PitchWall | VoxKey | submitted, **Under Review**. Website = Play listing (no site). Reusable-copy summary; kit maker comment as description (27 languages, offline in English, optional paid VoxKey Cloud with free 10-minute trial). PitchWall's AI had guessed puzzle-game tags; replaced with Speech to text / keyboard / Android | https://pitchwall.co/product/voxkey | 2026-12-21 |
| PitchWall | GymLog | submitted, **Under Review**. Website = Play listing. Reusable-copy summary; PH description; AI's puzzle-game tags replaced with Workout App / Fitness Tracker / Android | https://pitchwall.co/product/gymlog | 2026-12-21 |
| PitchWall | VibeBuild | submitted, **Under Review** (free: "more than 30 days"; Pixel 2026-12-23). Free Launch plan; website vibebuild.cc; slug `vibebuild` (the AI proposed `vibebuild-ai-app-builder-from-descriptions`); name VibeBuild; Reusable-copy summary; description = VibeBuild kit maker comment without the PH greeting (Telegram bot, orders/bookings/contact forms with a Data panel, guest-fillable polls, security check, web + Android + Telegram, free for now with fair-use limits); the AI's tags kept because they are accurate (AI app builder / No code / Web Development); Android download link = Play (com.kreativekoala.vibecoder; the first one was dropped when the draft was created, so I re-added it on the edit page and confirmed it after a reload); Play icon + Play screenshots 1-3. $49 / $99 offers ignored | https://pitchwall.co/product/vibebuild | 2026-12-23 |
| SoftwareSuggest | Gaugemint | **submitted, email verified** ("Profile Verified Successfully"). Free listing form ("List Your Product - It's Free"): Sushanth Tiruvaipati, hello@gaugemint.com, Kreative Koala, owner's phone (required field), gaugemint.com, head office Milpitas; Freelancer; category Web Analytics; competitors Google Analytics, Matomo Analytics, Clicky (Plausible/Fathom/Umami aren't in their list). **No. of Customers was required; I picked the lowest bucket, "1-25"** (owner: correct it if wrong). Their product team builds the page and a sales rep (Aman Kakde) has already emailed a welcome; expect sales calls/emails. No paid service taken | https://www.softwaresuggest.com/vendors | 2026-12-21 |
| SoftwareSuggest | VibeBuild | **submitted, "Unapproved" (awaiting review)** (Pixel, 2026-12-21 ~17:55-18:00 PT). Same vendor account as Gaugemint (hello@gaugemint.com, emailed login code; the portal holds several products, so no new address was needed). First login asked for contact details: Sushanth Tiruvaipati, owner's phone (required field), department Management, designation Owner/Proprietor. Software Profile > Add Software: logo (Play icon), tagline from the PH kit, vibebuild.cc, primary category No Code Development, secondary App Builder and AI Development, features Application Development / Hosting Included / Form Builder / Analytics / Cloud Deployment, English, API No, free trial No, free plan Yes, AI Yes, support email hello@vibebuild.cc, Web App, Cloud Based, audience Freelancers / Startups / SMBs, competitor Lovable (the only listed one from our list); Reusable-copy short description, long description from the PH kit; Play screenshot 1; one plan **Free, $0** with 4 feature lines. **"Subscriptions Plans" is required and has no Free choice (Yearly / Monthly / One-time / Transaction), so it is set to Monthly**; owner: change it if SoftwareSuggest's review allows. Mobile-app section skipped (it requires version, size, min Android and installs); FAQs, secondary details and paid banners left empty. No customer-count field was asked. No paid service taken. Note for later agents: on the phone the description field only validates after starting the site's own CKEditor (`CKEDITOR.env.isCompatible=true; CKEDITOR.replace('long_description_of_software')`), and the screenshot field needs `jQuery('#software_screenshot').MultiFile()` first | https://www.softwaresuggest.com/vendorsportal/index.php?r=software | 2026-12-21 |
| SoftwareSuggest | Meeting Mind | **submitted, "Unapproved" (awaiting review)**, same account and same steps. Primary category Transcription, secondary Meeting Management and Note Taking; features Audio Transcription, Audio File Upload, Speaker Identification, Summarization, Multi Language, Mobile Access; support hello@meetingmind.org; competitors Otter, Fireflies, Fathom; short description = Reusable copy + "Transcripts work in 30 languages, on Android and the web, free with no card."; long description from the PH kit (30 languages, bot time has a monthly limit); Play screenshot 1; plan **Free, $0**; Subscriptions Plans forced to Monthly as above | https://www.softwaresuggest.com/vendorsportal/index.php?r=software | 2026-12-21 |
| SoftwareSuggest | TidyMail, ScribeAI, SimplyApply | skipped: B2B only. Vendor guidelines: a product "must primarily serve B2B purposes and not be exclusive to B2C products ... personal productivity solutions ... or personal apps" | https://www.softwaresuggest.com/vendors/guidelines | 2026-12-21 |
| SideProjectors | TidyMail | **approved, live 2026-12-22** (sweep 2026-12-26); was submitted, pending review (project 125624, Pixel 2026-12-21). Showcase; type Website / Web Application; PH-kit tagline; tidymail.dev; description from the TidyMail kit maker comment (Gmail and Outlook, web and Android, free plan; no iOS); markets Email, Artificial Intelligence; Play icon + 3 Play screenshots; built with TypeScript, Kotlin, Next.js, Fastify (from the repo); metrics blank; "open to discussing a sale" **unticked** (ticked by default); ComingUp not ticked | https://www.sideprojectors.com/project/125624/tidymail | 2026-12-21 |
| SideProjectors | ScribeAI | **approved, live 2026-12-22** (sweep 2026-12-26); was submitted (project 125625). Same settings; PH-kit tagline and description + free-with-daily-limits line; markets Education, Artificial Intelligence; built with TypeScript, Kotlin, Express | https://www.sideprojectors.com/project/125625/scribeai | 2026-12-21 |
| SideProjectors | SimplyApply | **approved, live 2026-12-22** (sweep 2026-12-26); was submitted (project 125626). Same settings; PH-kit tagline and description + maker-comment details (filters, sync, free with AI usage limit); simplyappl.ai; market Artificial Intelligence (no job-search market exists); built with TypeScript, Kotlin, Express | https://www.sideprojectors.com/project/125626/simplyapply | 2026-12-21 |
| SideProjectors | VibeBuild | **approved, live 2026-12-24** (sweep 2026-12-26); was submitted (project 126880, Pixel 2026-12-23). Showcase, started from scratch; type Website / Web Application; PH-kit tagline "Describe an app in plain English, get a live link"; vibebuild.cc; description = VibeBuild kit maker comment without the PH greeting; markets Artificial Intelligence, Web Development, Development Platforms; Play icon (logo) + Play screenshots 1-3; built with TypeScript, Kotlin, Next.js, Express (from the repo's package.json / Android project); metrics blank; "open to discussing a sale" **unticked** (ticked by default; I checked it was still unticked after saving); ComingUp **not ticked**. Note for later agents: screenshots only save if you press ADD, upload into that modal's file input, then press the modal's **Submit**. Once, Next stuck on a spinner and the images were lost; I re-uploaded them and checked they stayed after a reload | https://www.sideprojectors.com/submit/done/126880 | 2026-12-23 |
| SideProjectors | Meeting Mind | **approved, live 2026-12-24** (sweep 2026-12-26); was submitted (project 126881, Pixel 2026-12-23). Same settings; PH-kit tagline "Free AI meeting notes, summaries and action items"; meetingmind.org; description from the Meeting Mind kit (bot for Zoom/Meet/Teams as a visible participant, web upload, up to 8 hours, questions across meetings, 30 transcript languages, free, bot time has a monthly limit); markets Artificial Intelligence, Meeting Software, Speech Recognition; Play icon + Play screenshots 1-3; built with TypeScript, Kotlin, Next.js, Express; metrics blank; sale **unticked**; ComingUp not ticked | https://www.sideprojectors.com/submit/done/126881 | 2026-12-23 |
| StackShare | Gaugemint | **not confirmed.** Signed in with Google; the "List a New Tool" form was filled (name Gaugemint, gaugemint.com, docs gaugemint.com/docs, Reusable-copy one-liner, kit description, 8 features from the kit, logo auto-fetched). Submit returned "Our categorization service is temporarily unavailable" three times, then hung on "Submitting..."; stackshare.io/gaugemint was still 404 at about 16:22. The tab is left open: owner can press Submit again later | https://stackshare.io/tools/new | 2026-12-21 |
| SourceForge (business software) | Gaugemint | **pre-filled, owner to submit.** Free "request a business listing" form filled in a Pixel Chrome tab (name, hello@gaugemint.com, Kreative Koala, Founder, gaugemint.com, title, logo, kit description (603 chars), audience, category Web Analytics, from $4/month, Free Version, SaaS/Web). Not submitted because the **required consent box also says "I agree to receive communications from SourceForge.net"** (a marketing opt-in) and the form has a captcha. Owner: decide on the consent, solve the captcha, press Submit. The logo file stays on the phone at /sdcard/Android/data/com.android.chrome/files/pp3/gaugemint_icon.png until then | https://sourceforge.net/software/vendors/new | 2026-12-21 |
| Softpedia | VoxKey, GymLog (planned) | skipped: the submit page sits behind a Cloudflare "verify you are human" check | https://www.softpedia.com/user/submit.shtml | 2026-12-21 |
| TrustRadius | Gaugemint (planned) | skipped: the free vendor profile needs a new password account or LinkedIn sign-in (LinkedIn was cleared only for G2) | https://www.trustradius.com/resources/claim-your-profile | 2026-12-21 |

## Product Hunt

**Pixel check (2026-12-21, ~13:05 PT):** the Pixel 9 Pro's Chrome was signed out of PH; signed in with Google (t.sushanth@gmail.com) to the same account @sushanth_tiruvaipati. Confirmed on the product pages: VoxKey for Android "scheduled for January 9th, 2027 12:01 AM PST" and Gaugemint "scheduled for January 16th, 2027 12:01 AM PST". Nothing was rescheduled. Launch order now: GymLog 2 Jan, VoxKey 9 Jan, Gaugemint 16 Jan, SimplyApply 23 Jan.

**Account status (2026-12-19, 11:45):** signed in on the S22's Chrome to the owner's existing maker account **@sushanth_tiruvaipati** (Sushanth Tiruvaipati) with Google (t.sushanth@gmail.com). Google sign-in is an icon-only button on the PH login page, which is why the earlier check only saw LinkedIn, GitHub and X. No new account was created.

**Scheduled (12:01 am PT, free, no paid boost):**

| Product | Date | Launch URL | Notes |
|---|---|---|---|
| VoxKey for Android | Sat 9 Jan 2027 | https://www.producthunt.com/posts/voxkey-for-android | new product; link = Play listing; 8 Play screenshots; tags Android, Productivity, Artificial Intelligence (PH has no Accessibility tag); Free Options; kit maker comment |
| Gaugemint | Sat 16 Jan 2027 | https://www.producthunt.com/posts/gaugemint | new product; link = gaugemint.com; gallery = og.png + 2 captures of gaugemint.com/demo (one shows the "Demo data, generated" notice); tags Analytics, Privacy, Developer Tools; Free Options; kit maker comment |
| GymLog | Sat 2 Jan 2027 | https://www.producthunt.com/posts/gymlog-5 (product page https://www.producthunt.com/products/gymlog-4) | new product (no earlier GymLog page on the owner's account: profile maker history and a PH search checked 2026-12-21); scheduled 2026-12-21 from the Pixel. Link = Play listing; gallery = a 1270×760 lead image saying "GymLog for Android" + the 4 current Play screenshots; tags Android, Health & Fitness; pricing Free; maker comment = the GymLog kit plus "It's on Android."; description: "An Android workout log for lifters. Log a set in a few taps with last time's numbers next to it. Starter routines, 140+ exercises plus your own, supersets, RPE, a notification rest timer and progress charts. No ads, no subscription, no account, works offline." No paid add-ons |
| SimplyApply | Sat 23 Jan 2027 (owner's pick, 2026-12-21) | https://www.producthunt.com/posts/simplyapply | **SCHEDULED 2026-12-24 ~20:27 PT (Pixel): Sat Jan 23, 12:01am PT (12:01am PST)**; My products shows "Scheduled, Launches January 23 at 12:01am PT". The scheduler offered dates up to Sun Jan 24. No copy changed. Earlier notes: **owner picked SimplyApply (new product) over a ScribeAI relaunch; schedule once 23 Jan opens (~24 Dec)**. Draft was ready (unscheduled): https://www.producthunt.com/posts/simplyapply (in My products > Not scheduled). Link simplyappl.ai, tagline "Find jobs, autofill applications, and track every one", kit description and maker comment, Play icon as logo, gallery = 1270×760 lead ("Free on simplyappl.ai and Android") + the 5 current Play screenshots, tags Productivity, Career, Android, pricing Free. To schedule: Edit > Schedule launch > Sat Jan 23 > Confirm. On 21 Dec the scheduler's last date was Thu 21 Jan |
| ReadAloud API | Sat 30 Jan 2027 (owner decision 2026-12-23) | | **Scheduled Sat 30 Jan 2027 12:01 AM PT (free), verified 2026-12-30** (Pixel, 10:25 PT: scheduler offered Dec 31 to Jan 30; picked Sat Jan 30 > Confirm scheduled date > "Successfully Scheduled!"; Pre-Launch Dashboard shows "Scheduled" and "Launches Saturday, Jan 30 at 12:01 AM PT". No copy, images or fields changed; Promoted ads "Book Jan 31" upsell not taken). Was: new product, draft saved: https://www.producthunt.com/posts/readaloud-api/edit (product page https://www.producthunt.com/products/readaloud-api; in My products > Not scheduled). Checked first: no "ReadAloud API" product on the account and /products/readaloud-api was "Page not found". Link https://readaloudai.org/developers (200); MCP server https://readaloudai.org/mcp (auto-filled by PH, matches /developers/mcp). Tagline, description and maker comment = the kit below. Logo = the site's 512 px icon; gallery = 6 Mac headless-Chrome captures at 1270×760 (hero, Voice API, OpenAI-compatible, Integrations, pricing, price comparison), signed out, no keys. Tags **API, Developer Tools, Artificial Intelligence** (PH allows 3; there is no Text-to-Speech tag: a search for "speech" found none). Pricing **Free Options**. Role: maker. No paid add-ons. **Scheduler on 23 Dec offered up to Sat 23 Jan**, so 30 Jan can be picked from about 30 Dec. To schedule: Edit > Schedule launch > Sat Jan 30 > Confirm |

**23 Jan slot, not scheduled, two reasons:** (1) PH only schedules up to 30 days ahead; on 19 Dec the latest date offered was 19 Jan, so 23 Jan can be picked from about 24 Dec. (2) **ScribeAI is already on PH**: the owner's account launched it on 9 Jun 2026 (https://www.producthunt.com/products/scribeai-2, 3 points). hunted.space missed it. So ScribeAI fails the same "not already on PH" rule that ruled out VibeBuild. Next by that rule is SimplyApply (not on PH). Owner to pick: SimplyApply as a new launch, or ScribeAI as a relaunch on its existing page (allowed, it's more than 6 months since 9 Jun). Assets for SimplyApply are ready to upload (5 Play screenshots + icon).

**Existing pages corrected (owner OK'd, 2026-12-19):**
- TidyMail product description, before: "AI email client for iOS + Android. Connects Gmail, Outlook, Yahoo, iCloud, Exchange, AOL — auto-sorts mail into Updates, Promos, Social, Todos. AI bulk-triage ('mark these 14 as done'), AI compose, AI attachment summaries. Mobile-first indie alternative to Superhuman." After: "AI email client for Android and the web. Connects Gmail and Outlook and sorts threads into what you owe a reply, what you're waiting on, and FYI, with a line saying why. AI thread summaries, suggested replies, and sender-grouped cleanup with one-click unsubscribe. Mobile-first indie alternative to Superhuman." The launch's own description got the same text minus "with a line saying why" and the Superhuman line (260-character limit). Checked against the Play listing and tidymail.dev (Gmail and Outlook only; no iOS); bulk-triage and attachment summaries aren't in the current app code. Tagline unchanged.
- Meeting Mind tagline (product and launch), before: "Auto-record meetings, transcribe 120+ languages". After: "Auto-record meetings, transcribe in 30 languages" (Play listing: "TRANSCRIPTS IN 30 LANGUAGES").
- Meeting Mind description (product and launch): "120+ languages" changed to "30 languages"; "End-to-end encrypted. iOS + Android." changed to "Android and web (meetingmind.org)." There's no end-to-end encryption (audio is transcribed on the server) and no iOS app. The calendar auto-join and phone-call sentences were left as they were (not checked against the current app).
- **Maker comments edited (owner OK'd, 2026-12-21, Pixel):** Meeting Mind's second maker comment (9 Jun 2026), before: "MeetingMind is a mobile-first meeting transcription + summarization app, iOS + Android. Two things it does ..."; after: "MeetingMind is a mobile-first meeting transcription + summarization app for Android and the web (meetingmind.org). Two things it does ..." (rest unchanged; it has no language-count claim). Meeting Mind's pinned comment has no iOS mention, so it was left as is, but **it still contains a draft placeholder line, "[INSERT calendar auto-record paragraph here if you want]"**: owner to delete or fill it (I kept everything except the iOS fix, as asked). **Fixed 2026-12-21 (owner instruction):** deleted the placeholder line (and the blank line after it) from the pinned comment, nothing else changed. In the Meeting Mind launch's links I removed the App Store link (apps.apple.com/us/app/meeting-mind/id6757317991) and the Play link to the old package com.kreativekoala.summaryai, and added https://play.google.com/store/apps/details?id=com.kreativekoala.meetingmind. The product page now shows only meetingmind.org and Play Store. TidyMail: both maker comments (pinned and the follow-up) contain no iOS, Yahoo, iCloud, Exchange or AOL claim, so nothing was edited (Yahoo appears only in a visitor's question and the owner's reply that Yahoo isn't supported yet).
- Earlier note (19 Dec): not changed then: the pinned June maker comments. Meeting Mind's still says "iOS + Android". Comments are part of the launch record; the owner can edit them if they want.
- **ReadAloud AI (owner instruction "fix the PH copy", 2026-12-23, S22):** removed the vendor names and the iOS claims, nothing else.
  - Product description (product page), before: "Turn any article, PDF, webpage, scanned page, or email into audio you can actually listen to. Ultra-realistic AI voices by ElevenLabs & OpenAI — pick from a roster or clone your own. Playback 0.7x to 2.0x. Built for commutes, workouts, and screen-tired eyes. iOS + Android." After: "Turn any article, PDF, webpage, scanned page, or email into audio you can actually listen to. Ultra-realistic AI voices — pick from a roster or clone your own. Playback 0.7x to 2.0x. Built for commutes, workouts, and screen-tired eyes. Android + web."
  - Launch description: same before text (stored with a literal "&amp;"), same after text.
  - Tagline "Turn any article, PDF, or webpage into audio — instantly": unchanged (no vendor or iOS claim).
  - Product URL, before: https://apps.apple.com/app/id6757346255 (App Store). After: https://play.google.com/store/apps/details?id=com.listenai.
  - Launch links, before: primary https://apps.apple.com/app/id6757346255, additional https://play.google.com/store/apps/details?id=com.listenai. After: primary https://play.google.com/store/apps/details?id=com.listenai, additional https://readaloudai.org/reader (the web reader page; readaloudai.org's home is now the API). No App Store link is left.
  - Gallery (product and launch): removed image 6 of 11, a phone screenshot captioned "Ultra-Realistic AI Voices by ElevenLabs & OpenAI" (ph-files 1582f04b-b1e6-46bc-8b01-41bdf293b23f.png; original 1242×2688 kept locally before removal). 10 images remain. The remaining images look like iPhone screenshots but name no vendor or platform; **not changed, owner to judge**: image 11 shows a real Gmail inbox (sender names and subject lines), and two images carry unverifiable claims ("#1 User's Choice", "50% increase in productivity").
  - Maker comment (the only comment, pinned, by the owner), before: "Available on iOS and Android right now. I'd love to hear what you actually try to listen to — that feedback shapes what I build next. Ask me anything." After: "Available on Android and the web right now. I'd love to hear what you actually try to listen to — that feedback shapes what I build next. Ask me anything." Rest unchanged (its "better than the old Apple TTS" line compares against Apple's built-in voices, not an iOS claim or our vendor, so it stays).
- **ReadAloud AI gallery, 2026-12-24 (~20:30 PT, Pixel, owner-approved):** removed the three images flagged on 23 Dec from **both** the product gallery (Product page settings > Gallery, then Save changes: "Updated!") and the launch gallery (posts/readaloud-ai/edit > Edit media > Save media > Save changes: "Changes saved"): (a) "Access Your Emails" (a real Gmail inbox with sender names and subject lines; it was image 11, image 10 after the 23 Dec removal), (b) "Turn Text Into AI Audio" with the "#1 User's Choice" badge, (c) "AI Summaries" with "50% increase in productivity". 7 remain, order unchanged, confirmed on the public page (7 carousel dots): 1 "Import from anywhere" video, 2 "Go Pro Listen Without Limits", 3 "All Your Audio, Organized", 4 "Listen in Multiple Languages", 5 "Read Anything Loud", 6 "Scan Any Page", 7 "Convert Text to Speech". No copy changed.
- Note: meetingmind.org says "36+ languages" and the Play listing says 30. PH now follows the Play listing; the website needs fixing in one direction or the other.

**Already on Product Hunt (from hunted.space, 2026-12-19):**

| Product | PH tagline used | Result | Note |
|---|---|---|---|
| ScribeAI | "Turn any video, lecture, or PDF into flashcards and quizzes" | launched 9 Jun 2026 | already on PH (products/scribeai-2; missed by hunted.space) |
| VibeBuild | "Describe an app in plain language — get a deployed web app" | #54 of the day, 4 upvotes, 1 comment, not featured | already launched once |
| TidyMail | "AI email client built for your phone, not your desk" | #41 of the day, 13 upvotes, 6 comments, not featured | already launched once. **That PH page describes an iOS + Android app that connects Yahoo, iCloud, Exchange and AOL. That no longer matches the product: update the product page** |
| Meeting Mind | "Auto-record meetings, transcribe 120+ languages" | #102 of the day, 4 upvotes, 2 comments, not featured | already launched once. The listing now says 30 transcript languages, not 120+: update the PH page |
| ReadAloud AI, Audexa | | launched earlier | not in scope |
| VoxKey | "Free, offline dictation for your Mac" | | **a different product by someone else** (hunted by Rodrigo Uroz). The name clashes: our PH launch needs a distinct product name/URL, e.g. "VoxKey for Android" |

Not on PH yet: SimplyApply, GymLog, Pixora (Gaugemint and VoxKey for Android are now scheduled). ScribeAI **is** on PH (see above).

PH lets an already launched product launch again only with a significant update, and not within six months of the last launch, and that launch goes on the existing product page. For VibeBuild, TidyMail and Meeting Mind the kits below are written as relaunches, with notes on what is new. Check the last launch date on each product page before picking a date.

**Earlier note (11:05, superseded by the sign-in above):** scheduling was first held back because no PH sign-in was visible; the reasoning on the three dates still applies:
- VoxKey: launchable as a new product, but it needs a distinct name ("VoxKey for Android") because "VoxKey" on PH is another maker's Mac app.
- Gaugemint: launchable, new on PH.
- VibeBuild: **already launched on PH**, so it fails the "not already on PH" condition. The 23 Jan slot was then given to ScribeAI, but ScribeAI turned out to be on PH already (9 Jun 2026); see "23 Jan slot" above.

Suggested order (owner picks dates): Gaugemint first (new on PH, and a web dev/analytics tool fits PH's audience), then ScribeAI, SimplyApply, then the relaunches. Launch at 12:01 am Pacific, one product per week at most.

### Kit: Gaugemint (new launch)

- **Name:** Gaugemint
- **Tagline (55):** Simple web analytics without cookies or a cookie banner
- **Link:** https://gaugemint.com
- **Topics:** Analytics, Privacy, Developer Tools
- **Pricing:** Free options (Free plan: 3,000 events a month, 1 site, no card)
- **Description (≤260, owner-approved 2027-01-02):** Traffic stats for small sites from a 2.7 KB script that sets no cookies and keeps no IP addresses. Visitors, pages, sources, countries and devices on one page, plus goals, funnels, weekly or monthly email reports, share links and an embeddable dashboard.
- **First maker comment:**
  > Hi Product Hunt, I'm Sushanth, a solo developer. I built Gaugemint because I wanted to know whether anyone was reading my small sites without adding a cookie banner or a heavy analytics setup.
  >
  > It's one line in your `<head>`: a 2.7 KB script, served from gaugemint.com, that sets no cookies and keeps no IP addresses. The dashboard is a single page with visitors, pageviews, bounce rate, visit duration, top pages, sources, countries and devices. You can count sign-ups and clicks as goals, check funnels, get a weekly email, share a read-only link, and embed the dashboard in your own admin page. There are read-only API keys and a setup for agencies with several client sites.
  >
  > The Free plan covers 3,000 events a month for one site, no card needed. I'd really like to hear what's missing for your site.
- **Gallery:** (1) og.png; (2) and (3) captures of https://gaugemint.com/demo, one showing the 'Demo data, generated' notice. Thumbnail: the logo (`gap-products/plausible/public/site/favicon.svg`, export to 240×240 PNG).

### Kit: ScribeAI (new launch)

- **Name:** ScribeAI
- **Tagline (54):** Turn lectures, YouTube videos and PDFs into study notes
- **Link:** https://scribeai.online (also Google Play: com.kreativekoala.scribeai)
- **Topics:** Education, Productivity, Artificial Intelligence, Android
- **Pricing:** Free options (free with fair daily limits; Pro adds podcasts and a meeting bot)
- **Description:** Paste a YouTube link, record a lecture or add a PDF, DOCX, PPT or TXT file, and ScribeAI writes a summary and key points. Then chat with the note, turn it into flashcards, quizzes or a mind map, and export to PDF, Word or Google Drive. Web and Android, 75 app languages.
- **First maker comment:**
  > Hi Product Hunt, I'm Sushanth. ScribeAI started as a YouTube summarizer and grew into a study tool: you give it a video, a recorded lecture, a document or a photo of a printed page, and it writes notes you can actually study from.
  >
  > From any note you can ask questions, generate flashcards and quizzes, open a mind map, and export to PDF or Word or straight to Google Drive. Videos without captions work too, and you choose the language your notes are written in.
  >
  > Notes, transcription, summaries, chat, quizzes, flashcards, mind maps and exports are free with fair daily limits. Pro is optional and adds podcasts and a meeting bot. I'd love feedback from students on what would make the notes more useful.
- **Gallery:** the 11 current Play screenshots (Play Console > ScribeAI > Store listing), led by "Turn videos and audio into Notes", "Summary", "Quizzes on your notes", "Flashcards from a note". Local copies: `ScribeAI/android/fastlane/metadata/android/en-US/images/phoneScreenshots/` and `ScribeAI/web-app/public/screenshots/` (web shots fit PH's 1270×760 better).

### Kit: SimplyApply (new launch)

- **Name:** SimplyApply
- **Tagline (52):** Find jobs, autofill applications, and track every one
- **Link:** https://www.simplyappl.ai (also Google Play: com.kreativekoala.simplyapply)
- **Topics:** Hiring, Productivity, Chrome Extensions (if the autofill ships as an extension), Android
- **Pricing:** Free
- **Description:** Search roles taken from employers' own career pages, shortlist with a swipe, and let SimplyApply fill in Greenhouse, Lever and Ashby applications from your saved profile. A tracker takes each job from Shortlisted to Offer, with follow-up reminders.
- **First maker comment:**
  > Hi Product Hunt, I'm Sushanth. Applying for jobs means typing the same details into the same forms over and over, then losing track of where each application stands. SimplyApply handles both parts.
  >
  > On simplyappl.ai, autofill fills applications on Greenhouse, Lever, Ashby and more from a profile you save once. Job search pulls roles from employers' own career pages, with filters for remote, job type, recency and minimum salary, and saved searches with alerts. The tracker moves each job through Shortlisted, Applied, Interviewing, Offer and Rejected, with notes and follow-up reminders, and your shortlist syncs between the Android app and the web.
  >
  > It's free to use; some AI features have a free usage limit. I'd love to hear which application sites it should support next.
- **Gallery:** the 5 current Play screenshots ("See how well you fit", "Finish on your computer", "Browse any company", "Shortlist with one tap", …), plus a 1270×760 web capture of autofill working on a Greenhouse form (still to be captured).

### Kit: VibeBuild (relaunch on the existing PH page)

- **Tagline (52):** Describe an app in plain English, get a live link
- **What's new since the first launch:** Telegram bot (@Vibebuilder_bot), shared apps that visitors fill in without signing in (polls, guest lists, leaderboards), orders, bookings and contact forms with a Data panel, a security check before publishing, visitor stats, and your own yourapp.vibebuild.cc address
- **Topics:** No-Code, Developer Tools, Artificial Intelligence, Android
- **First maker comment:**
  > Hi again Product Hunt. VibeBuild turns one sentence into a working web app with a live link. Since we were last here it has changed a lot: you can now build from Telegram by messaging @Vibebuilder_bot, published apps can take orders, bookings and contact messages (they land in a Data panel), visitors can fill in polls, guest lists and leaderboards without signing in, and every app gets a security check before it goes live.
  >
  > It runs on the web, on Android and in Telegram, and it's free for now while we grow, with fair-use limits and no card. The thing I most want to know: what did you try to build that it got wrong?
- **Gallery:** Play screenshots 1–3 ("Describe the app you want", "Watch AI build it", "Try a live preview"). **Don't use the old fastlane shot 4**: its "My Apps" grid shows made-up view counts (1.2k views etc.) that would read as real traction.

### Kit: TidyMail (relaunch on the existing PH page)

- **Tagline (50):** Email sorted into what you owe, who owes you, and FYI
- **Fix first:** the existing PH product page says iOS + Android and lists Yahoo, iCloud, Exchange and AOL. Today TidyMail is Gmail and Outlook on the web and Android. Update the page before relaunching (no iOS mention)
- **What's new:** You owe / Waiting on / FYI sorting, with a reason line on every thread; a web app at tidymail.dev; sender-grouped cleanup with one-click unsubscribe
- **Topics:** Email, Productivity, Artificial Intelligence, Android
- **First maker comment:**
  > Hi again Product Hunt. I rebuilt TidyMail around two questions: who is still waiting on me, and who never wrote back? It sorts Gmail or Outlook threads into You owe, Waiting on and FYI, and shows a one-line reason under each subject that you can check and change. Waiting on isn't an AI guess: it's just the threads where you wrote last.
  >
  > It also summarizes long threads, suggests replies you edit before sending, and groups newsletters by sender so one tap clears or unsubscribes them. It's on the web at tidymail.dev and on Android, with a free plan. What would make you trust an email sorter?
- **Gallery:** the 4 current Play screenshots ("See who needs a reply", "Ask AI about your mail", "Get replies drafted", "Tidy up your inbox") plus a 1270×760 capture of the tidymail.dev three-column view (still to be captured).

### Kit: Meeting Mind (relaunch on the existing PH page)

- **Tagline (49):** Free AI meeting notes, summaries and action items
- **Fix first:** the existing PH tagline says "120+ languages"; the listing now says 30 transcript languages
- **What's new:** a bot for Zoom, Google Meet and Teams, the meetingmind.org web app with audio upload, action items that turn into to-dos, questions across meetings, recordings up to 8 hours
- **Topics:** Meetings, Productivity, Artificial Intelligence, Android
- **First maker comment:**
  > Hi again Product Hunt. Meeting Mind records a meeting, lecture or interview and gives you a transcript with speaker labels, a summary and action items that turn into to-dos. Since the first launch you can send a bot to Zoom, Google Meet or Teams (it joins as a visible participant called Meeting Mind), upload audio on the web at meetingmind.org, record for up to 8 hours, and ask questions across your meetings.
  >
  > It's free, with no card and no subscription; bot time has a monthly limit. I'd love to hear what you'd want from the summary that it doesn't give you yet.
- **Gallery:** the 7 current Play screenshots ("Record your meetings", "Read the summary", "See who said what", "Tick off action items", …).

### Kit: VoxKey (new launch, name clash)

- **Name on PH:** "VoxKey for Android". Plain "VoxKey" is already a different Mac dictation product on PH
- **Tagline (49):** Speak instead of typing in almost any Android app
- **Link:** https://play.google.com/store/apps/details?id=com.voxkey.ime
- **Topics:** Android, Productivity, Accessibility, Artificial Intelligence
- **First maker comment:**
  > Hi Product Hunt, I'm Sushanth. I wanted to talk instead of type on Android without giving up my keyboard. With VoxKey, when you tap a text box, a small bubble appears next to whatever keyboard you already use: tap it and talk, or press and hold it while you speak, and your words go in at the cursor.
  >
  > You can set how formal the result reads for each kind of app (chats, work, email, notes and more), keep a personal dictionary so names are spelled your way, and save snippets that turn a short phrase into longer text. You can dictate in 27 languages, and offline in English. Free mode uses your phone's own speech recognizer; VoxKey Cloud is an optional paid plan, and you can try it with 10 free cloud minutes. I'd love to hear which apps you use it in most.
- **Wording checked** against VoxKey 0.9.20 (commit 7064254) and approved by the owner 2027-01-02.
- **Gallery:** the 8 current Play screenshots. PH has no "Android only" badge, so say "Android" in the first gallery image.

### Kit: GymLog (new launch; low priority for PH)

- **Tagline (50):** Free workout log: no ads, no account, works offline
- **Link:** https://play.google.com/store/apps/details?id=com.kreativekoala.gymlog
- **Topics:** Fitness, Health, Android
- **First maker comment:**
  > Hi Product Hunt, I'm Sushanth. GymLog is the workout log I wanted: open it, log a set in a few taps with last time's numbers right next to it, and get out. There are no ads, no subscription and no account, and it works offline. Ready-made routines (push/pull/legs, upper/lower, full body), 140+ exercises plus your own, supersets, RPE, a rest timer in the notification, and history by month. I'd love to hear what you'd need to switch from your current log.
- **Gallery:** the 4 current Play screenshots.

### Kit: ReadAloud API (new product, Sat 30 Jan 2027)

Copy taken from readaloudai.org (home, /developers, /developers/migrate-from-elevenlabs), read 2026-12-23. No model, engine or vendor names; ElevenLabs appears only as a competitor, with the site's own dated list prices. No iOS.

- **Name:** ReadAloud API
- **Tagline (59):** Streaming text-to-speech API from $4 per million characters
- **Link:** https://readaloudai.org/developers (200, checked 2026-12-23)
- **Topics:** Developer Tools, APIs, Artificial Intelligence, Text-to-Speech (if PH offers it). Set on PH: API, Developer Tools, Artificial Intelligence (3 is PH's limit; no Text-to-Speech tag exists)
- **Pricing:** PH "Free Options" (requires payment, with a free version or trial): one-time free credits (worth $0.10, about 10,000 characters, no card), then pay as you go: ReadAloud Live $0.004 / 1,000 characters, ReadAloud Studio $0.01 / 1,000 characters, batch speech to text $0.11 / hour
- **Description (257):** Text to speech for voice agents and apps: about 250 ms to first audio, OpenAI- and ElevenLabs-compatible routes, Pipecat and LiveKit plugins, an MCP server and batch speech to text. Free credits to start, then pay as you go from $0.004 per 1,000 characters.
- **First maker comment:**
  > Hi Product Hunt, I'm Sushanth, a solo developer. ReadAloud API is a streaming text-to-speech API for voice agents and apps.
  >
  > ReadAloud Live starts audio in about 250 ms on a warm streaming connection and costs $0.004 per 1,000 characters ($4 per million). Send stop and the audio ends at once when a caller talks over the agent, and it can return 8 kHz phone audio. ReadAloud Studio is $0.01 per 1,000 characters for a more natural read. Every voice has a name, a language and a dialect: Live has 24 voices across 25 languages, from English and Hindi to Japanese and Arabic.
  >
  > You can call it through an OpenAI-compatible endpoint (change the base URL and key), the ElevenLabs text-to-speech routes (change three values), a WebSocket, or plugins for Pipecat, LiveKit Agents, the Vercel AI SDK, n8n and Zapier. There's also an MCP server for Claude, Cursor and VS Code, and batch speech to text on the same key at $0.11 per hour of audio.
  >
  > For comparison, ElevenLabs' pay-as-you-go list price for Flash / Turbo was $0.04 per 1,000 characters when we read it on 14 Nov 2026. ElevenLabs has far more voices, languages and features, so try ours on your own text first.
  >
  > Every account gets free credits (about 10,000 characters, no card), then you pay as you go. I'd love to hear what your voice agent would need before you'd switch.
- **Gallery (1270×760, headless Chrome captures on the Mac, signed out, no keys or personal data):** (1) readaloudai.org hero "Text to speech that keeps up with a phone call"; (2) /developers "Voice API"; (3) /developers OpenAI-compatible API code; (4) /developers Integrations (Pipecat); (5) home pricing (Free / Live / Studio); (6) /developers/migrate-from-elevenlabs price comparison read 2026-11-14. Thumbnail: https://readaloudai.org/android-chrome-512x512.png. Local copies: /private/tmp/claude-501/s/266319247545/scratchpad/ph/shots/

### Pixora

Not ready for PH: the store listing itself says cleanup and archiving are "paid plans, which are not available yet". Launch when those ship.

## Reusable copy for directories (SaaSHub etc.)

| App | Short (one sentence) | Competitors to list |
|---|---|---|
| Gaugemint | Privacy-friendly web analytics for small sites: a 2.7 KB script, no cookies, no IP addresses kept. | Plausible, Fathom, Google Analytics, Simple Analytics, Umami |
| VibeBuild | AI app builder: describe a web app in plain English, preview it, and publish it to your own link. No code. | Lovable, Bolt.new, Replit, v0 |
| TidyMail | AI email app for Gmail and Outlook that sorts threads into You owe, Waiting on and FYI, each with a reason line. | Superhuman, SaneBox, Shortwave, Spark |
| Meeting Mind | Record or send a bot to Zoom, Meet or Teams and get a transcript, summary and action items, then ask questions. | Otter.ai, Fireflies.ai, tl;dv, Fathom |
| ScribeAI | AI note taker for studying: summarize YouTube videos, lectures and documents into notes, flashcards and quizzes. | Otter.ai, NoteGPT, Notta, Quizlet |
| SimplyApply | Job search, one-click application autofill for Greenhouse, Lever and Ashby, and an application tracker. | Simplify, Teal, Huntr, LazyApply |
| VoxKey | Voice dictation for Android: a small bubble above your keyboard turns speech into text in almost any app. | Wispr Flow, Gboard voice typing, Willow Voice |
| GymLog | Free workout log for lifters with routines, a rest timer and progress history. No ads, no account, offline. | Strong, Hevy, JEFIT |

## Follow-ups 4 (Pixel, 2026-12-21, 17:42-18:13 PT)

Yielded the Pixel to claude-gymlog-page 17:47-17:49 (PeerPush), then took it back. Results are in the rows above: SideProjectors Gaugemint screenshot added; AlternativeTo all 8 still pending; G2 Gaugemint / VibeBuild / Meeting Mind live; SoftwareSuggest VibeBuild and Meeting Mind added (awaiting review); SideProjectors TidyMail, ScribeAI, SimplyApply submitted. No upvotes, reviews, paid options or marketing consents.

**AlternativeTo support email: drafted, NOT sent** (send from the owner's Gmail only if Meeting Mind is approved with the slug still wrong):

> To: hello@alternativeto.net
> Subject: Slug fix for Meeting Mind by Kreative Koala
>
> Hi AlternativeTo team,
>
> I submitted Meeting Mind by Kreative Koala on 19 Dec 2026. A typing error at submission left a garbled URL: https://alternativeto.net/software/meeting-mindotterfirefliestl-dvfathom/ . The app name has already been corrected to "Meeting Mind by Kreative Koala" (plain "Meeting Mind" is another app). Could you change the slug to meeting-mind-by-kreative-koala?
>
> Thanks,
> Sushanth Tiruvaipati, Kreative Koala

## ReadAloud API (developer directories, 2026-12-23)

Product: **ReadAloud API**, the developer text-to-speech and speech-to-text API (https://readaloudai.org/developers). Owner request: "for readaloud api .. we need to do outreach as well". Copy follows the standing rule for public ReadAloud surfaces: only voice names, languages, dialects and the tiers "ReadAloud Live" / "ReadAloud Studio"; no model, engine or vendor names (ElevenLabs is named only as a competitor). Android only, no iOS claims. Free tiers only; no upvotes, reviews, comments, paid options or marketing consents.

Copy used (from the site, 2026-12-23): tagline "Streaming text-to-speech API from $4 per million characters"; about 250 ms to first audio on a warm connection; OpenAI-compatible `POST /v1/audio/speech`; ElevenLabs SDK code switches by three values; Live $0.004 / 1,000 chars (8 kHz telephony, stops when a caller interrupts), Studio $0.01 / 1,000 chars; 25+ languages; speech to text $0.11 / hour; plugins Pipecat, LiveKit Agents, Vercel AI SDK, n8n, Zapier, Vapi; remote MCP server; one-time free credits (about 10,000 characters, no card), then pay as you go. Pricing anchor is https://readaloudai.org/#pricing (there is no /pricing page). Assets: the site's 512 px icon, home / developers / migrate screenshots.

### Integration channels (state on 2026-12-23; maintainers not nudged)

| Channel | State |
|---|---|
| Pipecat docs | pipecat-ai/docs#1455 **merged** 2026-10-12 |
| LiveKit Agents | issue livekit/agents#7705 open; maintainer invited an in-tree plugin (2026-10-21) and offered to move the PyPI package after merge. In-tree PR livekit/agents#8371 **open, review required**, last activity 2026-11-04 |
| Vercel AI SDK | vercel/ai#22485 **open, review required**, no comments since 2026-10-09 |
| n8n | n8n-nodes-readaloud 0.1.3 is **published and verified** in n8n's community-node registry (published 2026-11-30, 218 downloads). The site still says 0.1.2 "is in n8n's verification review": out of date |
| Zapier | public app page live: https://zapier.com/apps/readaloud/integrations |
| npm | readaloud 0.1.0, ai-sdk-provider-readaloud 0.1.2, n8n-nodes-readaloud 0.1.3 |
| PyPI | readaloud 0.1.0, pipecat-readaloud 0.1.1, livekit-plugins-readaloud 0.1.1. **The PyPI summaries for pipecat-readaloud and livekit-plugins-readaloud say "(Piper voices, ...)", which names an engine.** Fixing it needs a new release with a new summary (PyPI can't edit an existing one) |

### Results

| Site | Status | Details | URL |
|---|---|---|---|
| public-apis (GitHub) | **2 PRs open** | Development section row (`apiKey`, HTTPS yes, CORS no; checked: POST with an Origin header returns no Access-Control-Allow-Origin, OPTIONS returns 405) and an MCP Servers row (`OAuth`, `HTTP`). Both PR bodies disclose that the submitter is the maker and that the free tier is one-time credits. Risk: maintainers may close them because the free tier is a trial credit | https://github.com/public-apis/public-apis/pull/10862 , https://github.com/public-apis/public-apis/pull/10863 |
| DevHunt | **in the free queue** (S22, GitHub tsushanth) | Logo, 3 screenshots, description, maker comment, AI replies off. Pricing type set to "Subscription" because DevHunt has no pay-as-you-go option. No category (search returned nothing). Free queue: 11,922 ahead, "goes live December 16, 2031", link is nofollow. $49 / $19 queue-skip declined. DevHunt gives +1,000 places per X or LinkedIn post: owner's call | https://devhunt.org/tool/readaloud-api |
| AlternativeTo | **submitted, pending moderation** (S22, user tsushanth) | id e6618b98-b818-4503-88bf-421f23eccce9. URL /developers, tagline, description, Commercial, "Usage-based (credits)", proprietary, platforms Online + SaaS, tags text-to-speech, speech-to-text, voice-api, developer-tools, creator Kreative Koala, icon + 2 screenshots. Normal queue, no queue-skip. In the "alternatives" step after submitting I picked ElevenLabs, Deepgram, OpenAI Platform and Amazon Polly (Cartesia and PlayHT aren't on AlternativeTo), but S22 Chrome updated itself in the middle and DevTools lost the tab, so **I couldn't confirm the alternatives were saved**. The listing URL returns 404 until it's approved | https://alternativeto.net/software/readaloud-api/about/ (after approval) |
| SaaSworthy | **added** (Mac, vendor account hello@gaugemint.com, OTP) | New product in the same Kreative Koala vendor account (now Gaugemint, VibeBuild, Meeting Mind, ReadAloud API). Main category Text to Speech Software; also AI Voice Generator, Transcription, Voice Recognition; 11 features; API yes; free trial yes; no card; pricing option Freemium (no usage-based choice); plans Free $0 (10,000 characters), ReadAloud Live $0.004 / 1,000 characters, ReadAloud Studio $0.01, Speech to text $0.11 / hour; logo + 2 screenshots + pricing screenshot. All 4 steps saved. No paid offers taken | SaaSworthy vendor dashboard |
| SoftwareSuggest | **added, "Unapproved" (review takes up to 3 business days)** (Mac, hello@gaugemint.com, emailed code) | Primary Text to Speech; secondary Speech to Text, Transcription, Speech Recognition; 10 features; payment option "Transaction" (closest to usage-based); competitors ElevenLabs, Deepgram, Play.ht, Murf AI; logo 200 px (512 px is rejected silently); 1 screenshot; plans Live / Studio / STT. Mobile section skipped. No paid service | SoftwareSuggest vendor dashboard |
| Crozdesk (Revleads) | **resubmitted for review 2026-12-23 21:28 UTC** after a rejection (Mac, hello@gaugemint.com, session still signed in) | New listing from vendor.revleads.com/app/new: primary category Artificial Intelligence (there's no TTS category), secondary Dictation and Telephony; pricing URL #pricing; signup URL /developers; short description 156 characters; keywords text to speech, speech to text, voice api, tts api, voice agents; audiences Freelance, Startups, SMEs, Agencies; Web App; English; logo + 2 screenshots; features API, External Integrations, AI Integration, Automatic Transcription; 10 bullet points; trial / premium, no card. Vendor-policy box ticked (same as Gaugemint). No PPC. The site said "The ReadAloud API listing has been submitted for review!" **Rejected 2026-12-23 21:11 UTC**: "Please make sure to upload a logo and screenshots that fit the requirements." The portal's rules: logo square JPG/PNG, at least 560×560; up to 6 screenshots of the software interface, JPG/PNG, at least 1480×987. The first logo was 600×600 with a transparent margin; the 2 screenshots were 1480×987 marketing views (the home hero and the developers page showing the sign-in form). **Replaced**: logo 800×800 PNG on opaque white (the site's own 512 manifest icon, trimmed, Lanczos-scaled to 660 and padded); 4 screenshots at 2960×1974 (1480×987 viewport at 2x), all real readaloudai.org captures: playground after Play (time to first audio shown), ReadAloud Live / ReadAloud Studio comparison table, pricing, developer API reference. No engine/model/vendor names, keys or personal data in any of them. Old screenshots removed; cropper left at full frame. Re-ticked the vendor-policy box, "Submit for Review": "The ReadAloud API listing has been submitted for review!"; status page "Your listing was successfully submitted". PPC page skipped, no premium, no marketing consent. Asset files: scratchpad cz_ra/ (not committed) | https://vendor.revleads.com/app/readaloud-api/status |
| G2 (then Capterra / GetApp / Software Advice) | **LIVE on G2, Capterra, GetApp and Software Advice** (sweep 2026-12-26; see that section). Was: "Profile Approved!" (Pixel, 2026-12-23 15:40 PT) | The Mac attempt hit a slider captcha (not solved). On the Pixel there was no captcha: g2.com seller login > Create an account > "Send me a sign up link" to **hello@readaloudai.org** (name Sushanth Tiruvaipati); the link arrived in t.sushanth@gmail.com through the catch-all and was opened in the same Pixel tab. Add Product: Software; all four marketplaces kept ticked (G2, Capterra, GetApp, Software Advice: free cross-publishing, "subject to verification", G2 emails the results); URL /developers; G2 listed Meeting Mind / VibeBuild / Gaugemint as close matches (ours, not duplicates) > Continue Adding New Product; name ReadAloud API; vendor Kreative Koala / kreativekoala.llc (G2 prefill); kit description; logo 512 px; 1 screenshot (playground); "I work at the company" Yes; **admin No**; reviewer-invite fields **blank**; privacy + terms boxes ticked (required, no marketing). G2: "approved for listing ... visible within the next few minutes"; at 15:46 PT g2.com/products/readaloud-api/reviews was still 404 (the earlier three took hours). No myG2 work done: with admin No there is no myG2 access yet, and the Capterra / GetApp / Software Advice copies come from the opted-in cross-publishing | https://www.g2.com/products/readaloud-api/reviews (expected) |
| apilist.fun | **blocked** | The submit form returns `{"msg":"error"}` on every attempt; the site hasn't been updated since 2019 | none |
| APIs.guru | skipped | Needs a public OpenAPI spec; api.readaloudai.org has none at the usual paths | none |
| RapidAPI Hub (Nokia, dba Rapid) | **blocked on the owner: no RapidAPI account yet** (owner approved listing 2026-12-23, "go rapidapi") | No RapidAPI mail in any of the three Gmail inboxes, so there is no account. Registration accepts Rapid's provider terms (provider warranties, payouts, taxes) and this session had no browser, so the owner signs up. Gateway change for it: realtime-tts PR #282 (not deployed): one ownerless, billing-enabled gateway key labelled "RapidAPI proxy" is accepted only with RapidAPI's X-RapidAPI-Proxy-Secret, only on catalog / languages / the two speech routes, with a per-key rpm and monthly character cap, and every speech response tells RapidAPI the characters used by tier (X-RapidAPI-Billing). The key is not minted yet: it is minted after #282 is deployed, so the limits apply from the first request. Listing copy, OpenAPI import file and plans: realtime-tts docs/rapidapi/ (LISTING.md, openapi.yaml). Plans (site rates + 35% to cover the 25% fee): BASIC $0, 10,000 Live + 4,000 Studio characters a month, hard limit, 10 requests a minute; PRO pay per use $0.0054 / 1,000 Live and $0.0135 / 1,000 Studio characters; ULTRA $19 a month, 1.5M Live + 800k Studio characters, then the PRO rates; MEGA $79 a month, 6M Live + 3.3M Studio characters, then the PRO rates. Owner steps: (1) sign up at rapidapi.com/auth/sign-up; (2) Studio > Add API Project "ReadAloud API", import openapi.yaml; (3) copy the X-RapidAPI-Proxy-Secret from Hub Listing > Gateway > Firewall settings into the session. Then the agent merges and deploys #282, sets the Fly secret, mints the key, fills in the listing and plans, tests a call that returns audio in the test console, and makes it public | none yet |
| Postman public workspace | skipped (optional) | Needs a Postman account and a collection | none |
| free-for.dev | skipped | One-time credits are a trial, not an ongoing free tier, which the list requires | none |
| Product Hunt | **Scheduled Sat 30 Jan 2027 12:01 AM PT (free), verified 2026-12-30** (owner chose a new product "ReadAloud API" for Sat 30 Jan 2027, 2026-12-23) | Owner decisions 2026-12-23: new product, not a relaunch; fix the ReadAloud AI copy. Both done, see the Product Hunt section (scheduled table and "Existing pages corrected"). The scheduler offered dates up to Sat 23 Jan on 23 Dec, so 30 Jan is pickable from about 30 Dec | https://www.producthunt.com/posts/readaloud-api/edit |

### Phone batch (Pixel, 2026-12-23 15:09-15:46 PT, readaloud-dirs-1223)

Pixel 9 Pro (41111FDAP0005H), Chrome over DevTools on a separate adb forward (port 9482, removed afterwards), new tabs only; Ariba, AppAgg and the SaaSHub Meeting Mind tabs were not touched. No call was active (audio mode owner, call state and top activity checked before each step). Copy: the kit above (tagline "Streaming text-to-speech API from $4 per million characters", the 3-paragraph description). Assets: ~/Documents/listing-screens/readaloud-api/ (logo 800 px, plus a 512 px copy where sites cap the size; screenshots playground, ReadAloud Live / Studio table, pricing). No engine, model or vendor names; no iOS; no upvotes, comments, reviews, paid options or marketing consents; no captcha met.

| Site | Status | Details | URL |
|---|---|---|---|
| Indie Hackers (sushanth9) | **live** | IH's autofill named it "ReadAloud AI" with a generated line; changed to name **ReadAloud API** and the kit one-liner. Website /developers; Software; "Voice, text-to-speech, & dubbing; Transcription & dictation" (IH's pick); Businesses (developers); platforms **Web + API** (IH had also ticked Mobile/Android, which is the reader app: removed); business model **Usage-based** only (the free credits are one-time, so not "Free"); started Aug 2026 (realtime-tts first commit 2026-08-22); logo; images = IH's site capture + playground, Live/Studio table, pricing. No revenue, users or Stripe ("Publish without it"). The page returns 403 to curl (Cloudflare) but loads in Chrome | https://www.indiehackers.com/product/readaloud-api |
| PitchWall | **submitted, Under Review** (free, "more than 30 days") | Free Launch plan; slug `readaloud-api` (AI proposed a long one); name, kit Short line as summary, kit description. The AI draft was replaced because it said "about 200 ms" and listed things the API doesn't support. AI tags kept (Developer Tools, text-to-speech, Voice Agents); the AI's GitHub "download link" (pipecat-readaloud) removed and confirmed gone on the edit page; logo 512 px (800 px is rejected: max 512), 3 screenshots. $49 / $99 ignored | https://pitchwall.co/product/readaloud-api |
| SideProjectors | **submitted, pending review** (project 126902; 2-3 business days) | Showcase, from scratch; type Website / Web Application; pitch = tagline; /developers; kit description; markets Artificial Intelligence, Speech Recognition, Developer Tools; logo; 3 screenshots; built with Python, JavaScript (realtime-tts repo); metrics blank; "open to discussing a sale" **unticked** (ticked by default); ComingUp **not ticked**; ownership box ticked. Note for later agents: the logo/screenshot modal needs Submit twice (upload, then attach), and an Accounting market got picked by a stray tap and was removed | https://www.sideprojectors.com/submit/done/126902 |
| PeerPush | **free queue #24380** (~4 months 2 days) | AI draft fixed: name ReadAloud API (was "ReadAloud AI"), tagline, kit description (AI said "about 200 ms"); **Play link removed** (the AI had put the ReadAloud reader app's Play listing on it); platforms Web + API (Mobile removed); categories AI, Developer Tools, Video & Audio Tools; use cases AI Voice Generation, Text to Speech; audience AI Engineers, Developers; pricing Paid (no price entered); API docs https://readaloudai.org/developers#reference; alternatives ElevenLabs (PeerPush listing), Deepgram and Cartesia (external); 3 screenshots; logo imported from the site; first comment blank. "Join the free queue" > "Wait ~122 days in queue"; $45 / $27 offers declined. Carries PeerPush's automatic maker upvote and follow (owner accepted this 2026-12-21) | https://peerpush.com/p/readaloud-api |
| SaaSHub | **pre-filled, owner presses Free** | Pixel Chrome tab left on https://www.saashub.com/services/new?url=https%3A%2F%2Freadaloudai.org%2Fdevelopers : name ReadAloud API (prefill said "Voice API"), tagline = kit one-liner (the prefill said "About 200 ms"), categories Text To Speech, Speech To Text, Developer Tools, AI; competitors Eleven Labs, Deepgram, Cartesia Sonic, Play.ht; contact t.sushanth@gmail.com; LinkedIn blank. Not submitted ($75 / $99 not chosen) | SaaSHub tab on the Pixel |
| TinyLaunch | **draft** (product 48709), not booked | Name, tagline, kit description, Developer Tools, logo + 3 images, "won't upvote own launch" box ticked (required). The launch page shows Free full until 18 Jan, free from 25 Jan, but the account's one free launch is Gaugemint's (week of 18 Jan) and the booking order is VibeBuild, TidyMail, Meeting Mind, ScribeAI, SimplyApply; ReadAloud API goes after them unless the owner reorders | https://www.tinylaunch.com/dashboard/products/48709/launch |
| Uneed | **draft** (99387), not on the free line | Signed in to Uneed on the Pixel with Google t.sushanth@gmail.com (existing account). Uneed's AI draft kept for name/slug/category Development/tags (API & Data, Development, Text-to-Speech); tagline and rich description replaced with the kit; pricing Paid; logo replaced with ours; 3 images. "Schedule your launch" not pressed (Gaugemint holds the free line until 6 Oct 2027); $249 directories offer ignored | https://www.uneed.best/edit/waiting-line/99387 |
| G2 | **Profile Approved** (page not live yet) | See the G2 row above | https://www.g2.com/products/readaloud-api/reviews (expected) |

Still open from the earlier list: **AlternativeTo** alternatives check after approval (not a phone step).

**Owner steps left:**
1. **SaaSHub** (Pixel Chrome, tab "Submit a New Software Product", URL ends `readaloudai.org%2Fdevelopers`): check it over and press **Free** (not $75 / $99). The Meeting Mind SaaSHub tab from earlier is also still waiting for Free.
2. Nothing else: G2 and its Capterra / GetApp / Software Advice copies, PitchWall, SideProjectors and PeerPush are in the sites' own review queues; TinyLaunch and Uneed wait for their free slots.

## Follow-ups 5 (Pixel, 2026-12-23)

Pixel 9 Pro (41111FDAP0005H) in phases: 12:24-12:59, 13:49-14:04 and 14:33-14:43 PT. The owner took a phone call at 12:38, so I stopped all screen changes and released the phone at 12:59. Later I yielded to nhs-cfa-ariba twice while the owner stood by for its reCAPTCHA. The Ariba tabs were never touched. I drove Chrome over DevTools on a separate adb forward (port 9471, removed afterwards). File uploads went through `DOM.setFileInputFiles` from /sdcard/Android/data/com.android.chrome/files/pp3/. No upvotes, comments, reviews, paid options, marketing consents or captchas.

| Item | Status | URL |
|---|---|---|
| AppAgg (Pixel) | **17/17 ready, not submitted.** 15 of yesterday's tabs had been closed, so I reopened them; Pixel Chrome is now signed in to AppAgg (no agent in this session signed in). See the AppAgg section | https://www.appagg.com/add/ |
| PitchWall: VibeBuild | submitted, Under Review (free, 30+ days) | https://pitchwall.co/product/vibebuild |
| SideProjectors: VibeBuild | submitted, pending review (2-3 business days); showcase, sale unticked, ComingUp unticked, metrics blank | https://www.sideprojectors.com/submit/done/126880 |
| SideProjectors: Meeting Mind | submitted, pending review; same settings | https://www.sideprojectors.com/submit/done/126881 |
| Indie Hackers: VoxKey | live | https://www.indiehackers.com/product/voxkey |
| Indie Hackers: GymLog | live | https://www.indiehackers.com/product/gymlog |
| SaaSHub: Meeting Mind | **pre-filled, owner presses Free** | https://www.saashub.com/services/new?url=https%3A%2F%2Fmeetingmind.org |

Nothing was skipped: every free path was still there.

**Owner steps left (Pixel Chrome):**
1. **AppAgg**: press **Submit** in each of the 17 "Add to AppAgg" tabs (already signed in). S22: the 12 tabs from 12-22, also signed in.
2. **SaaSHub**: in the Meeting Mind tab, check it over and press **Free** (not $75 / $99).

## Status sweep and MCP / API outreach (Mac, 2026-12-26, outreach agent)

Mac only (curl, headless Chrome, gh as tsushanth, Gmail read-only). The Pixel was not used: the owner gave it to another session at 16:30 PT, and this session never took the lock. No emails sent, no upvotes, reviews, comments, paid options, captchas or marketing consents. AlternativeTo was not touched (another check covers it).

### Part A: status changes since the last check

| Item | Status on 2026-12-26 | Evidence |
|---|---|---|
| G2: ReadAloud API | **live**, vendor Kreative Koala, 0 reviews, **unclaimed** (admin No at submission) | G2 "approved" mail 2026-12-24 00:00 UTC to the readaloudai.org hello@ address; page text read via Exa (direct fetch is Cloudflare 403) https://www.g2.com/products/readaloud-api/reviews |
| Capterra / Software Advice / GetApp: ReadAloud API | **live on all three** (cross-published from G2) | https://www.capterra.com/p/10322781/ReadAloud-API/ , https://www.softwareadvice.com/product/830326-ReadAloud-API/ , GetApp text-to-speech category page 4 (direct product URL not confirmed). **Copy problems in Gartner's own write-up (owner to judge; fixing it needs the G2 claim):** Capterra says "Free trial not available / Free version not included" next to a free plan, "custom voice cloning from roughly 20 minutes of recordings" and "multiple English voices"; Software Advice says "Pricing available upon request" next to listed plans |
| SideProjectors: Gaugemint, TidyMail, ScribeAI, SimplyApply | **approved, live** (2026-12-22) | approval mails; pages show "Listed December 2x" |
| SideProjectors: VibeBuild 126880, Meeting Mind 126881 | **approved, live** (2026-12-24) | approval mails |
| SideProjectors: ReadAloud API 126902 | still pending (received 2026-12-23; no approval mail; page shows no listing yet) | |
| SoftwareSuggest: ReadAloud API, VibeBuild, Meeting Mind, Gaugemint | still not public: /readaloud-api, /vibebuild and /meeting-mind redirect to their category pages, /gaugemint is 404. Only sales mails from the rep (12-24, 12-26), no approval | |
| SaaSworthy (Gaugemint, VibeBuild, Meeting Mind, ReadAloud API) | can't check from Mac (Cloudflare 403); no approval or rejection mail | |
| Crozdesk: ReadAloud API (resubmitted 2026-12-23 21:28 UTC) | still pending; no mail after the 21:31 UTC "revision required" (that one was for the first submission). Gaugemint stays live | product pages are Cloudflare 403 from the Mac |
| PitchWall: ReadAloud API, VibeBuild, Gaugemint, TidyMail and the rest | still under review (every /product/ page is 404) | |
| PeerPush (all 9) | still in the free queue (pages noindex) | |
| Indie Hackers: ReadAloud API | live (unchanged; read via Exa) | |
| StartupBase: Gaugemint | can't check from Mac (Cloudflare 403); last mail "in review" 2026-12-21 | |
| public-apis #10862, #10863 | open, no reviews or comments | |
| livekit/agents#8371, vercel/ai#22485 | open, review required, no new activity (read only; not nudged) | |
| Gmail since 12-19 | no rejection mail anywhere. Also seen: SaaSHub "verify Gaugemint / TidyMail.dev / VibeBuild.cc" mails 2026-12-25 03:02-03:06 UTC (someone requested domain verification; this session clicked nothing) | |

### Part B: new submissions

| Site | Product | Status | URL |
|---|---|---|---|
| Official MCP Registry | ReadAloud AI MCP server | **published, active**: `org.readaloudai/readaloud` 1.0.0, remote only (`streamable-http` https://readaloudai.org/mcp), title "ReadAloud AI", description "Text to speech and speech to text for AI assistants: ReadAloud voices in 25+ languages.", websiteUrl /developers/mcp. Namespace proved by DNS: TXT `v=MCPv1; k=ed25519; p=tXVPRPssW21sWOEpdrU6+VBMpIKYN1s4W+j6lPNGPNs=` on readaloudai.org (Cloudflare record id cbc3a8ab5ce5b30e8b015b4e67ed0229; its comment says what it's for; delete it to retire). Private key in Keychain `MCP_REGISTRY_READALOUDAI_ED25519_PRIV` (account mcp-registry). GitHub login (`io.github.tsushanth/...`) wasn't possible: the registry refuses gh OAuth tokens, and the device flow needs a browser consent. To update later: `mcp-publisher login dns --domain readaloudai.org --private-key "$(security find-generic-password -a mcp-registry -s MCP_REGISTRY_READALOUDAI_ED25519_PRIV -w)"`, then `mcp-publisher publish` with a bumped version | https://registry.modelcontextprotocol.io/v0/servers?search=org.readaloudai |
| Glama connectors | ReadAloud AI | **live** (imported from the registry within the hour), unclaimed, "Not tested" (it needs a test profile after claiming, because the endpoint needs auth) | https://glama.ai/mcp/connectors/org.readaloudai/readaloud |
| jaw9c/awesome-remote-mcp-servers | ReadAloud AI | **PR open** (table row, category Other, OAuth2.1 with DCR, Add to Claude badge; the body discloses the maker and says it's a small new service) | https://github.com/jaw9c/awesome-remote-mcp-servers/pull/5154 |
| mcpservers.org (the site for the wong2 list; the repo takes no PRs) | ReadAloud AI | **submitted, free plan** (review within 2 weeks), category Other, registry name filled in, remote ticked, contact = the readaloudai.org hello@ address. A second script run may have sent it again (it probably crashed before submitting; there's no receipt mail either way) | https://mcpservers.org/submit |
| marcelscruz/public-apis (publicapis.dev) | ReadAloud | **PR open**, AI section, `apiKey`, CORS No, maker disclosed | https://github.com/marcelscruz/public-apis/pull/2660 |
| ApisList | ReadAloud | **in the free review queue** (live "by January"), Machine Learning, Trial pricing, API Key, HTTPS Yes, CORS No, not signed in. **Submitted twice by mistake** (a script rerun 18 s apart; two receipt mails). Their form says duplicates aren't published; no email was sent about it | https://apislist.com/api/add |
| Insidr AI Tools | ReadAloud API | **received** ("Thanks, we've got it"), AI Developer Tools, Free trial, readaloudai.org contact | https://www.insidr.ai/submit-tools/ |
| Insidr AI Tools | VibeBuild | **received**, AI Developer Tools, Free, vibebuild.cc contact | https://www.insidr.ai/submit-tools/ |

### Checked and skipped (do not retry without a change)

| Site | Reason |
|---|---|
| punkpeye/awesome-mcp-servers | sends remote-only servers to its sister list (next row) |
| punkpeye/awesome-remote-mcp-servers | needs the Glama connector (now live), **a link from readaloudai.org to the Glama listing**, and **a star on the repo** (vote-like, so the owner decides). Owner: if wanted, add the badge link on /developers/mcp and star the repo; then the agent opens the PR |
| appcypher/awesome-mcp-servers | archived |
| PulseMCP | submissions paused; it says it will pick up registry entries when it reopens |
| Smithery | no submission route (now part of Arcade) |
| mcp.so | paid ($39-69) |
| MCP Market | takes GitHub repos only; the ReadAloud server is hosted, with no public repo |
| API Tracker | a Vercel security checkpoint blocks scripted access; it also merges registry and Glama entries, so it may pick ReadAloud up on its own |
| APIs.io | the form says "Automated submitters: this form is for people"; the email route wasn't used (no emails) |
| PublicAPIs.io | paid only ($99) |
| Agent Switchboard | blocks headless browsers (403) |
| AI Tools Directory (aitoolsdirectory.com) | says AI-written descriptions are discarded, and it wants consumer tools |
| FutureTools, The Next AI, NavTools, AI Tools List (aitoolslist.io) | captcha |
| Best of AI | needs sign-in |
| ishandutta2007/Awesome-Text-to-Speech | 12+ commercial-platform PRs sit unmerged; the table is sorted by company valuation. Low odds, skipped |
| foss42/awesome-generative-ai-apis | needs an assigned issue and a star; last merge 2026-09-05 |
| steven2358/awesome-generative-ai | the maintainer restricted automated PRs to collaborators (2026-11-20) |
| restyler/awesome-n8n | generated from npm downloads; no PRs |

### Found in passing (owner)

- **npm package `realtime-tts-mcp` 0.3.0** (repo tsushanth/realtime-tts-mcp, public) has a description that names models ("Kokoro-82M", "Orpheus"), which breaks the ReadAloud copy rule. Its server.json (`io.github.tsushanth/realtime-tts-mcp`) was never published to the registry. Fixing it needs a new npm release or a deprecation.

## Owner phone session (Pixel, 2026-12-27 17:00-17:12 PT)

- **SaaSHub: Meeting Mind submitted as "MeetingMind.org"** (plain "Meeting Mind" is taken by meetingmind.kilabyte.io; SaaSHub uses domain-style names, like TidyMail.dev / VibeBuild.cc). Categories Transcription, Note Taking, Productivity, AI, Meeting Notes; competitors Otter.ai, Fireflies.ai, tl;dv; listed as a competitor to Briefly AI, Granola.so, Jamie, Leexi, Notta.ai, Read AI for Desktop, Shadow.do, Transkriptor. Free queue (1-12 weeks). https://www.saashub.com/meetingmind-org
- **SaaSHub: ReadAloud API submitted.** Name fixed from the prefill "Voice API". Categories Text To Speech, Speech To Text, Developer Tools, AI; competitors Eleven Labs, Deepgram, Cartesia Sonic, Play.ht; listed as a competitor to Azure Speech Services, BeyondWords, Fish Audio, Murf AI, Smallest.ai. Free queue. https://www.saashub.com/readaloud-api
- The Chrome restart had emptied the categories/competitors; the agent refilled them and the owner pressed Free and Proceed (SaaSHub asks agents to leave the submit to the human).
- Launching Next and SourceForge (Gaugemint) still filled, not yet submitted. StackShare tab hit a Google sign-in 400; needs the owner to sign in again.
- AppAgg: all 29 already listed (see the AppAgg section).
- 17:15 PT: **Launching Next (Gaugemint) submitted by the owner** (free; $99 upgrade declined). **SourceForge SKIPPED (owner decision):** after Submit it requires a one-time $19 review fee (charged only if published); not paid, submission not completed.
- 17:19 PT: **StackShare (Gaugemint) still fails on their side.** Form refilled (name Gaugemint, gaugemint.com, docs /docs, one-liner "Cookie-free web analytics for small sites", short description, 7 features, logo auto-fetched); the owner pressed Submit and got "Our categorization service is temporarily unavailable. Please try again in a few minutes", the same error as 2026-12-21. Not listed. Retry on a later phone session.
- 17:21 PT: **SaaSHub domain verification done for Gaugemint, TidyMail.dev and VibeBuild.cc** (owner asked to open the 25 Dec verification emails; each link landed on its "Manage > Edit Details" page with "... was verified"). The owner can now edit all three listings.
- 2026-12-27 ~17:35 PT: **punkpeye/awesome-mcp-servers: PR #25201 opened** (https://github.com/punkpeye/awesome-mcp-servers/pull/25201), Text-to-Speech section, entry for tsushanth/realtime-tts-mcp with its Glama score badge. Backlink added as their CONTRIBUTING asks: "Try it on Glama" section + badge in the realtime-tts-mcp README (PR #2, squash 1c94437); Glama server listing https://glama.ai/mcp/servers/tsushanth/realtime-tts-mcp. Repo starred from tsushanth (owner: "dont leave anything for me"). No site deploy was needed (README badge satisfies the rule).
- 2026-12-27 ~18:55 PT: **G2 ReadAloud API listing fixed (all channels).** Pricing: description + URL readaloudai.org/developers, Free Version and Free Trial = Yes, packages now Free $0 / ReadAloud Live $4.00 per 1M characters (usage based) / ReadAloud Studio $10.00 per 1M (was $0.00 / $0.01). Product description, vendor description (was the wrong "design solutions" text), HQ United States, hosted deployment. Capterra, GetApp and Software Advice descriptions rewritten (removed "voice cloning from 20 minutes of recordings" and engine wording; free credits, pay as you go, $4 per million). 4 screenshots + captions uploaded to Capterra, GetApp and Software Advice (Capterra/GetApp now 5/6). Software Advice still showed "Pricing available upon request" right after the save; it should pick up the new package prices on G2's next sync. All paid upsells declined.
- 2026-12-27 18:30 PT: **PyPI trusted publishers BLOCKED:** account sushanth9 asks for an authenticator (TOTP) code at login; the authenticator app blocks screenshots, so it needs the owner (6-digit code, or add the publishers for pipecat-readaloud and livekit-plugins-readaloud themselves: owner tsushanth, workflow release.yml, environment pypi). v0.2.0 tags not pushed.
- 2026-12-27 18:30 PT: **npm Trusted Publishing for realtime-tts-mcp BLOCKED:** npmjs.com not signed in on the Pixel; the account needs the owner's hardware security key. 0.3.1 not published.
- 2026-12-27 ~19:30 PT (Mac): **RapidAPI backend ready.** realtime-tts #282 deployed (gateway image rapidapi-888f66b, main 888f66ba; DEPLOYED row via #307 = 807dc928), Fly secret RAPIDAPI_PROXY_SECRET set, ownerless gateway key "RapidAPI proxy" minted (id 7467aa5f…, billing on, limits proxy=rapidapi / rpm 600 / cap 30M; key + id in Keychain readaloud-rapidapi-gateway-key / -id). Direct call with the key but no proxy secret returns 401 as designed. Listing-side setup (secret header, base URL, plans, test, Public) waits for a free Pixel.

- 2026-12-27 23:30 PT: G2 product description corrected on the phone: "25 languages" -> "46 voices in 33 languages"; "OpenAI-compatible" paragraph reworded (no vendor named). Verified on reload of g2.com/products/readaloud-api.
- 2026-12-28 00:07 PT: RapidAPI Studio (ReadAloud API) on the Pixel: saved long description (no vendor names, about 250 ms), website, terms, health check GET /v1/catalog, secret header Authorization (gateway key from Keychain), objects LiveCharacters + StudioCharacters on the 3 speech endpoints. NOT yet: Basic plan quotas (10k Live / 4k Studio hard), test calls, Public. RapidAPI returned "Network error" and stopped loading pages; retry 01:13.
- 2026-12-28 05:12 PT: RapidAPI ReadAloud API is PUBLIC: https://rapidapi.com/SushanthTiruvaipati/api/readaloud-api . Only the free Basic plan is offered: LiveCharacters 10,000/month hard, StudioCharacters 4,000/month hard, 10 requests/minute. Test calls through readaloud-api.p.rapidapi.com: catalog 200, speech 200 (MP3, 19 chars). Fix needed first: the serving gateway machine had never picked up RAPIDAPI_PROXY_SECRET (every call 401); refreshed by machine update 13:08 UTC, recorded in realtime-tts DEPLOYED.md (#314, main 41bce32c). Paid plans (Pro/Ultra/Mega) not offered: they need payout and tax forms.

## ProNear (getpronear.com), 2026-12-29

Owner request 29 Dec: "use phone UI and do pro near outreach for the new app pronear we built". Pixel 9 Pro, 11:03-11:40 PT. Every listing points at https://getpronear.com only: the Play app com.appfactory.pronear is not public (404). Copy is adapted from the owner-approved Play listing (pronear-play-listing-1223/listing-APPROVED.md). Regions stated exactly: NZ (the assistant phones up to 3 businesses) and Los Angeles + Orange County (3 businesses with a Call button each). No vendor names. Tagline: "Tell us the job once. We check with 3 local pros."

| Site | Status | URL | Notes |
|---|---|---|---|
| Indie Hackers | **live** | https://www.indiehackers.com/product/pronear | Autofill from the site, description replaced (160-char limit), logo (pin icon 512), 2 images (desktop hero = main, Auckland plumbers page), Free, started Dec 2026. Stripe connect skipped ("Publish without it") |
| SideProjectors | **submitted, pending review** (2-3 business days, email on approval) | https://www.sideprojectors.com/project/130554 (after approval) | Showcase, "I made this", Website / Web Application, tagline, full description, markets Home Owners, Home Renovation, Marketplaces, Local Services, Local Businesses; logo + 3 screenshots; built with TypeScript, SQLite, Cloudflare Workers; metrics blank; "open to discussing a sale" **unticked**; ComingUp not ticked |
| Product Hunt | **scheduled: Tue 5 Jan 2027, 12:01 AM PT** ("Successfully Scheduled!"); owner moved it from 6 Feb to "next week" | edit: https://www.producthunt.com/posts/pronear/edit | Maker @sushanth_tiruvaipati ("I made this"), tagline as above, 427-char description, logo = site pin icon (auto-fetched), 4 gallery images (desktop hero FIRST since 2026-12-29 13:45 PT on owner request, then NZ home, Auckland plumbers, US home; saved and verified after reload, still Scheduled), tags Home services + Home improvement, pricing Free, first comment posted at launch (asks for feedback on the job form; includes the "we don't vet or guarantee" line). No boost, no paid options, no hunter outreach. Note: PH schedules at most 30 days ahead (on 29 Dec the last date offered was Fri 29 Jan) |
| AlternativeTo | **skipped** | | Its add form says it declines apps "only for one country or region (all of Europe or all of the USA is fine)". ProNear is NZ + LA/OC only, so it would be declined. Revisit when ProNear covers a whole country such as all of the US |
| Microlaunch | skipped | | No free path (needs a premium credit, see the row above) |
| TinyLaunch | skipped | | One free launch per account; Gaugemint holds it (week of 18 Jan) and 6 drafts are queued behind it |
| Peerlist Launchpad | **scheduled: Week 2 (week of Mon 4 Jan 2027)** | https://peerlist.io/t_sushanth/project/pronear | 2026-12-29 S22 (owner: "verify peerlist, add pronear"). Verified WITHOUT ID: workplace "Founder @ Kreative Koala", Jan 2025-present (owner picked the date), Part-time, verified by code to support@kreativekoala.llc (reaches t.sushanth Gmail); badge "Peerlist verified". Product: same copy as IH/PH, category Productivity (no home-services category exists), built with TypeScript + Cloudflare, logo + desktop cover, 100% complete. "Feature your Launch" ($29+) declined. Email arrives when live |
| StartupBase | skipped | | The free queue unlocks only after upvoting 3 launches + a comment; we don't upvote |
| BetaList | skipped (round 2, 2026-12-29) | | Paid plans only now (Lite ~14 days, Standard ~3, Premium ~1); no free queue |
| Fazier | **blocked: free launch also needs 3 "helpful comments" on other products** (round 3, 2026-12-29 S22) | https://fazier.com/launch | Badge is live on getpronear.com (owner OK 29 Dec, PR #177). Signed in (Google t.sushanth); product link filled; Verify Badge stays disabled until 3 comments are posted. Not posted: comments would be public posts as the owner. Paid $29 declined |
| LaunchIgniter | **not submitted** (checked 2026-12-30 19:24 PT): the S22 tab has reloaded to an EMPTY submit form (the filled fields are gone); no LaunchIgniter email in 7 days; /product/pronear, /getpronear, /pro-near, /pronear-app all say "Product Not Found" | https://launchigniter.com/submit (S22 Chrome tab) | Badge live. Profile made (@tsushanth, "Founder, Kreative Koala"). Owner: the form must be refilled (name, tagline, description, URL, logo, 2 screenshots, Home services + Home + DIY, open source No, vibe coded Yes), then answer the math check and tap Verify. Then swap the badge link to /product/<slug>. Badge link unchanged |
| Startup Fame | **verification passed, in review** (round 3, 2026-12-29 17:3x PT); email on approval | https://startupfa.me/s/pronear | Google t.sushanth. Category Construction, US, tagline + description + 6 features from our copy. Badge link switched to /s/pronear first (ProNearAndroid PR #179, main 328c55e, worker eb865bed; DEPLOYED row PR #180) |
| Firsto | **not submitted**: free spots full at 19:24 PT on 30 Dec ("Today's 6 free slots are taken (resets at 00:00 UTC)", Free = "Free queue is full"); third miss after 29 Dec 17:10 PT | https://firsto.co/projects/submit | Signed in on Pixel + S22. Paid Premium $19.90 / Pro $59.90 declined. Free slots fill within the first hours after 16:00 PT; retry right at 16:00 PT: paste https://getpronear.com, pick Free |
| OpenHunts | **blocked**: every free week is Full through Feb 2028; submit refuses without a week (round 3, S22) | https://openhunts.com/projects/submit | Form filled (our tagline + description, logo, cover, Productivity + Platforms, Web, Free). Only free path: "Add our badge to skip" (a 4th badge, needs owner OK) |
| Crunchbase | **not done**: "Register with Google" closes without creating an account; Google log-in says register first | | Email+password registration would work; not done (no new passwords) |
| F6S | **skipped**: account confirmation "Agree & Confirm" bundles marketing from F6S and partners | | Never accept marketing consents |
| Launching Next | **filled, waiting on owner** (S22 Chrome tab) | https://www.launchingnext.com/submit/ | All fields from our copy, bootstrapped, $0 budget, contact hello@getpronear.com, newsletter unticked. Owner: type 5 in Quick Check, tap Submit Startup (free) |
| SaaSHub | **URL filled, waiting on owner** (S22 Chrome tab; site bans agents) | https://www.saashub.com/services/submit | Owner: tap Continue and finish (categories + competitors) |
| X + LinkedIn posts (owner-approved 29 Dec) | **not posted**: rechecked 2026-12-30 19:25 PT on the S22: x.com shows "Sign in", linkedin.com redirects to its login page, no X/LinkedIn app installed. Pixel 9 not checked (unreachable over adb: the Mac was off the home Wi-Fi) | | Texts in ~/Documents/reports/pronear-outreach-1229/social-approved.md; post from a signed-in device |

## ScribeAI: free AI-tool directories, no account (Mac headless browser, 2027-01-01)

Owner request 1 Jan ("do the same getting found work on scribeai"). Plain public forms only: no accounts, no payment, no captchas. Copy checked against scribeai.online (home, /contact, /use-cases/youtube-to-notes) the same day: free with daily limits; Pro adds podcasts, infographics, the meeting bot and higher daily limits; web + Android + Chrome extension for YouTube. Contact support@scribeai.online (from /contact), submitter "ScribeAI Team". Logo = the Play icon (512 px). Screenshots: scratchpad sa-dirs/after_*.png (temporary).

| Site | Status | URL | Notes |
|---|---|---|---|
| Insidr AI Tools | **received** ("Thanks, we've got it ... We'll review ScribeAI"); Insidr says it emailed support@scribeai.online | https://www.insidr.ai/submit-tools/ | AI Productivity Tools, Freemium, short description + chat/mind map/export line. Sponsor options ignored |
| Toolsground | **"Submission received!"** (decision within 48 hours) | https://toolsground.io/submit/free | Category Education, pricing "Freemium", tagline "AI notes, flashcards and quizzes from YouTube, lectures and PDFs", long description, Play icon URL. $9.99 Tool of the Week declined |
| All Top AI Tools (aitoolfor.org, John Rush) | **free queue #1898, goes live 2 Jul 2027** (free listings wait 6 months) | status: https://directory-submit-seven.vercel.app/s/aa531195-f5c6-48c4-8ae2-db5351523809 | Category AI study tool, free plan Yes, paid-from blank. Honeypot "Company" field left empty. $49 skip-the-queue declined |

### Checked and skipped (ScribeAI)

| Site | Reason |
|---|---|
| FutureTools | Cloudflare Turnstile on the form (the VibeBuild attempt the same day ended on a newsletter pop-up with no confirmation) |
| AI Valley | reCAPTCHA on the form (the VibeBuild attempt the same day ended in "There was an error trying to send your message") |
| Launching Next | "Quick Check" math question = a human check; not answered by the agent. Owner can submit in a minute (free; the $99 upgrade is optional) |
| Startup Dope | free queue (#1891, nofollow, ads and competitor links on the page) requires picking 3 third-party "Founder Recommends" products, plus heavy upsells ($39-$149). Skipped as low quality (the VibeBuild attempt shows no confirmation) |
| EasyWithAI | submission costs $125 |
| TopAI.tools, Toolsfine, AIapps, ToolJunction | paid only ($47 / $16 / $39 a year / $99) |
| Startup Spotlight | paid, and unlocks only after visiting 5 other startups |
| Altern, AIToolsClub, OpenFuture, AIWizard | need sign-in |
| AI Tools Insider, AIToolMall, Best AI Tools | reCAPTCHA / Turnstile (AIToolMall also lists NSFW categories) |
| AI Tools Directory (aitoolsdirectory.com) | still says AI-written descriptions are discarded (see the earlier skip) |
| aitoolnet, topai.tools | Cloudflare challenge page |

## ReadAloud AI and Audexa: free AI-tool directories, no account (Mac headless browser, 2027-01-01)

Owner request 1 Jan ("do the same getting found work on readaloud" / "... on audexa"). Same method and site list as the ScribeAI round above: plain public forms, no accounts, payment, phone or captchas. Checked first: neither app was on Insidr, Toolsground or aitoolfor.org (search / tool URLs). Audexa already has a ToolMage page (https://www.toolmage.com/en/tool/audexa/, older copy that mentions iOS) and a Product Hunt page. Copy from the live Play descriptions; ReadAloud copy names no engine, model or vendor; no iOS. Pricing "Free" for both. Contacts: ReadAloud support@readaloudai.org (from /reader), Audexa support@kreativekoala.llc (the address on audexa.app). Logos = the Play icons (512 px). Links: https://readaloudai.org/reader and https://audexa.app.

| Site | ReadAloud AI | Audexa |
|---|---|---|
| Insidr AI Tools (https://www.insidr.ai/submit-tools/) | **received** ("Thanks, we've got it ... We'll review ReadAloud AI"), AI Audio Generators, Free | **received**, AI Audio Generators, Free |
| Toolsground (https://toolsground.io/submit/free) | **"Submission received!"** (48 h review), Audio/Voice | **"Submission received!"**, Audio/Voice |
| All Top AI Tools / aitoolfor.org | **free queue #1900, live 2 Jul 2027**, AI voice generator; status https://directory-submit-seven.vercel.app/s/461f263b-7234-4940-83fc-59e36e0a8123 | **free queue #1901, live 2 Jul 2027**, AI summarizer (no podcast category); status https://directory-submit-seven.vercel.app/s/c3b88554-a001-4a2b-bff6-bcc69ad3b2e0 |

$9.99 / $49 upsells declined. Skipped for the same reasons as ScribeAI (captcha, sign-in or paid): FutureTools, AI Valley, TopAI.tools, Toolsfine, EasyWithAI, TAAFT (paid), Toolify and TAAFT (Cloudflare 403 to the Mac), ToolPilot ($50 + reCAPTCHA), Futurepedia (no public free submit page found). Needs the owner or a signed-in browser: AlternativeTo (account tsushanth, signed in only on the phones; ReadAloud AI as alternative to Speechify / NaturalReader / Voice Dream, Audexa to NotebookLM / Huxe), SaaSHub (asks agents to let the human press Free).

## PDFGenius: free tool directories, no account (Mac headless browser, 2027-01-01)

Owner request 1 Jan (getting-found work on PDFGenius, com.kreativekoala.pdfgenius). Same method and site list as the ScribeAI round: plain public forms, no accounts, payment, phone or captchas. Name "PDFGenius - Offline PDF Tools" (other Play apps are called "PDF Genius"). URL = the Play listing (kreativekoala.llc/apps/pdfgenius/ was still 404). Copy from the live Play description and the app on origin/main: merge, split, compress, PDF pages to PNG, on-device OCR, viewer; free with an optional Pro plan for unlimited OCR; no editor/scanner/sign/PDF-to-Word claims. Contact support@kreativekoala.llc, submitter "PDFGenius Team", logo = Play icon (512 px).

| Site | Status | URL | Notes |
|---|---|---|---|
| Insidr AI Tools | **received** ("Thanks, we've got it ... We'll review PDFGenius - Offline PDF Tools") | https://www.insidr.ai/submit-tools/ | AI Productivity Tools, Freemium |
| Toolsground | **"Submission received!"** (48 h review) | https://toolsground.io/submit/free | Productivity, Freemium |
| All Top AI Tools / aitoolfor.org | **free queue #1903, live 2 Jul 2027** | status: https://directory-submit-seven.vercel.app/s/df04381a-e333-4732-99b5-a9e7d37dd830 | AI spreadsheet and document tool, free plan Yes |

Upsells declined. Skipped for the same reasons as ScribeAI (captcha, sign-in or paid). Needs the owner (account or human check): AlternativeTo (alternative to iLovePDF / Smallpdf / Acrobat Reader), Product Hunt, SaaSHub, Launching Next, Uptodown/Softonic/AppBrain claims; copy in ~/Documents/reports/pdfgenius-directories-0101.md.

## TaskMaster Browser: free AI-tool and AI-agent directories, no account (Mac headless browser, 2027-01-01)

Getting-found work for TaskMaster Browser (Play title "TaskMaster: AI Browser Agent", com.appfactory.taskmasterbrowser). Same method as the ScribeAI round: plain public forms only, no accounts, payment, phone or captchas. Checked first: not on Insidr, Toolsground or aitoolfor.org. Copy from the brief: free tasks (15 a day, 100 a month), no subscription, optional own OpenRouter key; asks before purchase/send/post/delete/account changes; sign-in and CAPTCHA pages handed to the user; saved tasks with reminders; 27 languages. No success rates, no "any website", no model companies named. Contact support@kreativekoala.llc, submitter "TaskMaster Team", logo = Play icon (512 px) or https://kreativekoala.llc/apps/taskmaster/icon.png. The first three used the Play URL (the web page was 404 at the time); AIMarketly used https://kreativekoala.llc/apps/taskmaster/ (200 by then). Owner copy: ~/Documents/reports/taskmasterbrowser-directories-0101.md.

| Site | Status | URL | Notes |
|---|---|---|---|
| Insidr AI Tools | **received** ("Thanks, we've got it ... We'll review TaskMaster Browser"; POST /api/tool 200) | https://www.insidr.ai/submit-tools/ | AI Automation Tools, Free |
| Toolsground | **"Submission received!"** (POST /api/submissions 201; 48 h review) | https://toolsground.io/submit/free | Automation, Free. $9.99 Tool of the Week declined |
| All Top AI Tools / aitoolfor.org | **free queue #1906, live 2 Jul 2027** | status: https://directory-submit-seven.vercel.app/s/37099066-0a21-4732-8fa7-0735f8c84101 | category "browser agent", free plan Yes. $49 declined |
| AIMarketly | **in the queue** ("You're in the queue. We emailed you a confirmation. A human editor will review your tool within 48 hours"; POST /api/submissions 200, landed on /submit/success) | https://www.aimarketly.com/submit | Agents & automation, Free, tags AI agent / browser agent / browser automation / Android / productivity. Featured upsell declined. New site for this tracker: no account, free dofollow listing, good for the other apps too |
| BestAIAgents | **preview only, not published**: after "Preview listing" the page says "In review / Payment pending, Complete payment to publish". Not paid | https://bestaiagents.ai/submit | Web Automation, Closed Source, Free tier. Effectively paid; skip for other apps |

### Checked and skipped (TaskMaster)

| Site | Reason |
|---|---|
| AiAgents.Directory (aiagents.directory) | no account, but refuses both the Play URL and kreativekoala.llc/apps/taskmaster/ ("submit the agent's own website, not an article, listing or doc page"); needs an app with its own domain |
| AI Agents Directory (aiagentsdirectory.com) | free listing, but "we'll ask you to sign in when you save your listing". Owner item |
| AI Agents Listing (aiagentslisting.com) | sign-in required (basic listing free). Owner item |
| AI Agents List (aiagentslist.com) | login + listings from $29 |
| AgentHunter, AI Agent Store | login page |
| AI Agent Index (theaiagentindex.com) | no account, but B2B-only form (work email, pricing + integrations pages on own site; free listings publish "only if it qualifies"). Skipped as low odds |
| Best AI Brands | "No FREE Submission", from $10 |
| aitools.fyi | paid (Stripe on the Tally form) |
| AgentsIndex | captcha |
| FindMyAITool | login + paid plans |
| SaaS AI Tools | account + marketing opt-in |
| AI Finder, AI Tools Arena, Browse AI Tools | Cloudflare / "I am human" / access denied |
| Launching Next | human math check (owner) |

## VoxKey: free directories, no account (2027-01-01)

Owner request 1 Jan (getting-found work on VoxKey, com.voxkey.ime). Same method as the ScribeAI/PDFGenius rounds: Mac headless Chromium (Playwright), plain public forms only, no accounts, payment, phone or captchas; honeypots left empty, newsletters unticked, upsells declined. Website URL = https://kreativekoala.llc/apps/voxkey/ (live). Copy checked against the live Play listing the same day: voice-typing accessibility tool, floating bubble next to the user's own keyboard (never called a keyboard), spoken punctuation, filler removal, "scratch that", email from spoken points, snippets, dictionary, writing styles per kind of app, rewrite/translate from the bubble menu, 27 dictation languages; free, no ads, optional paid VoxKey Cloud with free minutes. No offline or hands-free claims, no competitor names. Contact support@kreativekoala.llc, submitter "VoxKey Team", logo = Play icon (512 px).

| Site | Status | URL | Notes |
|---|---|---|---|
| Insidr AI Tools | **received** ("RECEIVED. Thanks, we've got it. SUBMITTED. We'll review VoxKey ... We've sent a short email to support@kreativekoala.llc") | https://www.insidr.ai/submit-tools/ | AI Productivity Tools, Freemium. Sponsor options ignored |
| Toolsground | **"Submission received!"** (48 h review) | https://toolsground.io/submit/free | Productivity, Freemium, tagline + long description, Play icon. $9.99 Tool of the Week declined |
| All Top AI Tools / aitoolfor.org | **free queue #1907, live 2 Jul 2027** | status: https://directory-submit-seven.vercel.app/s/1c6657fd-13f9-42af-89eb-67d34828bf8c | category "AI transcription tool", free plan Yes. Honeypot "Company" empty. $49 declined |
| Get Indie Apps | **live** ("Your app is live.") | https://getindieapps.com/app/voice-to-text-anywhere-voxkey | Play URL; site pulled name "Voice to Text Anywhere: VoxKey", icon, screenshots and description from Play; our tagline, Productivity. Private manage link is in ~/Documents/reports/voxkey-directories-0101.md (not here: public repo) |
| TopRankedApps (Cool apps) | **live** ("It's live. This is your app's page.") | https://toprankedapps.com/cool-apps/1566-voxkey | Play URL, name VoxKey, 144-char blurb, Productivity & Notes, App, "I made this", long note = our description, shared by "VoxKey Team". Honeypot empty |
| vona AI Tools Directory | **"Thanks for your submission!"** (reviewed before listing) | https://vonalab.com/en/ai-tools/submit | New tool, Audio & voice, Free with paid plans, description + data-protection note from the Play privacy text (free mode uses the phone's recognizer; Cloud optional and off by default; opt-in model improvement). Only the required consent ticked, newsletter unticked, honeypot empty |
| AIMarketly | **in the queue** ("You're in the queue. We emailed you a confirmation. A human editor will review your tool within 48 hours"; POST /api/submissions 200, /submit/success) | https://www.aimarketly.com/submit | Productivity, Freemium, tags voice typing / dictation / speech to text / accessibility / Android, 3 pros, cons left empty. Featured upsell declined |

### Checked and skipped (VoxKey)

The captcha, Cloudflare and paid rows reuse what the ScribeAI, SecureVox and TaskMaster rounds found on these sites earlier the same day; they were not reopened for VoxKey.

| Site | Reason |
|---|---|
| FutureTools, AI Valley, Cool Little App, AgentsIndex, AI Tools Insider, AIToolMall, Best AI Tools | captcha / Turnstile |
| AndroidNewswire | captcha on submit (SecureVox round the same day) |
| Forward Future | hidden bot check refused the headless browser (SecureVox round) |
| FindUpApp, Captain Droid, Toolify, TAAFT, aitoolnet | Cloudflare challenge / 403 to the Mac (Toolify and TAAFT are also paid) |
| Launching Next | "Quick Check" math question = human check. Owner item |
| SaaSHub | asks agents to let the human press "Free". Owner item |
| AlternativeTo | needs the signed-in account; VoxKey already submitted 2026-12-19 (still pending as of 2026-12-31) |
| AppAgg | already has a VoxKey page (43863677, 2026-12-27 check) |
| Product Hunt | already scheduled: "VoxKey for Android", Sat 9 Jan 2027 |
| EasyWithAI, TopAI.tools, Toolsfine, AIapps, ToolJunction, Startup Spotlight, BestAIAgents, aitools.fyi, Futurepedia | paid |
| Altern, AIToolsClub, OpenFuture, AIWizard, AI Agents Directory/Listing | sign-in required |
| F-Droid, IzzyOnDroid, awesome-android/FOSS lists | open source only; VoxKey is closed source |
| Slant | read-only (see the business-software section) |
| G2, Capterra | business software; not relevant to a consumer Android app |

Owner items and paste-ready copy: ~/Documents/reports/voxkey-directories-0101.md.

## SimplyApply: free directories, no account (2027-01-01)

Getting-found work for SimplyApply (com.kreativekoala.simplyapply). Same method as the ScribeAI/PDFGenius/VoxKey rounds: Mac headless Chromium (Playwright), plain public forms only, no accounts, payment, phone or captchas; honeypots left empty, newsletters unticked, upsells declined. Checked first: no product called SimplyApply in these directories (their sitemaps and search). Website URL = https://www.simplyappl.ai/ ; the Play link is in each description. New app page https://kreativekoala.llc/apps/simplyapply/ went live the same night (kreative-koala-legal #504). Copy from the verified feature list and the live Play listing: jobs from employers' own career pages, filters, saved searches with alerts, swipe/highlighter shortlist synced with simplyappl.ai, "Apply on company site", tracker (Shortlisted, Applied, Interviewing, Offer, Rejected) with notes and follow-up reminders, interview rate, export, Growth skills for AI-related roles, skill checks (a SimplyApply assessment, not a certification), Check my fit (AI-assisted, limited free checks); Chrome extension fills Greenhouse, Lever, Ashby and SmartRecruiters forms and the person submits. Free. No user counts, ratings or competitor names. Contact support@kreativekoala.llc, submitter "SimplyApply Team", logo = Play icon (512 px).

| Site | Status | URL | Notes |
|---|---|---|---|
| Insidr AI Tools | **received** ("Thanks, we've got it ... We'll review SimplyApply"; POST /api/tool 200) | https://www.insidr.ai/submit-tools/ | AI Productivity Tools, Free |
| Toolsground | **"Submission received!"** (POST /api/submissions 201; 48 h review) | https://toolsground.io/submit/free | Productivity, Free. $9.99 Tool of the Week declined |
| All Top AI Tools / aitoolfor.org | **free queue #1912, live 2 Jul 2027** | status: https://directory-submit-seven.vercel.app/s/c9d8e434-c656-4d9f-997b-5377844bff2f | category "AI career and interview coach", free plan Yes. $49 declined |
| vona AI Tools Directory | **"Thanks for your submission!"** (reviewed before listing) | https://vonalab.com/en/ai-tools/submit | New tool, Office & productivity, Free; data-protection field = privacy policy link + "the extension never submits". Only the required consent ticked |
| AIMarketly | **in the queue** ("You're in the queue. We emailed you a confirmation..."; POST /api/submissions 200, /submit/success) | https://www.aimarketly.com/submit | HR & recruiting, Free, tags job search / job tracker / job applications / autofill / Android. Featured upsell declined |
| Get Indie Apps | **not published: daily limit** ("kreativekoala solutions LLC has reached today's limit of 3 new apps. Come back tomorrow") | https://getindieapps.com/submit | Retry from 2027-01-03 with the Play URL, tagline, category Business |
| TopRankedApps | **not shared: lookup error** ("Please refresh the page and try again" for every Play URL, also an already-listed one; tried 3 times) | https://toprankedapps.com/share | Retry later |

Already on before today (no action): Product Hunt scheduled Sat 23 Jan 2027 (see the Product Hunt section), AlternativeTo pending since 2026-12-19, Indie Hackers, SideProjectors, PeerPush, PitchWall, TinyLaunch draft, AppAgg tab waiting for the owner. Skipped for the same reasons as the VoxKey round (captcha, Cloudflare, sign-in or paid). Owner items (SaaSHub, Launching Next, AppBrain/Uptodown/Softonic claims) and paste-ready copy: ~/Documents/reports/simplyapply-directories-0101.md.

## Gaugemint: getting found round 2 (Mac, 2027-01-01 evening)

Website (gaugemint.com): release v33 from main 6496436 (gap-plausible PR #17, DEPLOYED.md PR #18). Accuracy fixes ("one small request" now mentions the engagement update; /docs/apps no longer points at the private repo; llms.txt licence line matches the home page), a factual "What it does" list in llms.txt, and new pages /embed-analytics-dashboard, /plausible-alternative and /fathom-alternative. IndexNow 200. kreativekoala.llc About page now has a Gaugemint card (kreative-koala-legal PR #508). Round 1 (release v32, PR #15) was earlier the same day.

| Site | Status | URL | Notes |
|---|---|---|---|
| awesome-analytics (GitHub) | **PR opened** | https://github.com/oxnr/awesome-analytics/pull/489 | "Privacy focused analytics" section, tagged `©` `SaaS` like the other hosted tools; demo link included |
| free-for-dev (GitHub) | **owner to submit** | https://github.com/ripienaar/free-for-dev | The repo refuses AI-made PRs (AGENTS.md) and may block the account, so nothing was submitted. Owner writes the PR by hand using the template. Notes: ~/Documents/reports/gaugemint-directories-0101.md |
| Lissy93/awesome-privacy, pluja/awesome-privacy | skipped | | open source only (Lissy93 also requires PRs written by a person) |
| Toolsground, Get Indie Apps | skipped | | AI tools only / iOS and Android apps only |

## Lean Path: free app directories, no account (2027-01-01)

Getting-found work for Lean Path (Play title "Lean Path: Calorie Counter", com.leanhealthmd.leanhealth). Same method as the VoxKey round: Mac headless Chromium (Playwright), plain public forms only, no accounts, payment, phone or captchas; honeypots left empty, upsells declined. Name used where we type it: "Lean Path - GLP-1 Meal & Weight Log" (the descriptor keeps it apart from Leanpath, the food-waste software company). Website https://leanpathmd.com/. Copy from the brief only: free Android tracking app for adults on or exploring a GLP-1 medicine; meals with calories and optional protein, carbs and fat, daily totals, one-tap re-log, streak, weight trend chart, workouts and step-by-step routines; Google or email sign-in; 18+; not medical advice, no medical care or prescriptions, no dose or injection tracking, no clinician review. No weight-loss claims, no drug brand names. Contact support@leanpathmd.com, submitter "Lean Path Team". Checked first: not on Get Indie Apps, TopRankedApps or Startup Buffer. Already on AppAgg (see the AppAgg section). Insidr, Toolsground, aitoolfor.org, AIMarketly and vona are AI-tool directories (Toolsground's form says "Add your AI tool"); Lean Path has no AI feature, so it was not sent there.

| Site | Status | URL | Notes |
|---|---|---|---|
| TopRankedApps (Cool apps) | **live** ("It's live. This is your app's page."; POST /share 303) | https://toprankedapps.com/cool-apps/1568-lean-path-glp-1-meal-weight-log | Play URL, name "Lean Path - GLP-1 Meal & Weight Log", 173-char blurb ending "Not medical advice.", Health & Fitness, App, "I made this", shared by "Lean Path Team". "Get it" goes to the Play listing. The long note field was not filled (hidden behind "Add more") |
| Startup Buffer | **"Submitted for review ... Already in the free review queue"** (POST /site/save 302 to the receipt page) | https://startupbuffer.com/site/submit | Name as above, website leanpathmd.com, pitch = the 80-char short description, full description from the brief, homepage screenshot (1280x800), category Health, 6 tags, country/city blank. $24.50 Power promotion declined. Private manage link is in ~/Documents/reports/leanpath-directories-0101.md (not here: public repo) |
| Get Indie Apps | **not listed: daily cap.** The form took the Play URL (pulled "Lean Path: Calorie Counter"), but Publish returned 429 "kreativekoala solutions LLC has reached today's limit of 3 new apps" (other apps used the 3 slots today). Retry after 24 h: Play URL, tagline = the 80-char short description without the final period, Health & Fitness, email support@leanpathmd.com | https://getindieapps.com/submit | No account needed; goes live at once |

### Checked and skipped (Lean Path)

| Site | Reason |
|---|---|
| Insidr, Toolsground, aitoolfor.org, AIMarketly, vona | AI-tool directories; Lean Path is not an AI tool |
| Valeri (valeri.tech) | no account, but its rules turn down "anything that needs an account before you can try it"; Lean Path needs Google or email sign-in |
| Indie Apps (indie-apps.com), Indie App Catalog | Apple App Store apps only |
| PWA Directory | PWAs only, and backlink offers |
| IndieLaunch | login required |
| Uneed | login + Turnstile |
| Launching Next | "Quick Check" math question = human check. Owner item |
| SaaSHub | asks agents to let the human press "Free". Owner item |
| FindUpApp | 403 / Cloudflare to the Mac |
| MobileAppDaily | submit page 503 |
| AlternativeTo, Product Hunt, AppBrain, Uptodown, APKPure | account needed (owner items); existing pages could not be checked (403 to scripts) |
| Medicare App Library, NHS Apps Library, IEEE medical app registry | formal vetting or assessment (from search results, not opened); not free directories for a tracking app |

Owner items and paste-ready copy: ~/Documents/reports/leanpath-directories-0101.md.

## Directory signups on the phones (2027-01-02, dir-signups agent)

Plan built from every `~/Documents/reports/*-directories-0101.md` file, grouped by directory. Free options only; every paid or "featured" offer was declined. No upvotes, comments or reviews were posted. AlternativeTo results are in the AlternativeTo table above. Per-product lines are in each notes file.

| Site | Product | Status | URL | Date |
|---|---|---|---|---|
| TopRankedApps | SimplyApply | **live** (no account, Pixel). Productivity & Notes, maker badge, shared by "SimplyApply Team", email support@kreativekoala.llc | https://toprankedapps.com/cool-apps/1576-simplyapply | 2027-01-02 |
| Indie Hackers | RiddleVerse | **live** (account sushanth9, Pixel). 154-char copy, Free + Advertising, started Mar 2026, auto-added images; Stripe not connected ("Publish without it") | https://www.indiehackers.com/product/riddleverse | 2027-01-02 |
| Indie Hackers | Lean Path - GLP-1 Meal & Weight Log | **live** (account sushanth9, Pixel). 148-char copy from the approved short blurb, Free, started Apr 2026, website leanpathmd.com | https://www.indiehackers.com/product/lean-path-glp-1-meal-weight-log | 2027-01-02 |
| PeerPush | RiddleVerse | submitted, free queue **#27627** (est. ~May 21) (account t.sushanth@gmail.com, Pixel). Website kreativekoala.llc/apps/riddleverse/, Freemium, Play link; $45 / $27 declined; automatic maker upvote (owner accepted 12-21) | https://peerpush.com/p/riddleverse | 2027-01-02 |
| PeerPush | Lean Path | **blocked**: draft made but the free queue refused it: "You already have 10 products waiting in the free queue. Add another once one of them launches." Retry when one of ours launches | https://peerpush.com/p/lean-path-glp-1-meal-weight-log (unpublished) | 2027-01-02 |
| PitchWall | RiddleVerse | submitted, **Under Review** (free: "more than 30 days") (account t.sushanth@gmail.com via Google, Pixel). Tags Puzzle Games / brain training / mobile games, Play link, icon + 1 site screenshot; $99 declined | https://pitchwall.co/product/riddleverse | 2027-01-02 |
| PitchWall | Lean Path | submitted, **Under Review** (account t.sushanth@gmail.com via Google, Pixel). Full approved copy, Play link, Play icon + og image; $99 declined | https://pitchwall.co/product/lean-path-glp-1-meal-weight-log | 2027-01-02 |
| AI Agents Listing | TaskMaster Browser | submitted, free listing (new account: Google puzzleverseai@gmail.com, Pixel); **publishes only after our badge with a backlink is on the site** (owner decision). Contact support@kreativekoala.llc; newsletter unticked | https://aiagentslisting.com/taskmaster-browser (expected) | 2027-01-02 |
| AI Agents Directory | TaskMaster Browser | account made (Google puzzleverseai@gmail.com), draft saved, **not published**: free listing needs an AAD badge with a backlink, else $19+ (owner decision) | https://aiagentsdirectory.com/submit-agent | 2027-01-02 |
| AgentHunter | TaskMaster Browser | account made (Google puzzleverseai@gmail.com), **not submitted**: free tier needs a verified backlink first, else $79 (owner decision) | https://agenthunter.io/submit | 2027-01-02 |
| Insidr AI Tools | ClearVoice Recorder | submitted, pending review (no account, Mac headless; contact clearvoice@kreativekoala.llc; AI Productivity Tools, Free) | https://www.insidr.ai/submit-tools/ | 2027-01-02 |
| Toolsground | ClearVoice Recorder | submitted, pending review, 48 h (no account, Mac headless; contact clearvoice@kreativekoala.llc; Audio/Voice, Free). Sent twice by mistake about a minute apart, identical content | https://toolsground.io/submit/free | 2027-01-02 |
| Get Indie Apps | Lean Path, SimplyApply, others | **daily cap**: "reached today's limit of 3 new apps" still showing 01-01 22:55 PT; looks like a rolling 24 h. Retry after 22:55 PT 01-02, at most 3 a day | https://getindieapps.com/submit | 2027-01-02 |

ClearVoice contact email: from 2027-01-02 every ClearVoice sign-up uses clearvoice@kreativekoala.llc. The existing ClearVoice listing (AlternativeTo, account tsushanth via GitHub) has no contact-email field, so nothing needed changing. Insidr and Toolsground (above) use clearvoice@kreativekoala.llc.
