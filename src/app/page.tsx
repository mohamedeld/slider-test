import ImageSlider from "@/components/ImageSlider";
import { PropertyOverlay } from "@/components/PropertyOverlay";
const UNSPLASH_PARAMS = "?auto=format&fit=crop&w=1400&q=80";

const ayannOlayaImages = [
  {
    src: `https://images.unsplash.com/photo-1600585154340-be6161a56a0c${UNSPLASH_PARAMS}`,
    alt: "Ayanna Olaya - Exterior view",
  },
  {
    src: `https://images.unsplash.com/photo-1613490493576-7fde63acd811${UNSPLASH_PARAMS}`,
    alt: "Ayanna Olaya - Living area",
  },
  {
    src: `https://images.unsplash.com/photo-1600607687920-4e2a09cf159d${UNSPLASH_PARAMS}`,
    alt: "Ayanna Olaya - Kitchen",
  },
  {
    src: `https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3${UNSPLASH_PARAMS}`,
    alt: "Ayanna Olaya - Master bedroom",
  },
  {
    src: `https://images.unsplash.com/photo-1522708323590-d24dbb6b0267${UNSPLASH_PARAMS}`,
    alt: "Ayanna Olaya - Bathroom",
  },
  {
    src: `https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde${UNSPLASH_PARAMS}`,
    alt: "Ayanna Olaya - Pool",
  },
  {
    src: `https://images.unsplash.com/photo-1571939228382-b2f2b585ce15${UNSPLASH_PARAMS}`,
    alt: "Ayanna Olaya - Garden",
  },
  {
    src: `https://images.unsplash.com/photo-1512917774080-9991f1c4c750${UNSPLASH_PARAMS}`,
    alt: "Ayanna Olaya - Rooftop",
  },
];

const palaceVillaImages = [
  {
    src: `https://images.unsplash.com/photo-1580587771525-78b9dba3b914${UNSPLASH_PARAMS}`,
    alt: "Palace Villa - Front",
  },
  {
    src: `https://images.unsplash.com/photo-1564013799919-ab600027ffc6${UNSPLASH_PARAMS}`,
    alt: "Palace Villa - Side",
  },
  {
    src: `https://images.unsplash.com/photo-1558618666-fcd25c85cd64${UNSPLASH_PARAMS}`,
    alt: "Palace Villa - Back",
  },
];

const greenParkImages = [
  {
    src: `https://images.unsplash.com/photo-1574362848149-11496d93a7c7${UNSPLASH_PARAMS}`,
    alt: "Green Park - Exterior",
  },
  {
    src: `https://images.unsplash.com/photo-1600210492493-0946911123ea${UNSPLASH_PARAMS}`,
    alt: "Green Park - Interior",
  },
  {
    src: `https://images.unsplash.com/photo-1585128792020-803d29415281${UNSPLASH_PARAMS}`,
    alt: "Green Park - Amenities",
  },
  {
    src: `https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6${UNSPLASH_PARAMS}`,
    alt: "Green Park - Lobby",
  },
  {
    src: `https://images.unsplash.com/photo-1574079781465-f3e1e3f1e1e1${UNSPLASH_PARAMS}`,
    alt: "Green Park - Gym",
  },
  {
    src: `https://images.unsplash.com/photo-1540518614846-7eded433c457${UNSPLASH_PARAMS}`,
    alt: "Green Park - Bedroom",
  },
];

export default function CommunityPage() {
  return (
    <main className="min-h-screen bg-[#f5f5f5] pb-20">
      <div className="mx-auto max-w-6xl px-4 pt-10">
        {/* Property cards */}
        <div className="flex flex-col gap-6">
          {/* Card 1 — 8 images (tests dot windowing thoroughly) */}
          <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-100">
            <ImageSlider
              images={ayannOlayaImages}
              maxDots={5}
              aspectRatio="aspect-[16/7]"
              overlayContent={
                <PropertyOverlay
                  title="Ayanna Olaya"
                  developer="Motoon Real Estate"
                  location="Al Olaya Dist., Riyadh"
                  tags={["Move in now", "Renting"]}
                />
              }
            />
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                  Starting from
                </p>
                <p className="text-2xl font-extrabold text-zinc-900">
                  SAR 6,500
                  <span className="text-sm font-normal text-zinc-500">/mo</span>
                </p>
              </div>
              <div className="flex gap-2">
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
                  3 – 5 BR
                </span>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
                  Villa
                </span>
              </div>
            </div>
          </article>

          {/* Card 2 — 3 images */}
          <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-100">
            <ImageSlider
              images={palaceVillaImages}
              maxDots={5}
              aspectRatio="aspect-[16/7]"
              overlayContent={
                <PropertyOverlay
                  title="Palace Villas"
                  developer="Dar Al Arkan"
                  location="Al Malqa, Riyadh"
                  tags={["For Sale"]}
                />
              }
            />
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                  Price
                </p>
                <p className="text-2xl font-extrabold text-zinc-900">
                  SAR 2.4M
                </p>
              </div>
              <div className="flex gap-2">
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
                  5 – 7 BR
                </span>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
                  Villa
                </span>
              </div>
            </div>
          </article>

          {/* Card 3 — 6 images */}
          <article className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-100">
            <ImageSlider
              images={greenParkImages}
              maxDots={5}
              autoPlay={4000}
              aspectRatio="aspect-[16/7]"
              overlayContent={
                <PropertyOverlay
                  title="Green Park Residences"
                  developer="Saudi Real Estate Co."
                  location="Al Nakheel, Riyadh"
                  tags={["Off Plan", "Auto-play on"]}
                />
              }
            />
            <div className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-zinc-400">
                  Starting from
                </p>
                <p className="text-2xl font-extrabold text-zinc-900">
                  SAR 1.1M
                </p>
              </div>
              <div className="flex gap-2">
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
                  1 – 3 BR
                </span>
                <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700">
                  Apartment
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
