import React from "react"
import s from "./ContactsPage.module.css"
import { Header } from "../../components/Header/Header"
import { Footer } from "../../components/Footer/Footer"
import { SocialNets } from "../../components/common/SocialNets/SocialNets"

export const СontactsPage = React.memo(() => {
  const lat = 55.7327
  const lng = 37.5627
  return (
    <div className={s.wrapper}>
      <Header />
      <div className={s.contentWrapper}>
        <div className={s.info}>
          <div className={s.title}>Мы на связи:</div>
          <div className={s.title}> 8-985-359-08-06</div>
          <div className={s.bigText}>119435, Москва, Большой Саввинский пер., </div>
          <div className={s.bigText}>д. 12, стр. 8</div>
          <SocialNets />
        </div>
        <div
          style={{
            height: "500px",
            width: "100%",
            borderRadius: "8px",
            overflow: "hidden",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <iframe src={`https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01}%2C${lat - 0.01}%2C${lng + 0.01}%2C${lat + 0.01}&layer=mapnik&marker=${lat}%2C${lng}`} style={{ height: "100%", width: "100%", border: "none" }} allowFullScreen loading="lazy" title="Карта" />
        </div>
      </div>
      <Footer />
    </div>
  )
})
