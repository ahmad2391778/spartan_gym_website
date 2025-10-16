
import { useEffect, useRef, useState } from "react"
import "./main.css"

function Main() {
  const [scrollY, setScrollY] = useState(0)
  const [counters, setCounters] = useState({ members: 0, trainers: 0, equipment: 0 })
  const targetCounters = { members: 1500, trainers: 50, equipment: 100 }
  const heroRef = useRef(null)
  const sectionRefs = useRef([])
  const statsRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in")

            if (entry.target === statsRef.current) {
              animateCounters()
            }
          }
        })
      },
      { threshold: 0.1 },
    )

    if (heroRef.current) observer.observe(heroRef.current)
    if (statsRef.current) observer.observe(statsRef.current)
    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  const animateCounters = () => {
    const duration = 2000
    const steps = 60
    const interval = duration / steps

    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      const progress = currentStep / steps

      setCounters({
        members: Math.round(targetCounters.members * progress),
        trainers: Math.round(targetCounters.trainers * progress),
        equipment: Math.round(targetCounters.equipment * progress),
      })

      if (currentStep === steps) clearInterval(timer)
    }, interval)
  }

  return (
    <div className="main-container">
      <div className="animated-bg">
        <div className="gradient-sphere"></div>
        <div className="gradient-sphere"></div>
        <div className="gradient-sphere"></div>
      </div>

      <section ref={heroRef} className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content" style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
          <h1 className="hero-title">
            Стань <span className="highlight">сильнее</span> с<span className="text-gradient"> GymSpartan</span>
          </h1>
          <p className="hero-subtitle">Трансформируй свое тело • Достигай целей • Становись лучше</p>
          <div className="hero-buttons">
            <button className="button-3d primary-button">
              <span>Начать тренировки</span>
              <div className="button-glow"></div>
            </button>
            <button className="button-3d secondary-button">
              <span>Узнать больше</span>
            </button>
          </div>
          <p className="hero-lorem">“Каждый повтор — это шаг вперёд, каждое повторное упражнение — ещё один кирпич в фундаменте силы. В зале нет коротких путей, есть только труд, дисциплина и бескомпромиссная борьба с самим собой.”</p>
        </div>
        <div className="hero-image-container" style={{ transform: `translateY(${scrollY * 0.3}px)` }}>
          <div className="image-glow"></div>
          <img
            src="./src/assets/a940743234b34fa4a889fd346246b479-Photoroom.png"
            alt="Spartan Warrior"
            className="hero-image"
          />
        </div>
      </section>

      <section ref={statsRef} className="stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-number">{counters.members}+</div>
            <div className="stat-label">Активных клиентов</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{counters.trainers}+</div>
            <div className="stat-label">Профессиональных тренеров</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{counters.equipment}+</div>
            <div className="stat-label">Единиц оборудования</div>
          </div>
        </div>
      </section>

      <section ref={(el) => (sectionRefs.current[0] = el)} className="features-section">
        <h2 className="section-title">Наши преимущества</h2>
        <div className="features-grid">
          {[
            {
              icon: "💪",
              title: "Силовые тренировки",
              desc: "Профессиональное оборудование для максимальных результатов",
            },
            { icon: "🎯", title: "Персональный подход", desc: "Индивидуальные программы, учитывающие ваши цели" },
            { icon: "🏃", title: "Кардио зона", desc: "Современные тренажеры для эффективных кардио тренировок" },
            { icon: "🥊", title: "Боевые искусства", desc: "Опытные инструкторы и специализированное оборудование" },
            { icon: "🧘", title: "Йога и растяжка", desc: "Групповые занятия для гибкости и расслабления" },
            { icon: "🥗", title: "Правильное питание", desc: "Консультации диетолога и составление планов питания" },
            { icon: "🥈", title: "Боевые исскуства", desc: "улучшайте свою технику до мастера искуствь" },
            { icon: "🏋️‍♂️", title: "Тяжелая атлетика", desc: "тренируйся на тяжелых весах и будь сильнее всех" },
          ].map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
              <div className="card-blur"></div>
            </div>
          ))}
        </div>
      </section>

      <section ref={(el) => (sectionRefs.current[1] = el)} className="equipment-section">
        <div className="equipment-content">
          <h2 className="section-title">Премиальное оборудование</h2>
          <div className="equipment-grid">
            <div className="equipment-text">
              <p className="equipment-description">
                Тренируйтесь на лучшем оборудовании для достижения максимальных результатов
              </p>
              <ul className="equipment-list">
                <li>Силовые тренажеры премиум класса</li>
                <li>Свободные веса и штанги</li>
                <li>Зона функционального тренинга</li>
                <li>Кардио оборудование последнего поколения</li>
                <li>улучшайте свою технику до мастера искуствь</li>
                <li>тренируйся на тяжелых весах и будь сильнее всех</li>
              </ul>


              
              <div className="lorem-features">
              {[
                {
                  number: "01",
                  title: "Победа !",
                  desc: "В спорте нет лёгких путей — есть только работа, характер и желание победить.",
                },
                {
                  number: "02",
                  title: "Результат ! ",
                  desc: "Результат в спорте — это не удача, а труд, дисциплина и упорство каждый день.",
                },
                {
                  number: "03",
                  title: "Не сдавайся ! ",
                  desc: "Спорт — это борьба с собой, где побеждает не сильнейший, а тот, кто не сдаётся.",
                },
                {
                  number: "04",
                  title: "Главный твой соперник ! ",
                  desc: "Твой главный соперник — это ты вчера. Преодолей себя, и победа станет привычкой.",
                },
                
              ].map((feature, index) => (
                <div key={index} className="lorem-feature">
                  <h4>{feature.number}</h4>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            </div>
            <div className="equipment-image-wrapper">
              <div className="image-overlay"></div>
              <img
                src="https://i.pinimg.com/736x/9e/bf/8f/9ebf8facb36e46fba2e00746beda865d.jpg"
                alt="Gym Equipment"
                className="equipment-image"
              />
            </div>
          </div>
        </div>
      </section>

      <section ref={(el) => (sectionRefs.current[2] = el)} className="training-section">
        <div className="training-grid">
          <div className="training-image-wrapper">
            <div className="image-glow"></div>
            <img
              src="https://wallpaper-house.com/data/out/9/wallpaper2you_350192.jpg"
              alt="Personal Training"
              className="training-image"
            />
          </div>
          <div className="training-content">
            <h2 className="section-title">Персональные тренировки</h2>
            <div className="training-features">
              {[
                {
                  number: "01",
                  title: "Индивидуальный подход",
                  desc: "Программа тренировок, созданная специально под ваши цели и возможности",
                },
                {
                  number: "02",
                  title: "Опытные тренеры",
                  desc: "Команда сертифицированных специалистов с богатым опытом",
                },
                {
                  number: "03",
                  title: "Отслеживание прогресса",
                  desc: "Регулярный анализ результатов и корректировка программы",
                },
              ].map((feature, index) => (
                <div key={index} className="training-feature">
                  <h4>{feature.number}</h4>
                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section ref={(el) => (sectionRefs.current[3] = el)} className="cta-section">
        <div className="cta-content">
          <h2>Готовы начать?</h2>
          <button className="button-3d primary-button">
            <span>Получить бесплатную тренировку</span>
            <div className="button-glow"></div>
          </button>
          <p>Присоединяйтесь к GymSpartan сегодня и измените свою жизнь</p>
        </div>
        <div className="cta-particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="particle"></div>
          ))}
        </div>
        
      </section>
      
    </div>

    
  )
}

export default Main

