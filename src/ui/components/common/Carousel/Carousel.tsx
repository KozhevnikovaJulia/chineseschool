import { useState } from "react"
import s from "./Carousel.module.css"
import ReactSimplyCarousel from "react-simply-carousel"
import { FiChevronRight } from "react-icons/fi"
import { FiChevronLeft } from "react-icons/fi"
import { useMediaQuery } from "../../../../hooks/useMediaQuery"

type PropsType = {
  data: any
  setIsFormOpen: (value: boolean) => void
}

export const Carousel = ({ data, setIsFormOpen }: PropsType) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)
  const isMobile = useMediaQuery("(max-width: 800px)")

  return (
    <div className={s.wrapper}>
      <ReactSimplyCarousel
        activeSlideIndex={activeSlideIndex}
        onRequestChange={setActiveSlideIndex}
        itemsToShow={1}
        itemsToScroll={1}
        autoplay={true}
        autoplayDelay={5000}
        hideNavIfAllVisible={false}
        disableNavIfAllVisible={false}
        disableNavIfEdgeVisible={false}
        forwardBtnProps={{
          style: {
            backgroundColor: "inherit",
            border: "none",
            color: "white",
            cursor: "pointer",
            position: "absolute",
            right: isMobile ? "10px" : "50px",
            top: "40%",
            zIndex: 2000,
          },
          show: true,
          children: <FiChevronRight size={50} className={s.faIcon} />,
        }}
        backwardBtnProps={{
          style: {
            backgroundColor: "inherit",
            border: "none",
            color: "white",
            cursor: "pointer",
            position: "absolute",
            left: isMobile ? "10px" : "50px",
            top: "40%",
            zIndex: 1000,
          },
          show: true,

          children: <FiChevronLeft size={50} className={s.faIcon} />,
        }}
        responsiveProps={[
          {
            itemsToShow: 1,
            itemsToScroll: 1,
            // minWidth: 768,
          },
        ]}
        speed={600}
        easing={"ease-in-out"}
      >
        {data.map((i: any) => {
          return (
            <div className={s.imgWrap}>
              <img src={i.icon} alt="logo" className={s.img} />
              <div className={s.overlay}>
                <h2 className={s.overlayTitle}>Изучайте китайский с нами</h2>
                <p className={s.overlayText}>Индивидуальные или групповые занятия, онлайн или офлайн — выберите свой формат.</p>

                <button
                  className={s.overlayBtn}
                  onClick={() => {
                    setIsFormOpen(true)
                  }}
                >
                  Записаться
                </button>
              </div>
            </div>
          )
        })}
      </ReactSimplyCarousel>
    </div>
  )
}
