import { useTranslations } from "next-intl";
import Image from "next/image";

export default function AboutPage() {
  const t = useTranslations("about");
  const advantages = t.raw("advantages") as string[];

  return (
    <main className="min-h-screen bg-ivory-50">
      {/* 1. HERO SECTION - Fokus ke Kolam Renang & View Gunung */}
      <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
        <Image
          src="/images/pool.jpg" // Gambar kolam renang dengan latar gunung
          alt="Aliyana Pool View"
          fill
          priority
          className="object-cover scale-105"
        />
        {/* Gradient overlay yang lebih halus untuk menyatukan gambar dengan konten bawah */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/60 via-charcoal-900/20 to-ivory-50" />

        <div className="container-content relative z-10 text-center">
          <span className="mb-6 inline-block text-sm font-bold uppercase tracking-[0.5em] text-brass-300">
            {t("subtitle")}
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl !text-white leading-tight drop-shadow-lg">
            {t("title")}
          </h1>
          <div className="mt-12 flex justify-center">
            <div className="h-24 w-px bg-gradient-to-b from-brass-500 to-transparent" />
          </div>
        </div>
      </section>

      {/* 2. CERITA KAMI - Fokus ke Arsitektur Resort */}
      <section className="py-24 lg:py-32">
        <div className="container-content">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div className="relative">
              {/* Gambar Utama: Arsitektur Resort Aliyana */}
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg shadow-2xl">
                <Image
                  src="/images/resto.jpeg"
                  alt="Aliyana Resort Heritage"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Gambar Floating: Detail Kolam Renang/Resto */}
              <div className="absolute -bottom-10 -right-10 hidden h-64 w-48 overflow-hidden rounded-lg border-8 border-ivory-50 shadow-xl lg:block">
                <Image
                  src="/images/pool-side.jpg"
                  alt="Poolside Aliyana"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:pl-12">
              <h2 className="mb-8 font-display text-4xl md:text-5xl text-charcoal-900 leading-tight">
                {t("storyTitle")}
              </h2>
              <div className="prose-aliyana space-y-6 text-lg leading-relaxed text-charcoal-700">
                {/* Dropcap untuk kesan klasik */}
                <p className="first-letter:text-5xl first-letter:font-display first-letter:text-brass-600 first-letter:mr-3 first-letter:float-left">
                  {t("story")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISI & MISI - Tetap Elegan */}
      <section className="relative py-24">
        <div className="absolute inset-0 h-1/2 bg-charcoal-900" />
        <div className="container-content relative">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="group relative overflow-hidden bg-white p-12 shadow-xl transition-transform hover:-translate-y-2">
              <div className="absolute top-0 left-0 h-1 w-full bg-brass-500 transition-all group-hover:h-2" />
              <span className="mb-6 block font-display text-5xl text-brass-200/50">
                01
              </span>
              <h3 className="mb-6 font-display text-3xl text-charcoal-900">
                {t("visionTitle")}
              </h3>
              <p className="text-lg leading-relaxed text-charcoal-600 italic">
                "{t("vision")}"
              </p>
            </div>

            <div className="group relative overflow-hidden bg-white p-12 shadow-xl transition-transform hover:-translate-y-2 md:mt-12">
              <div className="absolute top-0 left-0 h-1 w-full bg-cinnamon-500 transition-all group-hover:h-2" />
              <span className="mb-6 block font-display text-5xl text-cinnamon-100">
                02
              </span>
              <h3 className="mb-6 font-display text-3xl text-charcoal-900">
                {t("missionTitle")}
              </h3>
              <p className="text-lg leading-relaxed text-charcoal-600">
                {t("mission")}
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
