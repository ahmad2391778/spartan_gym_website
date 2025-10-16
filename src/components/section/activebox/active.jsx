"use client"

import { useState, useEffect } from "react"
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameMonth,
  isToday,
  isBefore,
  isAfter,
  addMonths,
  getDay,
} from "date-fns"
import {
  XCircle,
  Activity,
  Coffee,
  Dumbbell,
  MonitorIcon as Running,
  FishIcon as Swim,
  Bike,
  Flame,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import "./active.css"

const Active = () => {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 0, 1))
  const [selectedDay, setSelectedDay] = useState(null)
  const today = new Date(2025, 1, 17) // Set current date as February 17, 2025
  const endDate = new Date(2025, 1, 28) // End of February 2025

  // Updated mock data for training days including February 2025
  const trainingDays = {
    // January 2024
    "2024-01-02": { type: "strength", duration: "1 час", calories: 450, intensity: "Высокая" },
    "2024-01-04": { type: "cardio", duration: "45 минут", calories: 350, intensity: "Средняя" },
    "2024-01-06": { type: "strength", duration: "1 час 15 минут", calories: 500, intensity: "Высокая" },
    "2024-01-08": { type: "swim", duration: "30 минут", calories: 200, intensity: "Низкая" },
    "2024-01-10": { type: "cardio", duration: "50 минут", calories: 400, intensity: "Средняя" },
    "2024-01-12": { type: "rest", duration: "1 день", calories: 0, intensity: "Отдых" },
    "2024-01-14": { type: "strength", duration: "1 час", calories: 450, intensity: "Высокая" },
    "2024-01-16": { type: "cardio", duration: "45 минут", calories: 350, intensity: "Средняя" },
    "2024-01-18": { type: "swim", duration: "40 минут", calories: 250, intensity: "Средняя" },
    "2024-01-20": { type: "rest", duration: "1 день", calories: 0, intensity: "Отдых" },
    "2024-01-22": { type: "strength", duration: "1 час 10 минут", calories: 480, intensity: "Высокая" },
    "2024-01-24": { type: "cardio", duration: "55 минут", calories: 420, intensity: "Средняя" },
    "2024-01-26": { type: "bike", duration: "1 час 30 минут", calories: 600, intensity: "Высокая" },
    "2024-01-28": { type: "rest", duration: "1 день", calories: 0, intensity: "Отдых" },
    "2024-01-30": { type: "strength", duration: "1 час", calories: 450, intensity: "Высокая" },
    // February 2025
    "2025-02-01": { type: "cardio", duration: "50 минут", calories: 380, intensity: "Средняя" },
    "2025-02-03": { type: "strength", duration: "1 час 15 минут", calories: 520, intensity: "Высокая" },
    "2025-02-05": { type: "swim", duration: "45 минут", calories: 300, intensity: "Средняя" },
    "2025-02-07": { type: "bike", duration: "1 час 20 минут", calories: 550, intensity: "Высокая" },
    "2025-02-09": { type: "rest", duration: "1 день", calories: 0, intensity: "Отдых" },
    "2025-02-11": { type: "strength", duration: "1 час", calories: 450, intensity: "Высокая" },
    "2025-02-13": { type: "cardio", duration: "40 минут", calories: 300, intensity: "Средняя" },
    "2025-02-15": { type: "swim", duration: "35 минут", calories: 220, intensity: "Низкая" },
    "2025-02-17": { type: "strength", duration: "1 час 10 минут", calories: 480, intensity: "Высокая" },
  }

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd })

  const formatDate = (date) => {
    return format(date, "dd.MM.yyyy")
  }

  const getDayType = (date) => {
    const dateKey = format(date, "yyyy-MM-dd")
    return trainingDays[dateKey] || false
  }

  const renderTrainingIndicator = (day) => {
    if (isAfter(day, today)) {
      return null // Empty cell for future dates after February 17, 2025
    }
    const dayType = getDayType(day)
    if (dayType) {
      switch (dayType.type) {
        case "strength":
          return <Dumbbell className="training-icon strength" size={18} />
        case "cardio":
          return <Running className="training-icon cardio" size={18} />
        case "swim":
          return <Swim className="training-icon swim" size={18} />
        case "bike":
          return <Bike className="training-icon bike" size={18} />
        case "rest":
          return <Coffee className="training-icon rest" size={18} />
        default:
          return <Activity className="training-icon" size={18} />
      }
    }
    if (isBefore(day, today)) {
      return <XCircle className="training-icon missed" size={18} />
    }
    return null
  }

  const getEmptyDaysAtStart = (date) => {
    const firstDayOfMonth = startOfMonth(date)
    const dayOfWeek = getDay(firstDayOfMonth)
    return dayOfWeek === 0 ? 6 : dayOfWeek - 1 // Adjust for Monday as the first day of the week
  }

  const handleDayClick = (day) => {
    setSelectedDay(day)
  }

  const [trainingStats, setTrainingStats] = useState({
    strength: 0,
    cardio: 0,
    swim: 0,
    bike: 0,
    rest: 0,
  })

  useEffect(() => {
    const stats = Object.values(trainingDays).reduce(
      (acc, day) => {
        acc[day.type] = (acc[day.type] || 0) + 1
        return acc
      },
      { strength: 0, cardio: 0, swim: 0, bike: 0, rest: 0 },
    )
    setTrainingStats(stats)
  }, [])

  const totalTrainings = Object.values(trainingStats).reduce((sum, value) => sum + value, 0)
  const progress = Math.round((totalTrainings / 50) * 100) // Assuming 50 is the goal

  const totalCalories = Object.values(trainingDays).reduce((sum, day) => sum + day.calories, 0)
  const averageIntensity =
    Object.values(trainingDays).reduce((sum, day) => {
      if (day.intensity === "Высокая") return sum + 3
      if (day.intensity === "Средняя") return sum + 2
      if (day.intensity === "Низкая") return sum + 1
      return sum
    }, 0) / Object.values(trainingDays).length

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="active-container"
    >
      <div className="gradient-background">
        <div className="gradient-sphere primary"></div>
        <div className="gradient-sphere secondary"></div>
      </div>
      <h2 className="active-title">Календарь тренировок</h2>
      <div className="calendar">
        <motion.div
          className="calendar-header"
          whileHover={{ scale: 1.05 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          <button onClick={() => setCurrentDate(addMonths(currentDate, -1))}>
            <ChevronLeft size={24} />
          </button>
          <h3>{format(currentDate, "MMMM yyyy")}</h3>
          <button onClick={() => setCurrentDate(addMonths(currentDate, 1))}>
            <ChevronRight size={24} />
          </button>
        </motion.div>
        <div className="calendar-days">
          {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((day) => (
            <div key={day} className="calendar-day-name">
              {day}
            </div>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentDate.toString()}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ duration: 0.3 }}
            className="calendar-grid"
          >
            {[...Array(getEmptyDaysAtStart(currentDate))].map((_, index) => (
              <div key={`empty-${index}`} className="calendar-day empty"></div>
            ))}
            {monthDays.map((day, index) => (
              <motion.div
                key={index}
                className={`calendar-day ${isToday(day) ? "today" : ""} ${
                  selectedDay && isSameMonth(selectedDay, day) && format(selectedDay, "d") === format(day, "d")
                    ? "selected"
                    : ""
                }`}
                onClick={() => handleDayClick(day)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="day-number">{format(day, "d")}</span>
                <div className="training-indicator">{renderTrainingIndicator(day)}</div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedDay && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="day-details"
          >
            <h3>Детали тренировки на {formatDate(selectedDay)}</h3>
            {getDayType(selectedDay) ? (
              <div className="training-details">
                <p>
                  <strong>Тип:</strong> {getDayType(selectedDay).type}
                </p>
                <p>
                  <strong>Продолжительность:</strong> {getDayType(selectedDay).duration}
                </p>
                <p>
                  <strong>Калории:</strong> {getDayType(selectedDay).calories}
                </p>
                <p>
                  <strong>Интенсивность:</strong> {getDayType(selectedDay).intensity}
                </p>
              </div>
            ) : (
              <p>Нет запланированной тренировки на этот день.</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <h2 className="active-title">Статистика тренировок</h2>
      <div className="training-stats">
        {Object.entries(trainingStats).map(([type, count]) => (
          <motion.div
            key={type}
            className="stat-item"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
          >
            <svg width="80" height="80" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="35" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="5" />
              <motion.circle
                cx="40"
                cy="40"
                r="35"
                fill="none"
                stroke={getColorForType(type)}
                strokeWidth="5"
                strokeDasharray={`${(count / totalTrainings) * 220} 220`}
                strokeLinecap="round"
                transform="rotate(-90 40 40)"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: count / totalTrainings }}
                transition={{ duration: 1, ease: "easeInOut" }}
              />
            </svg>
            <div className="stat-icon">{getIconForType(type)}</div>
            <span className="stat-label">
              {type}: {count}
            </span>
          </motion.div>
        ))}
      </div>

      <h2 className="active-title">Общая статистика</h2>
      <div className="overall-stats">
        <motion.div
          className="overall-stat-item"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Flame size={24} />
          <span>Всего калорий: {totalCalories}</span>
        </motion.div>
        <motion.div
          className="overall-stat-item"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <TrendingUp size={24} />
          <span>Средняя интенсивность: {averageIntensity.toFixed(2)}</span>
        </motion.div>
      </div>

      <h2 className="active-title">Прогресс</h2>
      <div className="progress-bar-container">
        <div className="progress-bar">
          <motion.div
            className="progress"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            {progress}%
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

const getColorForType = (type) => {
  switch (type) {
    case "strength":
      return "#ff9800"
    case "cardio":
      return "#4caf50"
    case "swim":
      return "#2196f3"
    case "bike":
      return "#9c27b0"
    case "rest":
      return "#ffc107"
    default:
      return "#ffffff"
  }
}

const getIconForType = (type) => {
  switch (type) {
    case "strength":
      return <Dumbbell size={24} />
    case "cardio":
      return <Running size={24} />
    case "swim":
      return <Swim size={24} />
    case "bike":
      return <Bike size={24} />
    case "rest":
      return <Coffee size={24} />
    default:
      return <Activity size={24} />
  }
}

export default Active

