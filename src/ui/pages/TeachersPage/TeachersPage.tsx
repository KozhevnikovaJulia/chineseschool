import React from "react"
import s from "./TeachersPage.module.css"
import { Header } from "../../components/Header/Header"
import { useNavigate } from "react-router-dom"
import { Footer } from "../../components/Footer/Footer"
import teacher1 from "../../../assets/images/teacher1.jpg"
import teacher2 from "../../../assets/images/teacher2.jpg"
import teacher3 from "../../../assets/images/teacher3.jpg"
import { teachers } from "../../../assets/data/data"

export const TeachersPage = React.memo(() => {
  const navigate = useNavigate()

  const onClickTeacher = (pathName: string) => {
    navigate(`/teacher/${pathName}`)
  }
  const flags: Record<string, string> = {
    teacher1,
    teacher2,
    teacher3,
  }
  return (
    <div className={s.wrapper}>
      <Header />

      <div className={s.contentWrapper}>
        <h1 className={s.bigTitle}>ПРЕПОДАВАТЕЛИ</h1>
        <p>Знакомьтесь с нашими преподавателями – сердцем нашей Школы Китайского Языка! Наш коллектив состоит из опытных и страстно преданных своему делу педагогов, которые являются носителями языка и имеют профессиональное образование в области преподавания китайского языка как иностранного. Каждый из наших учителей обладает уникальным стилем обучения и стремится создать динамичную и вовлекающую обучающую среду.</p>
        <div className={s.skills}>
          <div className={s.skill}>
            <div className={s.title}>ПРОФЕССИОНАЛИЗМ И ОПЫТ</div>
            <p>Наши преподаватели не только имеют высокую квалификацию, но и регулярно проходят дополнительное обучение, чтобы быть в курсе последних методик и тенденций в обучении китайскому языку. Они используют инновационные подходы и обучающие материалы для обеспечения эффективного обучения студентов всех возрастов.</p>
          </div>

          <div className={s.skill}>
            <div className={s.title}>ИНДИВИДУАЛЬНЫЙ ПОДХОД</div>
            <p>Мы верим в индивидуальный подход к каждому студенту. Наши педагоги внимательно относятся к потребностям и целям учащихся, адаптируя учебный план и методы обучения для достижения лучших результатов.</p>
          </div>

          <div className={s.skill}>
            <div className={s.title}>МЕЖКУЛЬТУРНОЕ ОБЩЕНИЕ</div>
            <p>Обучение в нашей школе – это не только изучение языка, но и погружение в культуру Китая. Преподаватели делятся своими знаниями и опытом, чтобы студенты могли лучше понимать и ценить китайскую культуру и обычаи.</p>
          </div>
        </div>
        <div className={s.photos}>
          {teachers.map(i => {
            return (
              <div className={s.imgWrap} onClick={() => onClickTeacher(i.pathName)}>
                <img className={s.img} src={flags[i.img]} alt={i.name}></img>
              </div>
            )
          })}
        </div>
      </div>
      <Footer />
    </div>
  )
})
