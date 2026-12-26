# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

delegated: Astro static site with a hosted checkout from a payment provider, plus a custom-cake request form. Why: the menu and story pages are content that rarely changes, so a static site is fast, cheap and hostable anywhere. A hosted checkout handles payments, so the site never touches card details. Custom cakes are quoted per order, so they go through an inquiry form, not a cart. Ordering runs two ways (confirmed): custom cakes are ordered on WhatsApp with a pre-filled message, and fixed items (such as the 6-cupcake box and the cake-and-cupcake combo) can be paid for online. Prices are in Indian rupees (₹). Open: which Indian payment provider (Razorpay or similar, which needs a business account) and where the site is hosted.

## Users

Primary: online and delivery customers who order without ever visiting a shop. They come to the site for two jobs:

1. Ordering a custom cake for an occasion, from a brief they describe.
2. Buying from the ready menu (cupcakes, pastries, breads and similar fixed items) for delivery.

They can't see, smell or taste anything before buying, so the site is where they decide whether to trust the bakery.

## Product Purpose

SAN Home Pastries's website is where customers order, not a brochure for a shop. It has to:

- take paid orders for ready-menu items, for delivery;
- collect custom-cake requests with enough detail to quote and make the cake;
- tell the bakery's story so a first-time buyer trusts someone they've never met.

Success: visitors place menu orders and send custom-cake requests that are complete enough to act on, without needing to call or message first.

## Positioning

Custom cake artistry. Designed, made-to-order cakes are the core of the business and what sets SAN Home Pastries apart from nearby bakeries. The ready menu supports the cakes but is not the headline.

## Operating Context

- Customers order online and receive delivery; there is no walk-in visit.
- Delivery covers one city. Open: which city, the delivery zone and the WhatsApp order number (placeholders on the site until supplied).
- Pricing (confirmed 22 Dec 2026): the site shows the WhatsApp price list as **estimates**, tagged "Estimated". Chart of size (½ kg to 4 kg) by flavour, with ranges where the list gives a size twice and "Ask us" where it gives no price; plus the list's own lines (chocolate overloaded 1 kg, fruit vanilla, cupcake box, combo). Every gallery design shows "Est. from" a price based on a size judged from its photo (`basis` in src/data/cakes.ts), and the order form shows a live estimate. Final price is confirmed on WhatsApp.
- Two order paths: instant checkout for fixed-menu items, and a request-then-quote flow for custom cakes.
- Open: lead time for custom cakes, delivery fees and slots, and how quotes are sent back (email, WhatsApp, phone).

## Capabilities and Constraints

- Ready-menu items have set products, sizes and prices, and are bought through checkout.
- Custom cakes are made to order and priced per request; they must not be presented as fixed-price cart items unless the bakery decides to.
- Terminology: "custom cake" for made-to-order work, "menu" for fixed items.
- Open: payment provider, currency, order notifications, and whether customers need accounts (assume guest checkout until decided).

## Brand Commitments

- Name: SAN Home Pastries, a women-owned home bakery in Vijayawada. Tagline (on the logo): "Delicious and quality at finest."
- Logo: the bakery's own round badge (a woman in an apron holding a basket of cakes, inside a wheat and olive wreath). Source: `brand/san-logo-original.png`; web sizes in `public/brand/`, cut to the circle. Use it as supplied; do not redraw or restyle it.
- Contact: WhatsApp +91 83095 12641, Instagram @san_home_pastries, sanhomepastries@gmail.com (all in `src/data/site.ts`).

## Evidence on Hand

Received (not yet copied into the repo):

- About 50 photos of real cakes: 43 photos and a video in `Downloads/WhatsApp Unknown 2026-12-22 at 10.44.08 AM.zip`, plus 8 attached in chat. They cover doll cakes, piped-flower buttercream, two-tier rose cakes, fruit drip cakes, number cakes, milestone cakes (60, 75), kids' themed cakes, and cupcake boxes. One photo is a group of people, not a cake: exclude it.
- A WhatsApp price list (19 Dec 2026). It shows flavours (chocolate, vanilla, fruit vanilla, chocolate overloaded), sizes from ½ kg to 4 kg, a 6-cupcake box (chocolate ₹400, vanilla ₹300) and a ½ kg cake + cupcakes combo (chocolate ₹1800, vanilla ₹1600). Some entries conflict with the photo captions (for example, 1½ kg vanilla is ₹2000 in the list but ₹2500 in a caption), so the bakery confirms the chart before launch.
- A handwritten price list (26 Dec 2026), which replaces the WhatsApp list where they overlap: 1 kg chocolate ₹1300 / vanilla ₹1100; 1½ kg ₹2000 / ₹1600; 2 kg ₹2600 / ₹2200; white & gold cake, 3 kg vanilla, ₹3500; cupcake box ₹300 vanilla / ₹400 chocolate; ½ kg cake + 6 cupcakes ₹1300 vanilla / ₹1600 chocolate. ½ kg, 3 kg and 4 kg chart rows, chocolate overloaded and fruit vanilla are still from the WhatsApp list.

Story: a short version written from confirmed facts only (women-owned, home kitchen in Vijayawada, made to order, the kinds of cakes shown, ordering on WhatsApp). Replace it with the bakery's own words when they send them; don't add names, dates or claims they haven't confirmed.

Not yet supplied: real customer reviews. The story section links to Instagram instead. Never invent reviews.

Do not make up cake photos, prices, reviews, ratings, order counts, awards or press.

## Product Principles

1. **The cakes lead.** Custom cake artistry is the reason to choose SAN Home Pastries. The bakery's real work should be the first thing people see and the strongest argument for ordering.
2. **The site has to build trust.** Customers never visit, so real photos, real reviews and the bakery's story have to replace the shop counter.
3. **Two clear paths.** Ordering from the menu and requesting a custom cake are different jobs. Each should be obvious and easy, and neither should get in the way of the other.
4. **Requests complete enough to act on.** The custom-cake form should collect what the bakery needs to quote (date, size or servings, design brief, reference images, delivery details) so fewer messages go back and forth.
5. **Only real content.** Prices, photos and reviews come from the bakery. Missing ones stay visible as placeholders.
