import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/team")({ component: Team });

const PEOPLE = [
  {
    id: "pugachev",
    name: "Пугачев Матвей Михайлович",
    role: "Автор проекта · ученик",
    born: "18.01.2009 · 17 лет",
    about:
      "Изучаю физику, химию, биологию и информатику как одну картину мира. Идеи довожу до устройств: от водородной горелки до установки по переработке пластика.",
    facts: [
      "МБОУ «Гимназия №31», среднее общее образование, с 2016 года",
      "Финалист просветительского проекта «Ледокол знаний»",
      "Полуфиналист конкурса «Научная вселенная»",
      "Призёр (2025) и победитель (2026) регионального этапа ВсОШ по технологии",
      "Двукратный призёр «Больших вызовов»",
      "Победитель олимпиады «Синтез будущего»",
      "Участник Всемирного фестиваля молодёжи 2025",
      "Участник программы «Росатома» по принципам работы АЭС",
      "Грант на переработку пластиковых отходов, 2025",
      "Стипендиат Главы города Кургана",
    ],
    contacts: [
      ["Почта", "mailto:mr.thpoint@mail.ru", "mr.thpoint@mail.ru"],
      ["ВКонтакте", "https://vk.com/thpointt", "thpointt"],
    ],
  },
  {
    id: "khabarov",
    name: "Хабаров Сергей Владимирович",
    role: "Учитель информатики · руководитель",
    born: "МБОУ «Гимназия №31», г. Курган",
    about:
      "Ведёт проект по фотометрии и готовит школьников к олимпиадам по информатике. Благодарности МФТИ и администрации Кургана — за работу с одарёнными детьми.",
    facts: [
      "Благодарность ректора МФТИ, октябрь 2023: сообщество «Учителя физтеха»",
      "Благодарность Департамента социальной политики Кургана, 2025: призёр II места муниципального этапа ВсОШ по информатике",
      "Сертификат АНО «Центр знаний „Малыш“», 09.10.2026: «Педагогика будущего: внедрение современных технологий в образовательный процесс»",
    ],
    contacts: [],
  },
  {
    id: "muratov",
    name: "Муратов Богдан",
    role: "Ученик · программирование и данные",
    born: "10.07.2009 · 17 лет · Курган",
    about:
      "10 класс, физико-математический профиль. Лицей Академии Яндекса: Python, промышленное программирование и анализ данных. Умеет работать и в команде, и сам.",
    facts: [
      "МБОУ «Гимназия №31», с 2017 года",
      "Основы программирования на Python, Лицей Яндекса, 2023–2024, диплом с отличием",
      "Основы промышленного программирования на Python, 2024–2025, диплом с отличием",
      "Анализ данных, Лицей Яндекса, с 2025 года",
      "Победитель открытого конкурса Яндекс Лицея, 2025, 1 место",
    ],
    contacts: [
      ["Почта", "mailto:muratovbagdan@yandex.ru", "muratovbagdan@yandex.ru"],
      ["Telegram", "https://t.me/bogdasarian", "@bogdasarian"],
      ["ВКонтакте", "https://vk.com/mur2009", "vk.com/mur2009"],
      ["GitHub", "https://github.com/HappyGod2020", "github.com/HappyGod2020"],
      ["Портфолио", "https://disk.yandex.ru/d/8D2XJN3BYryhXQ", "Яндекс Диск"],
    ],
  },
];

function Team() {
  return (
    <div className="min-h-screen bg-bg text-fg">
      <header className="sticky top-0 z-30 border-b border-line/70 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="text-sm font-semibold">
            Фотометрия · Курган
          </Link>
          <nav className="flex items-center gap-1">
            <Link to="/" className="rounded-full px-3 py-2 text-sm text-muted hover:bg-surface hover:text-fg">
              Проект
            </Link>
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
      <main className="mx-auto max-w-6xl px-4 py-14">
        <p className="kicker text-cyan">Команда</p>
        <h1 className="grad-text mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl">Три человека, одна станция</h1>
        <p className="mt-4 max-w-2xl text-muted">
          Автор наблюдений, учитель информатики и программист. Резюме собраны из материалов, которые команда передала к проекту.
        </p>
        <div className="mt-10 space-y-6">
          {PEOPLE.map((person) => (
            <article key={person.id} id={person.id} className="rounded-card panel p-6 sm:p-8">
              <p className="text-sm text-gold">{person.role}</p>
              <h2 className="mt-1 text-2xl font-semibold">{person.name}</h2>
              <p className="mt-1 text-sm text-muted">{person.born}</p>
              <p className="mt-4 max-w-3xl text-sm text-muted">{person.about}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {person.facts.map((fact) => (
                  <li key={fact} className="border-l-2 border-cyan pl-3">
                    {fact}
                  </li>
                ))}
              </ul>
              {person.contacts.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {person.contacts.map(([label, href, text]) => (
                    <li key={label}>
                      <a
                        href={href}
                        target={href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="inline-flex rounded-full border border-line px-3 py-2 text-sm text-cyan hover:bg-bg"
                      >
                        {label}: {text}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
