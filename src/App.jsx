
import { useState } from "react"
import MainBox from "./components/section/mainbox/Main"
import ActiveBox from "./components/section/activebox/Active"
import SubscriptionBox from "./components/section/subscriptionbox/Subscription"
import ProfileBox from "./components/section/profilebox/Profile"
import SettingsBox from "./components/section/settingsbox/Settings"
import SupportBox from "./components/section/supportbox/Support"
import { Home, Activity, CreditCard, User, Settings, HelpCircle } from "lucide-react"
import "./App.css"

const menuItems = [
  { name: "Главное", icon: Home, component: MainBox },
  { name: "Актив", icon: Activity, component: ActiveBox },
  { name: "Абонемент", icon: CreditCard, component: SubscriptionBox },
  { name: "Профиль", icon: User, component: ProfileBox },
  { name: "Настройки", icon: Settings, component: SettingsBox },
  { name: "Поддержка", icon: HelpCircle, component: SupportBox },
]

function App() {
  const [activePage, setActivePage] = useState("Главное")

  const CurrentComponent = menuItems.find((item) => item.name === activePage)?.component || MainBox

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo-container">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/depositphotos_146060993-stock-illustration-bodybuilder-spartan-in-the-gym-Photoroom-QwMGdSkZsDjnU08V3FSkwW2hgp6VEt.png"
            alt="Spartan Logo"
            className="logo-image"
          />
          <h2 className="logo-text">GymSpartan</h2>
        </div>
        <nav>
          {menuItems.map((item) => (
            <button
              key={item.name}
              className={`menu-item ${activePage === item.name ? "active" : ""}`}
              onClick={() => setActivePage(item.name)}
            >
              <item.icon className="icon" />
              <span>{item.name}</span>
            </button>
          ))}
        </nav>
      </aside>
      <main>
        <CurrentComponent />
      </main>
    </div>
  )
}

export default App

