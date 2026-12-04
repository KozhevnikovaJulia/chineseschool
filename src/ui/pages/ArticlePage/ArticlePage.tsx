import React, { useEffect, useRef, useState } from "react"
import s from "./ArticlePage.module.css"
import { Header } from "../../components/Header/Header"
import { useAppStore } from "../../../store/app.store"
import { Footer } from "../../components/Footer/Footer"
import { MainButton } from "../../components/common/MainButton/MainButton"
import { articles } from "../../../assets/data/data"

type PropsType = {
  setIsFormOpen: (value: boolean) => void
}

export const ArticlePage = React.memo(({ setIsFormOpen }: PropsType) => {
  const { currentArticle } = useAppStore()

  const currentArticleData = articles.find((i: any) => i.title === currentArticle)
  const findClass = (type: string) => {
    if (type === "subtitle") {
      return s.subtitle
    } else if (type === "subsubtitle") {
      return s.subsubtitle
    } else {
      return s.par
    }
  }
  return (
    <div className={s.wrapper}>
      <Header />

      <div className={s.contentWrapper}>
        <h1 className={s.bigTitle}>{currentArticleData?.title}</h1>
        <div>
          {currentArticleData?.text.map((i: any) => {
            return <div className={findClass(i.type)}>{i.content}</div>
          })}
        </div>
        <div className={s.btn}>
          <MainButton
            isDisabled={false}
            onClick={() => {
              setIsFormOpen(true)
            }}
            title={"Оставить заявку на обучение"}
          />
        </div>
      </div>
      <Footer />
    </div>
  )
})
