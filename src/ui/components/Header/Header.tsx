import React, { useEffect, useState } from "react"
import s from "./Header.module.css"
import { useLocation, useNavigate } from "react-router-dom"
import { GrMenu } from "react-icons/gr"
import { ImgButton } from "../common/ImgButton/ImgButton"
import { useMediaQuery } from "../../../hooks/useMediaQuery"
import logo from "../../../assets/images/dragon_moloko.png"
import { Menu } from "../Menu/Menu"
import { tabs } from "../../../assets/data/data"

type PropsType = {}

export const Header = React.memo(({}: PropsType) => {
  const pathName = useLocation().pathname
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const isMobile = useMediaQuery("(max-width: 800px)")

  const onClickTab = (link: string) => {
    navigate(link)
  }
  const onClickBurger = () => {
    setIsMenuOpen(true)
  }
  const onClickHome = () => {
    navigate(`/`)
  }

  return (
    <div className={s.bar}>
      {isMobile ? (
        <div className={s.barContent}>
          <div className={s.logoBlock} onClick={onClickHome}>
            <img src={logo} alt="logo" className={s.logo} />
            <div className={s.phone}>
              <span className={s.name}>Дракон</span>
              +7 (499) 380-88-00
            </div>
          </div>
          {isMenuOpen ? (
            <Menu setIsMenuOpen={setIsMenuOpen} />
          ) : (
            <ImgButton isDisabled={false} onClick={onClickBurger}>
              <GrMenu size={30} className={`${s.faIcon} ${""}`} />
            </ImgButton>
          )}
        </div>
      ) : (
        <div className={s.barContent}>
          <div className={s.logoBlock} onClick={onClickHome}>
            <img src={logo} alt="logo" className={s.logo} />
            <div className={s.phone}>
              <span className={s.name}>Дракон</span> +7 (499) 380-88-00
            </div>
          </div>

          <div className={s.tabs}>
            {tabs.map((i: any) => {
              return (
                <div
                  className={`${pathName === i.link ? s.tab : s.tabNotActive} ${""}`}
                  onClick={() => {
                    onClickTab(i.link)
                  }}
                >
                  {i.tab}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
})
