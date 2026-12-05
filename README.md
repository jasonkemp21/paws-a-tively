# Paws-a-tively website concept

A concept redesign for Paws-a-tively, the dog grooming salon at 1555 N LaSalle Dr, Chicago.
Built by Jason Kemp as a pitch. It is not the business's live site. Nothing here books or charges.

## What this is

A static site with no build step. Open `index.html` in a browser or host the folder as is.
The main idea: the current site tells visitors to book but gives them nothing to tap. This
concept puts a one minute appointment request, the hours and a call button in front.

## Folder map

```
index.html      All pages, shown one at a time with hash routes
css/site.css    All styles
js/site.js      Routing, hours, forms, demo inbox
img/            Screenshots of the current site, used in the About panel
.nojekyll       Empty file. Keep it so GitHub Pages serves the folder as is
README.md       This file
```

Routes: `#/` home, `#/services`, `#/book`, `#/gallery`, `#/visit`, `#/admin` (demo inbox).

## How to edit

- **Hours:** change the `SHOP.hours` block at the top of `js/site.js`. Times are minutes after
  midnight (8:00 AM is 480). The hours tables and the "open now" line read from it. Also update
  the plain text hours in the footer of `index.html` and the hint under "Preferred time" on the
  book page.
- **Services and prices:** in `index.html`, find the section marked `SERVICES`. Each service is
  an `article class="price-item"`. Replace "Price: ask when you call" with the real starting price.
- **Phone, address, links:** search `index.html` for `3129516547`, `1555 N LaSalle` and
  `google.com/maps`. The Instagram link is `instagram.com/pawsatively.chicago`.
- **Colors and fonts:** the `:root` block at the top of `css/site.css`.

## Where each fact came from (checked December 4, 2026)

| Fact | Source |
| --- | --- |
| Name, address 1555 N LaSalle, Chicago IL 60610 | pawsatively109.com, Google Maps listing, Yelp listing |
| Phone (312) 951-6547 | pawsatively109.com, Google Maps listing, Yelp listing |
| Hours: Tue to Fri 8:00 AM to 3:30 PM, Sat 8:00 AM to 2:30 PM, closed Sun and Mon | Google Maps listing. Yelp shows the same for Monday to Wednesday |
| Over 30 years; serves Lincoln Park, Old Town and the Gold Coast | pawsatively109.com |
| Services: bathing and brushing, nail trims, haircuts | pawsatively109.com |
| Mission wording | pawsatively109.com, shortened |
| Instagram @pawsatively.chicago | Instagram profile, which lists the same address |
| No online booking provider | None found on the site, Google or Yelp. Booking is by phone |

Left off because it could not be verified: prices, groomer names, policies, cat grooming,
walk-ins, awards and review quotes.

## Photos

The concept ships with no photos of dogs or people. The current site uses template images, so
there was nothing of the shop's own to preview.

Replace before launch:

1. Gallery slot 1: finished haircut, small breed. Replace with owner-supplied photo before launch.
2. Gallery slot 2: finished haircut, doodle or poodle. Replace with owner-supplied photo before launch.
3. Gallery slot 3: bath and brush, long coat. Replace with owner-supplied photo before launch.
4. Gallery slot 4: before and after pair. Replace with owner-supplied photo before launch.
5. Gallery slot 5: the grooming room. Replace with owner-supplied photo before launch.
6. Gallery slot 6: the storefront on LaSalle. Replace with owner-supplied photo before launch.
7. `img/before-mobile-top.webp` and `img/before-mobile-services.webp`: screenshots of the current
   site, shown only inside the About panel. Remove with the About panel before launch.

Any photo that shows a groomer or a customer needs the owner's OK and that person's OK first.
Save photos as `.webp`, about 1200 px wide, and give each one alt text.

## What is a demo

- The request form saves to the visitor's own browser (localStorage). Nothing is sent to the shop.
- The photo field keeps only the file name. Nothing is uploaded.
- The inbox at `#/admin` has no login. A live version would use a real login. Jason has used
  Supabase auth for this.
- There is no live calendar. Every request is confirmed by phone.

## Put it on GitHub Pages

1. Create a new public repo, for example `paws-a-tively-concept`.
2. Push this folder to the `main` branch, including the empty `.nojekyll` file.
3. In the repo, go to Settings, then Pages. Under Source pick "Deploy from a branch", choose
   `main` and `/ (root)`, and save.
4. The site appears at `https://<account>.github.io/paws-a-tively-concept/` in a minute or two.

All paths are relative, so it works from a project URL.

## Launch checklist

- [ ] Owner confirms hours, services, prices and policies
- [ ] Owner supplies photos, with consent for anyone identifiable
- [ ] Remove the concept notes, the About panel and the `noindex` meta tag
- [ ] Add LocalBusiness schema. Schema.org has no pet groomer subtype, so use the plain
      `LocalBusiness` type with the name, address, phone and opening hours
- [ ] Swap the demo form for a real backend that emails or texts the shop
- [ ] Put the staff inbox behind a real login
- [ ] Point the domain at the new host and update the website link on the Google listing
- [ ] Test on a phone: call, request, directions
