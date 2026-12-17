import { useState } from "react";

const exampleCourses = [
  {
    id: "photography",
    title: "Основы фотографии",
    topic: "Творческие навыки",
    description: "От настройки камеры до самостоятельной съёмки.",
    lessons: [
      {
        id: "light",
        title: "Свет и экспозиция",
        body: "Выберите один предмет и снимите его рядом с окном. Сравните результат при боковом и прямом освещении. Запишите, как меняются тени и объём.",
        published: true,
      },
      {
        id: "composition",
        title: "Композиция кадра",
        body: "Сделайте три кадра одного сюжета с разным положением главного объекта. Сравните, как свободное пространство влияет на восприятие снимка.",
        published: true,
      },
      {
        id: "practice",
        title: "Практика съёмки",
        body: "Соберите серию из пяти фотографий на одну тему. Используйте разные планы и освещение, чтобы рассказать небольшую историю.",
        published: false,
      },
    ],
    students: [
      { id: "anna", name: "Анна", access: true },
      { id: "mikhail", name: "Михаил", access: true },
      { id: "olga", name: "Ольга", access: false },
    ],
  },
  {
    id: "design",
    title: "Визуальная композиция",
    topic: "Дизайн",
    description: "Цвет, типографика и осмысленная работа с пространством.",
    lessons: [
      {
        id: "color",
        title: "Цвет и контраст",
        body: "Выберите два основных цвета и один акцентный. Создайте небольшую композицию и проверьте, какой элемент привлекает внимание первым.",
        published: true,
      },
      {
        id: "type",
        title: "Работа с типографикой",
        body: "Оформите один текст с помощью двух размеров шрифта. Выстройте иерархию между заголовком и основным содержанием.",
        published: true,
      },
      {
        id: "grid",
        title: "Сетка и пространство",
        body: "Разместите заголовок, изображение и текст на общей сетке. Попробуйте увеличить отступы и сравните читаемость двух вариантов.",
        published: false,
      },
    ],
    students: [
      { id: "anna", name: "Анна", access: true },
      { id: "mikhail", name: "Михаил", access: false },
      { id: "olga", name: "Ольга", access: true },
    ],
  },
  {
    id: "language",
    title: "Английский для путешествий",
    topic: "Иностранные языки",
    description: "Практические ситуации от аэропорта до знакомства с городом.",
    lessons: [
      {
        id: "airport",
        title: "В аэропорту",
        body: "Подготовьте короткие фразы для регистрации на рейс. Разыграйте диалог, в котором нужно уточнить номер выхода и время посадки.",
        published: true,
      },
      {
        id: "hotel",
        title: "Заселение в отель",
        body: "Составьте небольшой диалог с администратором. Представьтесь, назовите даты бронирования и уточните время завтрака.",
        published: true,
      },
      {
        id: "city",
        title: "Прогулка по городу",
        body: "Выберите три места на карте. Попробуйте объяснить маршрут и сформулировать вопрос о том, как до них добраться.",
        published: false,
      },
    ],
    students: [
      { id: "anna", name: "Анна", access: true },
      { id: "mikhail", name: "Михаил", access: true },
      { id: "olga", name: "Ольга", access: false },
    ],
  },
];

const views = [
  {
    id: "lessons",
    label: "Уроки",
    title: "Соберите программу курса",
    description:
      "Покажите ученикам последовательность занятий и содержание курса.",
  },
  {
    id: "publication",
    label: "Публикация",
    title: "Разместите подготовленные уроки",
    description:
      "Посмотрите, как опубликованные занятия становятся доступны в примере курса.",
  },
  {
    id: "access",
    label: "Доступ",
    title: "Решайте, кому открыть курс",
    description:
      "Посмотрите, как меняется доступ отдельного ученика к обучению.",
  },
  {
    id: "student",
    label: "Вид ученика",
    title: "Посмотрите курс со стороны ученика",
    description: "Откройте опубликованный урок и прочитайте его содержание.",
  },
];

function StudentPreview({ course, studentId, onStudentChange, onShowAccess }) {
  const student = course.students.find(({ id }) => id === studentId);
  const lessons = course.lessons.filter(({ published }) => published);

  return (
    <div className="student-preview">
      <label className="preview-label" htmlFor="preview-student">
        Просмотр от имени
      </label>
      <select
        id="preview-student"
        value={studentId}
        onChange={(event) => onStudentChange(event.target.value)}
      >
        {course.students.map(({ id, name }) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
      {student.access ? (
        <div className="student-lessons">
          <p className="preview-hint">
            Уроков доступно — {lessons.length} из {course.lessons.length}
          </p>
          {lessons.length === 0 && (
            <p className="preview-empty">Уроки появятся после публикации.</p>
          )}
          {lessons.map(({ id, title, body }) => (
            <details key={id} className="student-lesson">
              <summary>
                {title}
                <span aria-hidden="true">↗</span>
              </summary>
              <p>{body}</p>
            </details>
          ))}
        </div>
      ) : (
        <div className="preview-empty">
          <p>Доступ к курсу закрыт.</p>
          <p>Откройте доступ этому ученику, чтобы посмотреть уроки.</p>
          <button
            type="button"
            className="preview-action"
            onClick={onShowAccess}
          >
            Настроить доступ <span aria-hidden="true">↗</span>
          </button>
        </div>
      )}
    </div>
  );
}

export default function CourseExamples() {
  const [courses, setCourses] = useState(exampleCourses);
  const [courseId, setCourseId] = useState(exampleCourses[0].id);
  const [activeView, setActiveView] = useState("lessons");
  const [studentId, setStudentId] = useState(exampleCourses[0].students[0].id);
  const [feedback, setFeedback] = useState("");
  const course = courses.find(({ id }) => id === courseId);
  const view = views.find(({ id }) => id === activeView);

  function togglePublication(lessonId) {
    setCourses((current) =>
      current.map((item) =>
        item.id === courseId
          ? {
              ...item,
              lessons: item.lessons.map((lesson) =>
                lesson.id === lessonId
                  ? { ...lesson, published: !lesson.published }
                  : lesson,
              ),
            }
          : item,
      ),
    );
    const lesson = course.lessons.find(({ id }) => id === lessonId);
    setFeedback(
      lesson.published
        ? "Урок снят с публикации в примере."
        : "Урок опубликован в примере.",
    );
  }

  function toggleAccess(studentId) {
    setCourses((current) =>
      current.map((item) =>
        item.id === courseId
          ? {
              ...item,
              students: item.students.map((student) =>
                student.id === studentId
                  ? { ...student, access: !student.access }
                  : student,
              ),
            }
          : item,
      ),
    );
    const student = course.students.find(({ id }) => id === studentId);
    setFeedback(
      student.access ? "Доступ закрыт в примере." : "Доступ открыт в примере.",
    );
  }

  return (
    <section className="section features" aria-labelledby="features">
      <div className="container">
        <div className="section-intro reveal">
          <span className="eyebrow">Всё для вашего курса</span>
          <h2 id="features">
            Меньше настроек.
            <br />
            Больше ваших знаний.
          </h2>
          <p>
            Публикация уроков и управление доступом — посмотрите, как это
            работает на примерах.
          </p>
        </div>

        <div
          className="example-courses reveal"
          aria-label="Примеры учебных программ"
        >
          {courses.map(
            ({ id, title, topic, description, lessons, students }, index) => (
              <a
                className="example-course"
                key={id}
                href="#course-example"
                aria-current={id === courseId ? "true" : undefined}
                onClick={() => {
                  setCourseId(id);
                  setActiveView("lessons");
                  setStudentId(students[0].id);
                  setFeedback("");
                }}
              >
                <div
                  className={`course-art course-art-${index}`}
                  aria-hidden="true"
                >
                  <span className="course-art-number">0{index + 1}</span>
                  <span className="course-art-symbol">
                    {["✳", "◒", "Aa"][index]}
                  </span>
                  <span className="course-art-note">Пример программы</span>
                </div>
                <span className="example-topic">{topic}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="example-open">
                  {lessons.length} урока · Посмотреть{" "}
                  <span aria-hidden="true">↗</span>
                </span>
              </a>
            ),
          )}
        </div>

        <div
          className="product-layout feature-explorer reveal"
          id="course-example"
          role="region"
          aria-label="Интерактивные возможности LMS"
          tabIndex={-1}
        >
          <div
            className="feature-list"
            role="group"
            aria-label="Раздел примера"
          >
            {views.map(({ id, label, title, description }) => (
              <button
                key={id}
                type="button"
                className="feature-option"
                aria-label={label}
                aria-pressed={id === activeView}
                aria-controls="course-preview-panel"
                onClick={() => {
                  setActiveView(id);
                  setFeedback("");
                }}
              >
                <span className="feature-option-label">
                  {label}
                  <span aria-hidden="true">↗</span>
                </span>
                <span className="feature-option-title">{title}</span>
                <span className="feature-option-copy">{description}</span>
              </button>
            ))}
          </div>

          <figure className="course-preview" aria-labelledby="preview-caption">
            <figcaption className="preview-caption" id="preview-caption">
              Интерактивный пример курса
            </figcaption>
            <div className="preview-window">
              <div className="preview-top">
                <h3
                  className="preview-course"
                  id="example-course-title"
                  tabIndex={-1}
                >
                  {course.title}
                </h3>
                <span className="preview-view-name">{view.label}</span>
              </div>

              <div
                className="preview-panel"
                id="course-preview-panel"
                key={activeView}
              >
                {activeView === "lessons" && (
                  <table className="preview-table">
                    <thead>
                      <tr>
                        <th scope="col">Уроки курса</th>
                        <th scope="col">Статус</th>
                      </tr>
                    </thead>
                    <tbody>
                      {course.lessons.map(({ id, title, published }, index) => (
                        <tr key={id}>
                          <th scope="row">
                            <span
                              className="preview-row-number"
                              aria-hidden="true"
                            >
                              {index + 1}
                            </span>
                            {title}
                          </th>
                          <td>
                            <span
                              className="preview-status"
                              data-inactive={!published}
                            >
                              {published ? "Опубликован" : "Черновик"}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeView === "publication" && (
                  <div className="publication-list">
                    <p className="preview-hint">
                      Опубликуйте урок, затем откройте «Вид ученика».
                    </p>
                    {course.lessons.map(({ id, title, published }) => (
                      <div className="publication-row" key={id}>
                        <div>
                          <p>{title}</p>
                          <span
                            className="preview-status"
                            data-inactive={!published}
                          >
                            {published ? "Опубликован" : "Черновик"}
                          </span>
                        </div>
                        <button
                          className="preview-action"
                          type="button"
                          aria-label={
                            (published
                              ? "Снять с публикации урок "
                              : "Опубликовать урок ") + title
                          }
                          onClick={() => togglePublication(id)}
                        >
                          {published ? "Снять" : "Опубликовать"}
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {activeView === "access" && (
                  <table className="preview-table">
                    <thead>
                      <tr>
                        <th scope="col">Доступ к курсу</th>
                        <th scope="col">Доступ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {course.students.map(({ id, name, access }) => (
                        <tr key={id}>
                          <th scope="row">{name}</th>
                          <td>
                            <div className="access-control">
                              <span
                                className="preview-status"
                                data-inactive={!access}
                              >
                                {access ? "Открыт" : "Закрыт"}
                              </span>
                              <button
                                className="preview-action"
                                type="button"
                                aria-label={
                                  (access
                                    ? "Закрыть доступ — "
                                    : "Открыть доступ — ") + name
                                }
                                onClick={() => toggleAccess(id)}
                              >
                                {access ? "Закрыть" : "Открыть"}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {activeView === "student" && (
                  <StudentPreview
                    key={courseId}
                    course={course}
                    studentId={studentId}
                    onStudentChange={setStudentId}
                    onShowAccess={() => {
                      setActiveView("access");
                      setFeedback("");
                    }}
                  />
                )}
              </div>
              <p className="preview-feedback" role="status">
                {feedback}
              </p>
            </div>
            <p className="preview-disclaimer">
              Демонстрационные программы. Изменения действуют на этой странице и
              сбрасываются после перезагрузки.
            </p>
          </figure>
        </div>
      </div>
    </section>
  );
}
