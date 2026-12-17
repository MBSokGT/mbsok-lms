import { useEffect, useRef, useState } from "react";
import "./App.css";
import "./Landing.css";
import CourseExamples from "./CourseExamples.jsx";

const steps = [
  {
    title: "Создайте курс",
    description: "Соберите материалы курса и определите порядок занятий.",
  },
  {
    title: "Добавьте материалы",
    description: "Загрузите материалы и опубликуйте уроки в LMS.",
  },
  {
    title: "Откройте доступ",
    description: "Предоставьте доступ к курсу своим ученикам.",
  },
];

const questions = [
  {
    question: "Какие форматы поддерживаются?",
    answer:
      "Можно добавлять SCORM-курсы, лонгриды, файлы, фото, таблицы и базы знаний. Живые занятия проходят во встроенной платформе для вебинаров.",
  },
  {
    question: "Как открыть доступ к курсу?",
    answer:
      "Опубликуйте курс и выберите, кому открыть доступ. Это может сделать автор курса или команда обучения.",
  },
  {
    question: "Кому подходит эта LMS?",
    answer:
      "MBSok LMS подходит онлайн-школам, командам корпоративного обучения и индивидуальным авторам курсов.",
  },
  {
    question: "Что произойдёт после заполнения формы?",
    answer:
      "На странице появится подтверждение, что email введён верно. Форма ничего не отправляет и не сохраняет.",
  },
];

const materialFormats = [
  ["SCORM", "Готовые интерактивные курсы.", "layers"],
  ["Лонгриды", "Тексты с иллюстрациями и примерами.", "page"],
  ["Вебинары", "Живые занятия внутри платформы.", "video"],
  ["База знаний", "Инструкции и справочные материалы.", "book"],
];

const iconPaths = {
  layers: "m2 8 10-5 10 5-10 5L2 8Zm0 4 10 5 10-5M2 16l10 5 10-5",
  page: "M5 3h9l5 5v13H5V3Zm9 0v5h5M8 12h8m-8 4h8",
  video: "M3 6h12v12H3V6Zm12 4 6-4v12l-6-4",
  book: "M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1Zm0 0v15",
  play: "m9 6 9 6-9 6V6Z",
};

function LineIcon({ name }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

function LearningMaterials() {
  return (
    <section
      className="section materials"
      id="materials"
      aria-labelledby="materials-title"
    >
      <div className="container reveal">
        <h2 id="materials-title">Материалы курса</h2>
        <dl className="material-grid">
          {materialFormats.map(([title, description, icon]) => (
            <div className="format-card" key={title}>
              <LineIcon name={icon} />
              <div>
                <dt>{title}</dt>
                <dd>{description}</dd>
              </div>
            </div>
          ))}
        </dl>
        <p className="materials-extras">
          К урокам также можно прикреплять файлы, фото и таблицы.
        </p>
        <details className="course-disclosure" id="course-demo">
          <summary>
            Попробовать пример курса <span aria-hidden="true">+</span>
          </summary>
          <CourseExamples />
        </details>
      </div>
    </section>
  );
}

function Logo() {
  return (
    <a className="brand" href="#top" aria-label="MBSok LMS, в начало страницы">
      <span className="brand-name">MBSok LMS</span>
    </a>
  );
}

function DemoLink({ className }) {
  function navigateToDemo(event) {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    event.preventDefault();
    const heading = document.getElementById("demo");
    if (!heading) return;
    if (window.location.hash !== "#demo")
      window.history.pushState(null, "", "#demo");
    heading.focus({ preventScroll: true });
    heading
      .closest("section")
      .scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  return (
    <a className={className} href="#demo" onClick={navigateToDemo}>
      Запросить демо
    </a>
  );
}

function HeroVisual({ motionPaused }) {
  const stage = useRef(null);
  function resetDepth() {
    stage.current?.style.setProperty("--paper-drift", "0px");
  }
  useEffect(() => {
    if (motionPaused) resetDepth();
  }, [motionPaused]);
  function moveDepth(event) {
    if (
      motionPaused ||
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const bounds = event.currentTarget.getBoundingClientRect();
    stage.current.style.setProperty(
      "--paper-drift",
      `${((event.clientX - bounds.left) / bounds.width - 0.5) * 14}px`,
    );
  }
  return (
    <figure
      className="landing-collage"
      ref={stage}
      onPointerMove={moveDepth}
      onPointerLeave={resetDepth}
      role="img"
      aria-label="Иллюстрация урока «Типология клиентов в B2B»: программа курса и превью учебного видео"
    >
      <img
        className="collage-art"
        src="/images/landing-paper.webp"
        alt=""
        width="1536"
        height="1024"
        fetchPriority="high"
        draggable="false"
      />
      <div className="collage-screen" aria-hidden="true">
        <div className="collage-toolbar">
          <span>
            <LineIcon name="play" /> Курс
          </span>
          <span className="collage-dots">···</span>
        </div>
        <div className="collage-rail">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="collage-lesson">
          <strong>Типология клиентов в B2B</strong>
          <div className="collage-video">
            <span>
              <LineIcon name="play" />
            </span>
          </div>
          <div className="collage-player">
            <span>Ⅱ</span>
            <div className="collage-timeline" />
          </div>
        </div>
      </div>
      <div className="collage-message" aria-hidden="true">
        <svg viewBox="0 0 42 38" fill="none">
          <path
            d="M8 3h26a4 4 0 0 1 4 4v19a4 4 0 0 1-4 4H18l-9 6v-6H8a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx="14" cy="16" r="1.4" fill="currentColor" />
          <circle cx="21" cy="16" r="1.4" fill="currentColor" />
          <circle cx="28" cy="16" r="1.4" fill="currentColor" />
        </svg>
        <span>
          <i />
          <i />
        </span>
      </div>
    </figure>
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
            <h2 id="demo" tabIndex={-1}>
              Запросить демо
            </h2>
          </div>
          <form
            className="demo-form landing-form"
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby="demo"
          >
            <label className="visually-hidden" htmlFor="demo-email">
              Email
            </label>
            <div className="demo-controls">
              <input
                id="demo-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Email"
                required
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "demo-note demo-error" : "demo-note"}
                onInput={() => setFeedback("")}
              />
              <button type="submit" className="button button-submit">
                Запросить демо
              </button>
            </div>
            <p className="demo-note" id="demo-note">
              Демо-форма не отправляет данные.
            </p>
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
  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === "#demo") {
        requestAnimationFrame(() => {
          const heading = document.getElementById("demo");
          heading?.focus({ preventScroll: true });
          heading?.closest("section").scrollIntoView({ block: "start" });
        });
        return;
      }
      if (
        ["#course-example", "#features", "#course-demo"].includes(
          window.location.hash,
        )
      ) {
        const panel = document.getElementById("course-demo");
        if (panel) {
          panel.open = true;
          requestAnimationFrame(() =>
            document
              .getElementById(window.location.hash.slice(1))
              ?.scrollIntoView(),
          );
        }
      }
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);
  return (
    <div
      className="app-shell landing-v2"
      data-motion={motionPaused ? "paused" : "active"}
    >
      <a className="skip-link" href="#main">
        К содержанию
      </a>
      <header className="site-header" id="top">
        <div className="container header-content">
          <Logo />
          <nav className="site-nav" aria-label="Разделы страницы">
            <a href="#materials">Возможности</a>
            <a href="#launch">Как начать</a>
            <a href="#faq">FAQ</a>
          </nav>
          <DemoLink className="button button-outline" />
        </div>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" aria-labelledby="hero-title">
          <div className="container hero-layout">
            <div className="hero-copy">
              <h1 id="hero-title">MBSok LMS</h1>
              <p className="hero-subtitle">
                LMS от e-learning-эксперта —<br />
                для e-learning-экспертов.
              </p>
              <p className="hero-audience">
                Для авторов курсов, онлайн-школ и команд корпоративного
                обучения.
              </p>
              <div className="hero-actions">
                <DemoLink className="button button-primary" />
              </div>
            </div>
            <HeroVisual motionPaused={motionPaused} />
            <button
              className="motion-toggle"
              type="button"
              aria-pressed={motionPaused}
              aria-label={
                motionPaused ? "Включить анимацию" : "Остановить анимацию"
              }
              title={motionPaused ? "Включить анимацию" : "Остановить анимацию"}
              onClick={() => setMotionPaused(!motionPaused)}
            >
              <span aria-hidden="true">{motionPaused ? "▷" : "Ⅱ"}</span>
            </button>
          </div>
        </section>

        <LearningMaterials />

        <section
          className="section launch"
          id="launch"
          aria-labelledby="launch-title"
        >
          <div className="container reveal">
            <h2 id="launch-title">Как начать</h2>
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

        <section className="section faq" id="faq" aria-labelledby="faq-title">
          <div className="container faq-layout reveal">
            <h2 id="faq-title">Частые вопросы</h2>
            <div className="faq-list">
              {questions.map(({ question, answer }) => (
                <details key={question} name="lms-faq">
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
          <a className="back-to-top" href="#top">
            Наверх <span aria-hidden="true">↑</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
