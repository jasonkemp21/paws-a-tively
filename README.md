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

The gallery shows 18 photos of dogs, and the home page repeats four of them. They are preview
photos. Customers posted them on the shop's Yelp page (13 photos) and on its Google listing
(5 photos). They were collected on December 6, 2026.

How they were chosen:

- Only photos from customers who left 4 or 5 stars, plus one posted on Yelp without a review
  whose caption is plainly happy. Photos from low rated reviews were left out.
- Dogs only. No photo shows a person.
- No customer names are shown. Each photo is credited to the site it came from.
- Camera and location data were stripped when the files were resized.

These photos belong to the people who took them. They are here so the owner can see how the
page would look. Replace every one with an owner-supplied photo before launch, or get that
customer's OK to keep it.

| File | From | What it shows |
| --- | --- | --- |
| `img/dogs/pink-bows.webp` | Yelp | Black and white dog with long curly ears and pink bows, sitting on a grooming table in the shop. |
| `img/dogs/head-tilt.webp` | Yelp | Brown curly doodle tilting its head, wearing an orange bandana. |
| `img/dogs/big-smile.webp` | Google | Dark brown curly doodle with a red bandana, sitting on a wood floor with its mouth open. |
| `img/dogs/ribbon-ears.webp` | Yelp | Brown and white spaniel with ribbon bows on both ears, sitting up for the camera. |
| `img/dogs/white-doodle.webp` | Yelp | White doodle with a smooth trimmed face and a red bandana. |
| `img/dogs/bow-tie.webp` | Google | Red curly poodle with a blue gingham bow tie, lying on a blanket. |
| `img/dogs/brushed-out.webp` | Yelp | Small golden dog with a long brushed coat, sitting on a grooming table. |
| `img/dogs/on-the-grass.webp` | Yelp | Black, tan and white doodle sitting by a lawn with its tongue out, wearing a patterned bandana. |
| `img/dogs/holiday-bandana.webp` | Yelp | Apricot poodle with fluffy ears and a green holiday bandana. |
| `img/dogs/green-bandana.webp` | Google | Close up of a small gray and tan dog with a neat face trim and a green bandana. |
| `img/dogs/round-and-fluffy.webp` | Yelp | White dog with black ears and a rounded trim, sitting on a grooming table. |
| `img/dogs/polka-dots.webp` | Yelp | Small tan and white dog with a trimmed face and a polka dot bandana, sitting on a car seat. |
| `img/dogs/paw-print-wall.webp` | Yelp | Gray and white fluffy dog with bows, sitting on a grooming table. Paw prints are painted on the shop wall. |
| `img/dogs/teal-bow.webp` | Google | Small cream and gray dog with a teal bow on its head, sitting on a car seat. |
| `img/dogs/red-bows.webp` | Yelp | Brown curly doodle with red bows on its ears, sitting on a wood floor. |
| `img/dogs/bows-to-match.webp` | Yelp | Small white dog with pink bows by each ear, sitting on a grooming table. |
| `img/dogs/back-on-the-bed.webp` | Google | Small black and tan dog with a red patterned bandana, sitting on a fluffy dog bed. |
| `img/dogs/glossy-black.webp` | Yelp | Black dog with a white chest standing on a grooming table in the shop. |

Each photo also has a smaller copy in `img/dogs/thumb/` with the same name, used in the grids.

`img/before-mobile-top.webp` and `img/before-mobile-services.webp` are screenshots of the current
site, shown only inside the About panel. Remove them with the About panel before launch.

To change the gallery, edit the list in `index.html` under `<!-- GALLERY -->`. Each photo is one
`<li>` with the large file, the small file, the alt text and the caption. Save new photos as
`.webp`, about 1200 px on the long side for the large copy and 560 px wide for the small one.
Any photo that shows a groomer or a customer needs the owner's OK and that person's OK first.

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
- [ ] Replace the 18 preview photos in `img/dogs/` with the owner's own, or get each customer's OK
- [ ] Owner supplies any other photos, with consent for anyone identifiable
- [ ] Remove the concept notes, the About panel and the `noindex` meta tag
- [ ] Add LocalBusiness schema. Schema.org has no pet groomer subtype, so use the plain
      `LocalBusiness` type with the name, address, phone and opening hours
- [ ] Swap the demo form for a real backend that emails or texts the shop
- [ ] Put the staff inbox behind a real login
- [ ] Point the domain at the new host and update the website link on the Google listing
- [ ] Test on a phone: call, request, directions
