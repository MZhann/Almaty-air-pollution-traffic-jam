"use client";

import { useState } from "react";

export function InfoBrochure() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="absolute left-1/2 top-4 z-10 flex -translate-x-1/2 flex-col items-center">
      {/* Trigger bar */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-full border border-slate-200/90 bg-white/95 px-5 py-2.5 shadow-lg backdrop-blur-sm transition-all hover:bg-white hover:shadow-xl"
      >
        <span className="text-sm font-medium text-slate-700">Больше информации</span>
        <svg
          className={`h-4 w-4 text-slate-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {/* Expanded panel */}
      {isOpen && (
        <div className="absolute left-1/2 top-12 w-[50vw] min-w-[320px] max-w-[560px] -translate-x-1/2 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-2xl backdrop-blur-sm">
          <div className="flex h-[80vh] flex-col">
            <div className="shrink-0 border-b border-slate-100 px-5 py-3">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold text-slate-800">О проекте: воздух и пробки в Алматы</h2>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                  aria-label="Свернуть"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 15l6 6 6-6" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <div className="space-y-8">
                {/* Section 1: Air pollution & PM2.5 */}
                <section>
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100">
                      <svg className="h-5 w-5 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800">Загрязнение воздуха и PM2.5</h3>
                  </div>
                  <div className="space-y-2 text-sm leading-relaxed text-slate-600">
                    <p>
                      <strong className="text-slate-700">Загрязнение воздуха</strong> — это попадание в атмосферу вредных веществ, которые угрожают здоровью людей и экологии. Основные источники: транспорт, промышленность, отопление зданий и пыль.
                    </p>
                    <p>
                      <strong className="text-slate-700">PM2.5</strong> — это мелкодисперсные частицы диаметром меньше 2,5 микрометра. Они настолько малы, что легко проникают в лёгкие и кровь, вызывая болезни дыхательных путей, сердца и сосудов. Длительное воздействие PM2.5 повышает риск развития астмы, бронхита и даже рака лёгких.
                    </p>
                    <p>
                      Частицы PM2.5 образуются при сжигании топлива (автомобили, ТЭЦ, печи), при эрозии почвы и пыли. В Алматы основными источниками являются выбросы транспорта и отопление частного сектора.
                    </p>
                  </div>
                </section>

                {/* Section 2: Traffic jams */}
                <section>
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100">
                      <svg className="h-5 w-5 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M3 12h18M3 6h18M3 18h18" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800">Пробки в Алматы</h3>
                  </div>
                  <div className="space-y-2 text-sm leading-relaxed text-slate-600">
                    <p>
                      <strong className="text-slate-700">Пробки</strong> — это не только потеря времени. Длительное стояние в заторах увеличивает расход топлива и выбросы выхлопных газов. Чем дольше машины стоят с включённым двигателем, тем больше вредных веществ попадает в воздух.
                    </p>
                    <p>
                      <strong className="text-slate-700">Причины пробок в Алматы:</strong> быстрый рост числа автомобилей, узкие улицы в центре города, недостаток развязок и объездных маршрутов, стихийная парковка, а также климатические условия — зимой снег и гололёд замедляют движение.
                    </p>
                    <p>
                      Проблема усугубляется тем, что Алматы расположен в межгорной котловине, из-за чего загрязнённый воздух задерживается и накапливается, особенно в холодное время года.
                    </p>
                  </div>
                </section>

                {/* Section 3: Connection & project goal */}
                <section>
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100">
                      <svg className="h-5 w-5 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-semibold text-slate-800">Связь проблем и цель проекта</h3>
                  </div>
                  <div className="space-y-2 text-sm leading-relaxed text-slate-600">
                    <p>
                      <strong className="text-slate-700">Загрязнение воздуха и пробки тесно связаны:</strong> транспорт — один из главных источников PM2.5 и других вредных веществ. В часы пик концентрация выхлопов резко растёт. Изучать эти явления вместе важно, чтобы понимать, где и когда воздух наиболее загрязнён.
                    </p>
                    <p>
                      <strong className="text-slate-700">Цель проекта</strong> — помочь жителям Алматы лучше ориентироваться в ситуации с воздухом и дорогами. Карта показывает актуальные данные о качестве воздуха (PM2.5) и загруженности дорог, чтобы вы могли планировать маршруты, выбирать время для прогулок и принимать решения о необходимости маски или ограничении пребывания на улице.
                    </p>
                    <p className="rounded-lg bg-slate-50 px-3 py-2 text-slate-600">
                      Используйте переключатели «Показать загрязнение воздуха» и «Показать пробки», чтобы видеть актуальную картину по городу. Данные обновляются автоматически.
                    </p>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
