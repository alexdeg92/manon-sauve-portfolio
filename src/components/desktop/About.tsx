"use client";

import { useEffect, useState } from "react";
import { useSite } from "@/components/site/context";
import Reveal from "@/components/site/Reveal";
import { BIO_PARAGRAPHS, BIO_QUOTE } from "@/components/site/bio";

export default function About() {
  const { t } = useSite();
  const [photo, setPhoto] = useState("/manon-profile.jpg");

  // The admin can replace the portrait; fall back to the bundled one.
  useEffect(() => {
    fetch("/api/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d?.profile_photo) setPhoto(d.profile_photo);
      })
      .catch(() => {});
  }, []);

  return (
    <section id="apropos" className="px-14 pt-[150px]">
      <Reveal>
        <div className="grid grid-cols-[.8fr_1.2fr] items-start gap-20">
          <figure className="m-0 aspect-[4/5] overflow-hidden bg-m-sand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo}
              alt="Manon Sauvé"
              className="block h-full w-full object-cover object-center"
            />
          </figure>

          <div>
            <span className="text-[12px] uppercase tracking-[.2em] text-m-sage">
              {t("À propos", "About")}
            </span>
            <h2 className="m-0 mt-5 text-[56px] font-normal tracking-[-.03em]">Manon Sauvé</h2>

            {BIO_PARAGRAPHS.map((para, i) => (
              <p
                key={i}
                className={`max-w-[600px] font-editorial text-[20px] leading-[1.7] ${
                  i === 0 ? "mt-[26px] text-[#2E2C28]" : "mt-5 text-m-stone-deep"
                }`}
              >
                {t(para.fr, para.en)}
              </p>
            ))}

            <blockquote className="mt-7 max-w-[600px] border-l-2 border-m-sage pl-5 font-editorial text-[19px] italic leading-[1.6] text-m-sage">
              {t(BIO_QUOTE.fr, BIO_QUOTE.en)}
            </blockquote>

            <div className="mt-11 grid grid-cols-3 gap-5 border-t border-m-line pt-7">
              <Fact label={t("Atelier", "Studio")} value="Saint-Joseph-du-Lac, Québec" />
              <Fact
                label={t("Médium", "Medium")}
                value={t("Acrylique, encre, fusain", "Acrylic, ink, charcoal")}
              />
              <Fact
                label={t("Expédition", "Shipping")}
                value={t("Canada et États-Unis", "Canada and United States")}
              />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="text-[11px] uppercase tracking-[.16em] text-m-quiet">{label}</div>
      <div className="mt-2 text-[15px]">{value}</div>
    </div>
  );
}
