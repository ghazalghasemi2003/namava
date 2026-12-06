import { Autoplay, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import image_1 from "../../assets/images/floatingSwiper/gangester1.jpg"
import image_2 from "../../assets/images/floatingSwiper/gangester2.jpg"
import image_3 from "../../assets/images/floatingSwiper/gangester3.jpg"
import image_4 from "../../assets/images/floatingSwiper/gangester4.jpg"
import image_5 from "../../assets/images/floatingSwiper/gangester5.jpg"
import image_6 from "../../assets/images/floatingSwiper/gangester6.jpg"
import image_7 from "../../assets/images/floatingSwiper/gangester7.jpg"
import image_8 from "../../assets/images/floatingSwiper/gangester8.jpg"
import image_9 from "../../assets/images/floatingSwiper/gangester9.jpg"
import image_10 from "../../assets/images/floatingSwiper/gangester10.jpg"
import image_11 from "../../assets/images/floatingSwiper/gangester.jpg"
import 'swiper/css';
import 'swiper/css/effect-fade';
const FloatingSwiper = () => {
    const floatingSwiperData=[
        {
            id:"1",
            image:image_11
        },
        {
            id:"2",
            image:image_1
        },
        {
            id:"3",
            image:image_2
        },
        {
            id:"4",
            image:image_3
        },
        {
            id:"5",
            image:image_4
        },
        {
            id:"6",
            image:image_5
        },
        {
            id:"7",
            image:image_6
        },
        {
            id:"8",
            image:image_7
        },
        {
            id:"9",
            image:image_8
        },
        {
            id:"10",
            image:image_9
        },
        {
            id:"11",
            image:image_10
        },
    ]
    return ( 
        <div className="w-25 h-25 rounded-full bg-red-500 fixed bottom-12 right-8 z-35 overflow-hidden">
            <Swiper
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        effect={'fade'}
        modules={[Autoplay,EffectFade]}
        className="mySwiper bg-pink-600 w-full h-full"
      >
        {floatingSwiperData.map(elem=>{
            return <SwiperSlide key={elem.id}><img src={elem.image} alt="گنگستر" /></SwiperSlide>
        })}
      </Swiper>
        </div>
     );
}
 
export default FloatingSwiper;