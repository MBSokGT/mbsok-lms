import { useEffect, useRef, useState } from "react";
import "./App.css";
import CourseExamples from "./CourseExamples.jsx";

const steps = [
  {
    title: "Подготовьте уроки",
    description: "Соберите материалы курса и определите порядок занятий.",
  },
  {
    title: "Опубликуйте курс",
    description: "Разместите подготовленные уроки в LMS.",
  },
  {
    title: "Откройте доступ",
    description: "Предоставьте доступ к курсу своим ученикам.",
  },
];

const questions = [
  {
    question: "Кому подходит эта LMS?",
    answer:
      "MBSok LMS подходит онлайн-школам, командам корпоративного обучения и индивидуальным авторам курсов. Платформа помогает организовать обучение с заботой об учащихся и преподавателях.",
  },
  {
    question: "Что можно опубликовать на платформе?",
    answer:
      "SCORM-курсы, лонгриды, файлы, фотографии, таблицы и базы знаний. Для живых занятий в MBSok LMS есть встроенная платформа для вебинаров.",
  },
  {
    question: "Кто решает, какие ученики получат доступ?",
    answer:
      "Доступом управляет автор курса, команда онлайн-школы или команда корпоративного обучения.",
  },
  {
    question: "Что произойдёт после заполнения формы?",
    answer:
      "Браузер проверит формат email и покажет подтверждение на странице. Данные никуда не отправляются.",
  },
];

const materialFormats = [
  {
    title: "SCORM-курсы",
    description: "Готовые интерактивные курсы в формате SCORM.",
    mark: "SCORM",
  },
  {
    title: "Лонгриды",
    description:
      "Тексты и иллюстрации для последовательного погружения в тему.",
    mark: "Aa",
  },
  {
    title: "Встроенные вебинары",
    description: "Живые занятия на встроенной платформе для вебинаров.",
    mark: "LIVE",
  },
  {
    title: "Файлы",
    description: "Документы и дополнительные материалы к занятиям.",
    mark: "DOC",
  },
  {
    title: "Фото",
    description:
      "Фотографии и иллюстрации, которые помогают объяснить сложное.",
    mark: "IMG",
  },
  {
    title: "Таблицы",
    description: "Данные, примеры расчётов и рабочие материалы для практики.",
    mark: "GRID",
  },
  {
    title: "Базы знаний",
    description: "Справочные материалы, к которым удобно возвращаться.",
    mark: "WIKI",
  },
];

function LearningMaterials() {
  return (
    <section className="section materials" aria-labelledby="materials-title">
      <div className="container materials-layout reveal">
        <div className="materials-intro">
          <span className="eyebrow">Форматы обучения</span>
          <h2 id="materials-title">
            У знаний
            <br />
            много форм.
          </h2>
          <p>
            Соберите в MBSok LMS материалы для самостоятельной работы, живых
            занятий и ежедневной практики.
          </p>
          <a className="materials-link" href="#course-example">
            Посмотреть пример курса <span aria-hidden="true">↗</span>
          </a>
        </div>
        <dl className="materials-list">
          {materialFormats.map(({ title, description, mark }) => (
            <div className="material-item" key={title}>
              <dt>
                <span className="material-mark" aria-hidden="true">
                  {mark}
                </span>
                <span>{title}</span>
              </dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Logo() {
  return (
    <a className="brand" href="#top" aria-label="MBSok LMS, в начало страницы">
      <span className="brand-mark" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span className="brand-name">
        MBSok <span className="brand-kind">LMS</span>
      </span>
    </a>
  );
}

function DemoLink({ className }) {
  return (
    <a className={className} href="#demo">
      Запросить демо <span aria-hidden="true">↗</span>
    </a>
  );
}

function Sparkle({ className = "" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M32 2C32 24 24 32 2 32C24 32 32 40 32 62C32 40 40 32 62 32C40 32 32 24 32 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function Cloud({ className }) {
  return (
    <div className={`cloud ${className}`} aria-hidden="true">
      <img
        src="/images/cloud-sculpture.svg"
        alt=""
        width="1000"
        height="560"
        draggable="false"
      />
    </div>
  );
}

function HeroVisual({ motionPaused }) {
  const stage = useRef(null);
  function resetDepth() {
    stage.current?.style.setProperty("--pointer-x", "0px");
    stage.current?.style.setProperty("--pointer-y", "0px");
  }
  useEffect(() => {
    if (motionPaused) resetDepth();
  }, [motionPaused]);
  function moveDepth(event) {
    if (
      motionPaused ||
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    stage.current.style.setProperty(
      "--pointer-x",
      `${((event.clientX - bounds.left) / bounds.width - 0.5) * 32}px`,
    );
    stage.current.style.setProperty(
      "--pointer-y",
      `${((event.clientY - bounds.top) / bounds.height - 0.5) * 22}px`,
    );
  }
  return (
    <div
      className="hero-visual"
      ref={stage}
      onPointerMove={moveDepth}
      onPointerLeave={resetDepth}
      role="img"
      aria-label="Пример курса: программа из трёх уроков, публикация и доступ учеников"
    >
      <div className="stage-shadow" aria-hidden="true" />
      <span className="scene-note note-author" aria-hidden="true">
        Из вашего опыта
        <svg viewBox="0 0 100 70">
          <path d="M4 5C67-2 88 17 76 60m-8-10 8 12 12-9" />
        </svg>
      </span>
      <span className="scene-note note-student" aria-hidden="true">
        В чьё-то «получилось»
        <svg viewBox="0 0 100 60">
          <path d="M93 8C54-5 18 10 18 49m-9-9 9 11 11-10" />
        </svg>
      </span>
      <Sparkle className="sky-sparkle sparkle-two" />
      <div className="floating-card lessons-card" aria-hidden="true">
        <div className="mini-card-heading">
          <span className="mini-icon">▤</span> Программа курса{" "}
          <span className="mini-dots">···</span>
        </div>
        <div className="mini-lesson">
          <span>01</span>
          <div>
            Свет и экспозиция<small>Опубликован</small>
          </div>
          <i>✓</i>
        </div>
        <div className="mini-lesson">
          <span>02</span>
          <div>
            Композиция кадра<small>Опубликован</small>
          </div>
          <i>✓</i>
        </div>
        <div className="mini-lesson">
          <span>03</span>
          <div>
            Практика съёмки<small>Черновик</small>
          </div>
          <i className="draft-dot">○</i>
        </div>
      </div>
      <div className="course-book" aria-hidden="true">
        <div className="book-cover">
          <span className="book-overline">
            Творческие навыки <span>↗</span>
          </span>
          <h2>
            Основы
            <br />
            фотографии
          </h2>
          <div className="book-flower">
            <svg
              className="book-aperture"
              viewBox="0 0 140 140"
              aria-hidden="true"
            >
              <circle
                cx="70"
                cy="70"
                r="60"
                fill="none"
                stroke="currentColor"
                strokeWidth=".6"
              />
              {[0, 60, 120, 180, 240, 300].map((angle) => (
                <path
                  key={angle}
                  d="M70 18C96 18 112 32 118 48L78 61L70 18Z"
                  transform={`rotate(${angle} 70 70)`}
                  fill="currentColor"
                  opacity=".8"
                />
              ))}
              <circle cx="70" cy="70" r="19" fill="#e7dfd1" />
              <circle
                cx="70"
                cy="70"
                r="7"
                fill="none"
                stroke="#6a7e90"
                strokeWidth=".7"
              />
            </svg>
          </div>
          <div className="book-footer">
            <span>Пример курса</span>
            <span>3 урока</span>
          </div>
        </div>
      </div>
      <div className="floating-card access-card" aria-hidden="true">
        <div className="mini-card-heading">
          <span className="mini-icon">⌘</span> Доступ к курсу
        </div>
        <div className="mini-person">
          <span className="person-avatar">А</span>
          <span>
            Анна<small>Ученица курса</small>
          </span>
          <span className="access-pill">
            Открыт <i>✓</i>
          </span>
        </div>
        <div className="mini-person">
          <span className="person-avatar beige">М</span>
          <span>
            Михаил<small>Ученик курса</small>
          </span>
          <span className="access-pill">
            Открыт <i>✓</i>
          </span>
        </div>
        <div className="access-note">
          <span>↗</span> Вы решаете, кто учится
        </div>
      </div>
      <div className="floating-label" aria-hidden="true">
        <span>✓</span> Урок опубликован
      </div>
    </div>
  );
}

function useReveal() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (isIntersecting) {
            target.classList.remove("reveal-pending");
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.08 },
    );
    const elements = document.querySelectorAll(".reveal");
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top > window.innerHeight)
        element.classList.add("reveal-pending");
      observer.observe(element);
    });
    const revealFocused = (event) =>
      event.target.closest(".reveal")?.classList.remove("reveal-pending");
    document.addEventListener("focusin", revealFocused);
    return () => {
      observer.disconnect();
      elements.forEach((element) => element.classList.remove("reveal-pending"));
      document.removeEventListener("focusin", revealFocused);
    };
  }, []);
}

function DemoForm() {
  const [feedback, setFeedback] = useState("");
  const error = {
    empty: "Введите email",
    invalid: "Проверьте формат email",
  }[feedback];

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = form.elements.email;
    input.value = input.value.trim();

    if (!input.validity.valid) {
      setFeedback(input.validity.valueMissing ? "empty" : "invalid");
      input.focus();
      return;
    }

    form.reset();
    setFeedback("success");
  }

  return (
    <section className="demo section" aria-labelledby="demo">
      <div className="container">
        <div className="demo-panel reveal">
          <div className="demo-intro">
            <span className="eyebrow">Начнём с вашего курса</span>
            <h2 id="demo" tabIndex={-1}>
              Запросить демо
            </h2>
            <p id="demo-note">
              Это демонстрационная форма. Email никуда не отправляется.
            </p>
          </div>
          <form
            className="demo-form"
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby="demo"
          >
            <label htmlFor="demo-email">Email</label>
            <div className="demo-controls">
              <input
                id="demo-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                required
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "demo-note demo-error" : "demo-note"}
                onInput={() => setFeedback("")}
              />
              <button type="submit" className="button button-submit">
                Запросить демо <span aria-hidden="true">→</span>
              </button>
            </div>
            <p className="form-error" id="demo-error" aria-live="polite">
              {error}
            </p>
            <p className="form-status" role="status">
              {feedback === "success"
                ? "Email проверен. Данные не отправлены."
                : ""}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [motionPaused, setMotionPaused] = useState(false);
  useReveal();
  return (
    <div className="app-shell" data-motion={motionPaused ? "paused" : "active"}>
      <a className="skip-link" href="#main">
        К содержанию
      </a>
      <header className="site-header" id="top">
        <div className="container header-content">
          <Logo />
          <nav className="site-nav" aria-label="Разделы страницы">
            <a href="#materials-title">Форматы</a>
            <a href="#features">Возможности</a>
            <a href="#launch">Запуск курса</a>
            <a href="#faq">FAQ</a>
          </nav>
          <DemoLink className="button button-outline" />
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <Cloud className="cloud-left" />
          <Cloud className="cloud-right" />
          <Cloud className="cloud-floor" />
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="hero-audience">Для тех, кто создаёт обучение</p>
              <h1 id="hero-title">
                Ваши знания.
                <br />
                <span>
                  Чьё-то новое <em>начало.</em>
                </span>
              </h1>
              <p className="hero-lead">
                LMS от e-learning-эксперта —<br className="lead-break" /> для
                e-learning-экспертов.
              </p>
              <p className="hero-description">
                Для удобства учащихся и преподавателей.
              </p>
              <p className="hero-use-cases">
                Для онлайн-школ, корпоративного обучения
                <br className="audience-break" /> и индивидуальных авторов
                курсов.
              </p>
              <div className="hero-actions">
                <DemoLink className="button button-primary" />
                <a className="hero-secondary" href="#course-example">
                  <span className="play-icon" aria-hidden="true">
                    ▷
                  </span>{" "}
                  Посмотреть, как работает
                </a>
              </div>
            </div>
            <HeroVisual motionPaused={motionPaused} />
            <div className="hero-footnote">
              <span>Место, где знания становятся курсом</span>
              <button
                className="motion-toggle"
                type="button"
                aria-pressed={motionPaused}
                onClick={() => setMotionPaused(!motionPaused)}
              >
                {motionPaused ? "▷ Включить анимацию" : "Ⅱ Остановить анимацию"}
              </button>
            </div>
          </div>
        </section>

        <LearningMaterials />
        <CourseExamples />

        <section className="section launch" aria-labelledby="launch">
          <div className="container reveal">
            <div className="centered-heading">
              <span className="eyebrow">От идеи к обучению</span>
              <h2 id="launch">
                Большое начинается
                <br />с трёх простых шагов.
              </h2>
              <p>Вы делитесь опытом. LMS помогает его организовать.</p>
            </div>
            <ol className="launch-list" role="list">
              {steps.map(({ title, description }, index) => (
                <li key={title}>
                  <span className="step-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section faq" aria-labelledby="faq">
          <div className="container faq-layout reveal">
            <div>
              <span className="eyebrow">Разберёмся в деталях</span>
              <h2 id="faq">Хорошие вопросы.</h2>
              <p className="faq-intro">
                Всё, что стоит знать
                <br />
                перед первым курсом.
              </p>
            </div>
            <div className="faq-list">
              {questions.map(({ question, answer }) => (
                <details key={question}>
                  <summary>
                    {question}
                    <span className="faq-indicator" aria-hidden="true" />
                  </summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <DemoForm />
      </main>

      <footer className="site-footer">
        <div className="container footer-content">
          <Logo />
          <p className="footer-note">Знания заслуживают своего пространства.</p>
          <a className="back-to-top" href="#top">
            Наверх <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
