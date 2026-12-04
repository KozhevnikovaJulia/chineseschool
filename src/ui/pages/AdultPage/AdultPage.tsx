import React, { useEffect, useRef, useState } from "react"
import s from "./AdultPage.module.css"
import { Header } from "../../components/Header/Header"
import { useAppStore } from "../../../store/app.store"
import { Footer } from "../../components/Footer/Footer"
import photo from "../../../assets/images/picAd.jpg"
import { ProgramCard } from "../../components/program/ProgramCard/ProgramCard"
import { programs } from "../../../assets/data/data"

export const AdultPage = React.memo(() => {
  const {} = useAppStore()

  return (
    <div className={s.wrapper}>
      <Header />

      <div className={s.contentWrapper}>
        <div className={s.firstBlock}>
          <div className={s.firstParagraph}>
            <h1 className={s.bigTitle}> КИТАЙСКИЙ ЯЗЫК ДЛЯ ВЗРОСЛЫХ</h1>
            <p>Языковая школа «Восточная перспектива» приглашает на специальные курсы китайского языка для взрослых.</p>
            <p>Китайский язык – один из самых сложных в мире. Но пусть это не пугает вас. Все наши преподаватели обладают международным опытом, который поможет им открыть для вас удивительный мир новых знаний. Сегодня знание иностранных языков крайне востребовано как в деловой сфере, так и в быту. Изучив китайский язык, вы сможете ознакомиться с шедеврами восточной литературы, глубже познать самобытную культуру или же использовать полезный навык для карьерного роста. Занятия проводятся как в групповом, так в индивидуальном формате: каждый может выбрать удобный для него вариант.</p>
          </div>
          <div className={s.photo}>
            <div className={s.imgWrap}>
              <img className={s.img} src={photo} alt={"photo"}></img>
            </div>
          </div>
        </div>

        <div className={s.block}>
          <h1 className={s.bigTitle}> ВИДЫ ПРОГРАММ ОБУЧЕНИЯ ДЛЯ ВЗРОСЛЫХ</h1>
          <div className={s.programs}>
            {programs.map((i: any) => {
              return <ProgramCard program={i} />
            })}
          </div>
        </div>

        <div className={s.block}>
          <h1 className={s.bigTitle}> ВНЕКЛАССНЫЕ АКТИВНОСТИ</h1>
          <div>
            <ul>
              <li>Клубные дни, открытые уроки и мастер-классы, во время которых ученики погружаются в историю и культуру Китая через живое общение с носителями языка и преподавателями.</li>
              <li>Языковые туры и стажировки в Китай и на Тайвань, где студенты общаются напрямую с носителями.</li>
            </ul>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
})
