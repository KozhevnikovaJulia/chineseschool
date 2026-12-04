import React from "react"
import s from "./BlogPage.module.css"
import { Header } from "../../components/Header/Header"
import { useAppStore } from "../../../store/app.store"
import { Footer } from "../../components/Footer/Footer"
import pic1 from "../../../assets/images/pic1.jpg"
import pic2 from "../../../assets/images/pic2.webp"
import pic3 from "../../../assets/images/pic3.webp"
import pic4 from "../../../assets/images/pic4.jpg"
import pic5 from "../../../assets/images/pic5.jpg"
import pic6 from "../../../assets/images/pic6.webp"
import { useNavigate } from "react-router-dom"
import { articles } from "../../../assets/data/data"

export const BlogPage = React.memo(() => {
  const navigate = useNavigate()
  const { setCurrentArticle } = useAppStore()

  const flags: Record<string, string> = {
    pic1,
    pic2,
    pic3,
    pic4,
    pic5,
    pic6,
  }
  const onClickArticle = (title: string) => {
    navigate("/article")
    setCurrentArticle(title)
  }
  return (
    <div className={s.wrapper}>
      <Header />

      <div className={s.contentWrapper}>
        <h1 className={s.bigTitle}>БЛОГ</h1>
        {articles.map((i: any) => {
          return (
            <div className={s.article} onClick={() => onClickArticle(i.title)}>
              <div className={s.imgWrap}>
                <img className={s.img} src={flags[i.picture]} alt={"picture"}></img>
              </div>
              <div className={s.articleContent}>
                <div className={s.title}>{i.title}</div>
                <div className={s.articleDiscr}>{i.discr}</div>
              </div>
            </div>
          )
        })}
      </div>
      <Footer />
    </div>
  )
})
