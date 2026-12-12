import { useMemo, useState } from "react";
import { SkyPlate } from "@/components/sky-plate";
import {
  Cloud,
  Cpu,
  FlaskConical,
  Moon,
  Radio,
  Telescope,
} from "lucide-react";

const NAV = [
  { href: "#about", label: "О проекте" },
  { href: "#method", label: "Методика" },
  { href: "#plan", label: "План" },
  { href: "#budget", label: "Смета" },
  { href: "/team", label: "Команда" },
];

const FACTORS = [
  { Icon: Cloud, title: "Погода", text: "Облачность и влажность меняют поглощение от ночи к ночи." },
  { Icon: Moon, title: "Засветка", text: "Фон города поднимает шум и режет предельную величину." },
  { Icon: Telescope, title: "Телескоп", text: "Малая апертура и цветная матрица задают потолок точности." },
  { Icon: Cpu, title: "Обработка", text: "Калибровка и выбор апертуры входят в итоговую погрешность." },
];

function curve(kind: "algol" | "wuma") {
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const p = i / 80;
    let y: number;
    if (kind === "algol") {
      const eclipse = (center: number, width: number, depth: number) => {
        const d = Math.min(Math.abs(p - center), Math.abs(p - center + 1), Math.abs(p - center - 1));
        const t = d / width;
        return t < 1 ? depth * Math.cos((t * Math.PI) / 2) ** 2 : 0;
      };
      const mag = 2.12 + eclipse(0, 0.12, 1.2) + eclipse(0.5, 0.1, 0.28);
      y = (mag - 2.05) / 1.4;
    } else {
      const mag = 9.2 + 0.55 * (0.5 + 0.5 * Math.cos(p * Math.PI * 4));
      y = (mag - 9.15) / 0.65;
    }
    const x = 8 + p * 284;
    const yy = 18 + Math.min(1, Math.max(0, y)) * 92;
    pts.push(`${x.toFixed(1)},${yy.toFixed(1)}`);
  }
  return pts.join(" ");
}

export function Landing() {
  const [star, setStar] = useState<"algol" | "wuma">("algol");
  const path = useMemo(() => curve(star), [star]);

  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="sticky top-0 z-30 border-b border-line/70 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-wide">
            <Telescope className="size-5 text-cyan" aria-hidden />
            <span>Фотометрия · Курган</span>
          </a>
          <nav className="hidden items-center gap-1 sm:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm text-muted hover:bg-surface hover:text-fg"
              >
                {item.label}
              </a>
            ))}
            <a
              href="https://www.aavso.org"
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-3 py-2 text-sm text-cyan hover:bg-surface"
            >
              AAVSO
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden">
          <img
            src="/media/hero.jpg"
            alt="Малый телескоп на снегу под зимним звёздным небом"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bg/40 via-bg/55 to-bg" />
          <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:pt-24">
            <p className="kicker mb-5 text-cyan">
              Космические технологии
            </p>
            <h1 className="grad-text max-w-4xl text-4xl font-semibold tracking-tight sm:text-6xl">
              Дифференциальная фотометрия переменных звёзд
            </h1>
            <p className="mt-5 max-w-xl text-lg text-fg/90">
              Прозрачность атмосферы Курганской области на малом автоматизированном телескопе. Национальный проект «Космос».
            </p>
            <p className="mt-4 text-sm text-muted">
              Матвей Пугачев Михайлович · Гимназия №31, г. Курган
              <br />
              Хабаров Сергей Владимирович, учитель информатики
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {NAV.map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={
                    i === 0
                      ? "grad-btn rounded-full px-5 py-3 text-sm font-semibold"
                      : "rounded-full border border-line bg-bg/40 px-5 py-3 text-sm font-semibold text-fg backdrop-blur"
                  }
                >
                  {item.label}
                </a>
              ))}
            </div>
            <dl className="mt-14 grid max-w-3xl grid-cols-3 gap-px overflow-hidden rounded-card border border-line bg-line">
              {[
                ["≥ 8", "ночей"],
                ["≥ 5 ч", "серия"],
                ["3", "звезды"],
              ].map(([n, l]) => (
                <div key={l} className="bg-bg/75 px-4 py-4 backdrop-blur">
                  <dt className="grad-num font-display text-2xl font-semibold sm:text-3xl">{n}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-widest text-muted">{l}</dd>
                </div>
              ))}
            </dl>
            <div className="grad-line mt-8 max-w-xs" />
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16">
          <p className="kicker text-gold">Проблема</p>
          <h2 className="mt-2 max-w-3xl text-3xl font-semibold">Можно ли доверять фотометрии малого телескопа?</h2>
          <p className="mt-4 max-w-3xl text-muted">
            Для апертуры около 50 мм реальная точность заранее неизвестна. Холод, городская засветка, прозрачность зимней атмосферы и особенности цветной матрицы меняют результат.
          </p>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <figure className="overflow-hidden rounded-card panel">
              <video
                className="aspect-video w-full object-cover"
                src="/media/slew.mp4"
                poster="/media/hero.jpg"
                autoPlay
                muted
                loop
                playsInline
              />
              <figcaption className="px-5 py-4 text-sm text-muted">
                Съёмка серии: телескоп ведёт поле, пока звёзды проходят минимум.
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-card panel">
              <img src="/media/glow.jpg" alt="Городская засветка слева и тёмное небо справа" className="aspect-video w-full object-cover" />
              <figcaption className="px-5 py-4 text-sm text-muted">
                Засветка снижает контраст, ухудшает точность яркости и растит неопределённость.
              </figcaption>
            </figure>
          </div>
          <ul className="mt-4 grid gap-3 sm:grid-cols-3">
            {[
              "Снижается контраст между звёздами и фоном",
              "Хуже определяется яркость",
              "Растёт погрешность измерений",
            ].map((t) => (
              <li key={t} className="rounded-card panel px-4 py-4 text-sm">
                {t}
              </li>
            ))}
          </ul>
        </section>

        <section className="border-y border-line bg-bg-2">
          <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-3">
            <article>
              <Moon className="size-6 text-cyan" aria-hidden />
              <h3 className="mt-3 text-xl font-semibold">Почему звёзды</h3>
              <p className="mt-2 text-sm text-muted">
                Их яркость меняется. Кривые блеска дают периоды и особенности. Нужны регулярные и долгие ряды, а не разовые кадры.
              </p>
            </article>
            <article>
              <Radio className="size-6 text-violet" aria-hidden />
              <h3 className="mt-3 text-xl font-semibold">Связь с AAVSO</h3>
              <p className="mt-2 text-sm text-muted">
                Цель — не просто снять небо, а получить проверяемые измерения, которые можно сверить и при необходимости передать в международную базу.
              </p>
            </article>
            <article>
              <FlaskConical className="size-6 text-gold" aria-hidden />
              <h3 className="mt-3 text-xl font-semibold">Ценность данных</h3>
              <p className="mt-2 text-sm text-muted">
                Оценка точности покажет, полезны ли кадры любительской станции для анализа. От кружка — к воспроизводимой методике.
              </p>
            </article>
          </div>
        </section>

        <SkyPlate />

        <section className="mx-auto max-w-6xl px-4 py-16">
          <p className="kicker text-cyan">Цель</p>
          <h2 className="mt-2 text-3xl font-semibold">Что именно измеряем</h2>
          <p className="mt-4 max-w-3xl text-muted">
            Определить точность автоматизированного малого телескопа в условиях Курганской области, получить кривые блеска затменных переменных, измерить коэффициент атмосферного поглощения и собрать открытый набор: данные, методику, код и отчёты в формате AAVSO.
          </p>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="rounded-card panel p-6">
              <h3 className="text-lg font-semibold text-gold">Что будет получено</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li>Не менее 3 переменных звёзд за не менее чем 8 ночей.</li>
                <li>Внутриночная и межночная погрешность, предельная звёздная величина.</li>
                <li>Зимний коэффициент поглощения и его разброс между ночами.</li>
                <li>Кривые блеска и моменты минимумов.</li>
                <li>Открытый архив, код на Python, отчёты AAVSO.</li>
              </ul>
            </div>
            <div className="rounded-card panel p-6">
              <h3 className="text-lg font-semibold text-gold">Для кого</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li>Любители и кружки — какие задачи решает недорогой телескоп.</li>
                <li>Наблюдатели — цифры по местной атмосфере.</li>
                <li>Экспериментаторы — повторяемая методика.</li>
                <li>Педагоги — готовый учебный контур от кадра до отчёта.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="method" className="scroll-mt-20 border-t border-line bg-bg-2">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <p className="kicker text-violet">Методика</p>
            <h2 className="mt-2 text-3xl font-semibold">Как измеряется блеск</h2>
            <p className="mt-4 max-w-3xl text-muted">
              Атмосфера меняет блеск всех звёзд в кадре, поэтому переменную сравнивают с соседями. Разброс контрольной звезды равен погрешности.
            </p>
            <div className="mt-8 grid gap-4 lg:grid-cols-5">
              <figure className="overflow-hidden rounded-card panel lg:col-span-3">
                <img src="/media/field.jpg" alt="Звёздное поле с яркой переменной в центре" className="aspect-video w-full object-cover" />
                <figcaption className="grid gap-2 px-5 py-4 text-sm sm:grid-cols-3">
                  <span>
                    <b className="text-gold">V</b> — переменная
                  </span>
                  <span>
                    <b className="text-cyan">C</b> — сравнения
                  </span>
                  <span>
                    <b className="text-fg">K</b> — контрольная
                  </span>
                </figcaption>
              </figure>
              <ol className="space-y-3 lg:col-span-2">
                {[
                  ["1", "Поле", "Переменная, сравнения и контрольная в одном кадре."],
                  ["2", "Серия", "Непрерывно, через весь минимум, не короче 5 часов."],
                  ["3", "Условия", "UTC, высота, экспозиция, погода, фон неба."],
                  ["4", "Повтор", "Разные ночи — межночная погрешность. Не меньше 8 ночей и 3 звёзд."],
                ].map(([n, t, d]) => (
                  <li key={n} className="rounded-card panel px-4 py-3">
                    <p className="text-sm font-semibold">
                      <span className="mr-2 text-cyan">{n}</span>
                      {t}
                    </p>
                    <p className="mt-1 text-sm text-muted">{d}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <div className="rounded-card panel p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold">Кривая блеска</h3>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setStar("algol")}
                      className={`rounded-full px-3 py-2 text-sm ${star === "algol" ? "grad-btn" : "bg-bg text-muted"}`}
                    >
                      Алголь
                    </button>
                    <button
                      type="button"
                      onClick={() => setStar("wuma")}
                      className={`rounded-full px-3 py-2 text-sm ${star === "wuma" ? "grad-btn" : "bg-bg text-muted"}`}
                    >
                      W Большой Медведицы
                    </button>
                  </div>
                </div>
                <p className="mt-2 text-sm text-muted">
                  {star === "algol"
                    ? "Затменная: глубокий главный минимум и слабый вторичный. Ярче — выше на графике."
                    : "Контактная двойная: блеск меняется плавно на всём периоде."}
                </p>
                <svg viewBox="0 0 300 130" className="mt-3 h-44 w-full" role="img" aria-label="Схематическая кривая блеска">
                  <line x1="8" y1="112" x2="292" y2="112" className="stroke-line" />
                  <polyline
                    key={star}
                    fill="none"
                    className="curve-stroke stroke-cyan"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    pathLength={1}
                    points={path}
                  />
                </svg>
                <p className="text-xs text-muted">Схема по форме кривых из Цесевича (1973), не измерения проекта.</p>
              </div>

              <div className="overflow-hidden rounded-card panel">
                <video
                  className="aspect-video w-full object-cover"
                  src="/media/eclipse.mp4"
                  poster="/media/field.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                />
                <div className="px-5 py-4">
                  <h3 className="text-lg font-semibold">Затмение в кадре</h3>
                  <p className="mt-2 text-sm text-muted">
                    Переменная тускнеет, когда одна звезда закрывает другую. Соседние звёзды сравнения остаются опорой дифференциальной фотометрии.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              <div className="rounded-card panel p-5">
                <h3 className="text-lg font-semibold">Метод Бугера</h3>
                <p className="mt-2 text-sm text-muted">
                  Каталожные звёзды снимают на разных высотах. Наклон зависимости даёт коэффициент поглощения k. Его сопоставляют с облачностью, температурой, влажностью, фазой Луны и фоном неба.
                </p>
                <svg viewBox="0 0 280 140" className="mt-4 h-36 w-full" role="img" aria-label="Прямая метода Бугера">
                  <line x1="28" y1="12" x2="28" y2="118" className="stroke-line" />
                  <line x1="28" y1="118" x2="260" y2="118" className="stroke-line" />
                  <line x1="40" y1="100" x2="240" y2="28" className="stroke-gold" strokeWidth="2" />
                  {[
                    [70, 88],
                    [110, 72],
                    [160, 54],
                    [210, 38],
                  ].map(([x, y]) => (
                    <circle key={`${x}-${y}`} cx={x} cy={y} r="4" className="fill-cyan" />
                  ))}
                </svg>
              </div>
              <div className="rounded-card panel p-5">
                <h3 className="text-lg font-semibold">Конвейер</h3>
                <ol className="mt-4 space-y-3 text-sm">
                  {[
                    ["Калибровка", "Siril — обработка исходных кадров"],
                    ["Фотометрия", "Python, Astropy, Photutils — апертуры"],
                    ["Кривая", "Блеск V относительно сравнений и погрешности"],
                    ["Выгрузка", "CSV и AAVSO Extended File"],
                  ].map(([t, d], i) => (
                    <li key={t} className="flex gap-3">
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-violet-dim text-xs font-semibold text-violet">
                        {i + 1}
                      </span>
                      <span>
                        <span className="font-semibold">{t}. </span>
                        <span className="text-muted">{d}</span>
                      </span>
                    </li>
                  ))}
                </ol>
                <p className="mt-4 text-sm text-muted">
                  Контроль: разброс контрольной, перепроверка в AstroImageJ, сравнение с каталогами.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16">
          <h2 className="text-3xl font-semibold">Что влияет на результат</h2>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {FACTORS.map(({ Icon, title, text }) => (
              <article key={title} className="rounded-card panel p-5">
                <Icon className="size-5 text-cyan" aria-hidden />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-muted">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-sm text-gold">Выводы о прозрачности относятся к зимнему периоду наблюдений.</p>
        </section>

        <section id="plan" className="scroll-mt-20 border-t border-line bg-bg-2">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <h2 className="text-3xl font-semibold">План: январь — март</h2>
            <ol className="mt-8 grid gap-4 md:grid-cols-4">
              {[
                ["1–15 января", "Подготовка", "Фотометрия, AAVSO, отбор звёзд, настройка станции. Итог: программа и методика."],
                ["16–31 января", "Наблюдения", "Серии, поля для поглощения, учебные объекты. Не меньше 4 ночей. База с метаданными."],
                ["1–14 февраля", "Обработка", "Калибровка, кривые, k. Не меньше 8 ночей суммарно. Первые оценки точности."],
                ["15–28 февраля", "Итоги", "Резервные ночи, отчёты, архив и открытый код. Точность в числах."],
              ].map(([when, title, text], i) => (
                <li key={when} className="rounded-card panel p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-cyan">0{i + 1}</p>
                  <p className="mt-2 text-sm text-gold">{when}</p>
                  <h3 className="mt-1 font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-muted">{text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-muted">
              Март — дополнительные наблюдения после основной реализации, если погода съест резерв.
            </p>
          </div>
        </section>

        <section id="budget" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 py-16">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="kicker text-gold">Смета</p>
                <h2 className="mt-2 text-3xl font-semibold">Оборудование станции</h2>
              </div>
              <p className="text-sm text-muted">Запрашиваемое финансирование: 100 000 ₽</p>
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="overflow-hidden rounded-card border border-line">
                <img
                  src="/media/scope.jpg"
                  alt="Компактный роботизированный телескоп на штативе"
                  className="aspect-square w-full object-cover sm:aspect-video"
                />
              </div>
              <div className="rounded-card panel">
                <ul>
                  {[
                    ["Телескоп ZWO Seestar S50 Pro", "70 000 ₽"],
                    ["Портативная электростанция 80 А·ч", "15 000 ₽"],
                    ["Raspberry Pi 3", "5 000 ₽"],
                    ["SSD 512 ГБ", "7 000 ₽"],
                    ["Корпус для SSD", "1 000 ₽"],
                    ["SD-карта 64 ГБ", "2 000 ₽"],
                    ["Теплоотражающая подложка", "1 000 ₽"],
                    ["Пошлина на ввоз телескопа", "10 000 ₽"],
                  ].map(([name, price]) => (
                    <li
                      key={name}
                      className="flex items-baseline justify-between gap-4 border-b border-line px-5 py-3 text-sm last:border-0"
                    >
                      <span>{name}</span>
                      <span className="shrink-0 font-semibold text-cyan">{price}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-baseline justify-between bg-bg px-5 py-4">
                  <span className="font-semibold text-gold">Итого</span>
                  <span className="text-2xl font-semibold">111 000 ₽</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            Матвей Пугачев Михайлович и Хабаров Сергей Владимирович
            <br />
            Гимназия №31, г. Курган
          </p>
          <p>AAVSO · нацпроект «Космос» · центр «Созвездие»</p>
        </div>
      </footer>
    </div>
  );
}
