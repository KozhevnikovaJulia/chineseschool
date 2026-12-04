import React from "react"
import s from "./TeacherPage.module.css"
import { Header } from "../../components/Header/Header"
import { useLocation } from "react-router-dom"
import { Footer } from "../../components/Footer/Footer"
import teacher1 from "../../../assets/images/teacher1.jpg"
import teacher2 from "../../../assets/images/teacher2.jpg"
import teacher3 from "../../../assets/images/teacher3.jpg"
import { teachers } from "../../../assets/data/data"

export const TeacherPage = React.memo(() => {
  const pathName = useLocation().pathname
  const teacherName = pathName.split("/")[2]
  const teacher = teachers.find(i => i.pathName === teacherName)
  const flags: Record<string, string> = {
    teacher1,
    teacher2,
    teacher3,
  }

  return (
    <div className={s.wrapper}>
      <Header />
      <div className={s.contentWrapper}>
        <div className={s.imgWrap}>
          <img className={s.img} src={teacher ? flags[teacher.img] : ""} alt={teacher?.name}></img>
        </div>
        <div className={s.discrBlock}>
          <div className={s.title}>{teacher?.name}</div>
          <p className={s.discr}>{teacher?.discr}</p>
        </div>
      </div>
      <Footer />
    </div>
  )
})
