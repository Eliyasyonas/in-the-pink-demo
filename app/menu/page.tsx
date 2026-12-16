import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { ArrowRight, ArrowUpRight, WhatsAppIcon } from "@/components/Icons";
import { MENU_GROUPS, orderUrl, priceLabel } from "@/lib/menu";
import { WA } from "@/lib/site";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Coffee, matcha, signature drinks, smoothies, food and something sweet at the In The Pink cafe in Dubai Hills. Order on WhatsApp.",
};

export default function MenuPage() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <section className="menu-hero" aria-labelledby="menu-title">
          <div className="wrap menu-hero__inner">
            <div className="menu-hero__copy">
              <span className="eyebrow">In The Pink Cafe · Dubai Hills</span>
              <h1 id="menu-title">
                The <em>menu.</em>
              </h1>
              <p>
                Crafted drinks and wholesome plates. Tap Order and send it ahead on WhatsApp, or
                simply ask at the counter.
              </p>
            </div>
            <div className="menu-hero__media">
              <Image
                src="/images/door-nourish.jpg"
                alt="Matcha latte beside a bowl of granola and berries at In The Pink Cafe"
                fill
                priority
                sizes="(max-width: 859px) 100vw, 42vw"
                className="menu-hero__img"
              />
            </div>
          </div>
        </section>

        <nav className="menu-index" aria-label="Menu sections">
          <div className="wrap menu-index__inner">
            {MENU_GROUPS.map((group) => (
              <a key={group.id} href={`#${group.id}`}>
                {group.name}
              </a>
            ))}
          </div>
        </nav>

        <div className="menu-body">
          {MENU_GROUPS.map((group, groupIndex) => (
            <section
              key={group.id}
              id={group.id}
              className={`menu-group${groupIndex % 2 === 1 ? " menu-group--tint" : ""}`}
              aria-labelledby={`${group.id}-title`}
            >
              <div className="wrap">
                <header className="menu-group__head">
                  <span className="menu-group__num">{String(groupIndex + 1).padStart(2, "0")}</span>
                  <h2 id={`${group.id}-title`}>{group.name}</h2>
                  <span className="menu-group__rule" aria-hidden="true" />
                  <span className="menu-group__count">{group.items.length} items</span>
                </header>

                <ul className="menu-grid" role="list">
                  {group.items.map((item) => (
                    <li key={item.name} className="dish">
                      <div className="dish__media">
                        {item.image ? (
                          <Image
                            src={`/images/menu/${item.image}`}
                            alt={`${item.name} at In The Pink Cafe`}
                            fill
                            sizes="(max-width: 599px) 92vw, (max-width: 1023px) 45vw, (max-width: 1279px) 30vw, 290px"
                            className="dish__img"
                          />
                        ) : (
                          <div
                            className="dish__ph"
                            role="img"
                            aria-label={`${item.name} — photo coming soon`}
                          >
                            <span aria-hidden="true">{item.name.charAt(0)}</span>
                          </div>
                        )}
                      </div>

                      <div className="dish__body">
                        <div className="dish__row">
                          <h3 className="dish__name">{item.name}</h3>
                          <span
                            className={`dish__price${item.price ? "" : " dish__price--ask"}`}
                          >
                            {priceLabel(item)}
                          </span>
                        </div>
                        <a
                          href={orderUrl(item)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary dish__order"
                          aria-label={`Order ${item.name} on WhatsApp`}
                        >
                          Order
                          <ArrowUpRight />
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))}

          <p className="menu-note wrap">
            Prices in AED, as shown on the In The Pink cafe menu. Items with &ldquo;Ask us&rdquo; are
            priced at the counter.
          </p>
        </div>

        <section className="closing-band theme-blush" aria-labelledby="menu-next-title">
          <div className="wrap closing-band__inner">
            <div>
              <span className="eyebrow">In The Pink Cafe</span>
              <h2 id="menu-next-title">
                See you at the <em>counter.</em>
              </h2>
            </div>
            <div className="closing-band__copy">
              <p>
                Walk-ins welcome. Or send your order ahead on WhatsApp and we&rsquo;ll have it
                waiting.
              </p>
              <div className="closing-band__actions">
                <a
                  href={WA.cafe}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Order on WhatsApp
                  <WhatsAppIcon />
                </a>
                <Link href="/cafe" className="text-link">
                  More about the cafe
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
