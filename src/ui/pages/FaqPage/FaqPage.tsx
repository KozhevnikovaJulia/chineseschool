import React, { useEffect, useRef, useState } from "react"
import s from "./FaqPage.module.css"
import { Header } from "../../components/Header/Header"
import { useAppStore } from "../../../store/app.store"
import { Footer } from "../../components/Footer/Footer"
import { Accordion } from "../../components/common/Accordion/Accordion"
import { faq } from "../../../assets/data/data"

export const FaqPage = React.memo(() => {
  const {} = useAppStore()
  return (
    <div className={s.wrapper}>
      <Header />
      <div className={s.contentWrapper}>
        <h1 className={s.bigTitle}>ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ</h1>
        {faq.map((i: any) => {
          return (
            <Accordion title={i.q}>
              <div>{i.a}</div>
            </Accordion>
          )
        })}
      </div>
      <Footer />
    </div>
  )
})
