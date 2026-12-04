import React from "react"
import s from "./Menu.module.css"
import { IoMdClose } from "react-icons/io"
import { useNavigate } from "react-router-dom"
import { tabs } from "../../../assets/data/data"

type PropsType = {
  setIsMenuOpen: (value: boolean) => void
}

export const Menu = React.memo(({ setIsMenuOpen }: PropsType) => {
  const navigate = useNavigate()

  const onClickCloseBar = () => {
    setIsMenuOpen(false)
  }

  const onClickTab = (link: string) => {
    navigate(link)
  }

  const handleOverlayClick = () => {
    setIsMenuOpen(false)
  }

  const handleContentClick = (e: React.MouseEvent) => {
    e.stopPropagation()
  }

  return (
    <div className={s.menu} onClick={handleOverlayClick}>
      <div className={s.menuContent} onClick={handleContentClick}>
        <IoMdClose size={30} className={s.icon} onClick={onClickCloseBar} />

        <div className={s.tabs}>
          {tabs.map((i: any) => {
            return (
              <span
                className={i.isActive ? `${s.tab} ${s.isActive}` : s.tab}
                onClick={() => {
                  onClickTab(i.link)
                }}
              >
                {i.tab}
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
})
