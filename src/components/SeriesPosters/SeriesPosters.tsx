import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css/navigation';
import image_1 from "../../assets/images/homePage/seriesPoster/seriesPoster1.jpg"
import image_2 from "../../assets/images/homePage/seriesPoster/seriesPoster2.jpg"
import image_3 from "../../assets/images/homePage/seriesPoster/seriesPoster3.jpg"
import image_4 from "../../assets/images/homePage/seriesPoster/seriesPoster4.jpg"
import image_5 from "../../assets/images/homePage/seriesPoster/seriesPoster5.jpg"
import image_6 from "../../assets/images/homePage/seriesPoster/seriesPoster6.jpg"
import image_7 from "../../assets/images/homePage/seriesPoster/seriesPoster7.jpg"
const SeriesPosters = () => {
    const seriesPosterData=[
        {
            id:"1",
            image:image_1,
            title:"مجموعه فیلم‌های دنیای مردگان"
        },
        {
            id:"2",
            image:image_2,
            title:"مجموعه فیلم‌های غارتگر"
        },
        {
            id:"3",
            image:image_3,
            title:"مجموعه فیلم‌های پینوکیو"
        },
        {
            id:"4",
            image:image_4,
            title:"مجموعه فیلم‌های مرد عنکبوتی"
        },
        {
            id:"5",
            image:image_5,
            title:"مجموعه فیلم‌های زوتوپیا"
        },
        {
            id:"6",
            image:image_6,
            title:"مجموعه فیلم‌های چاقوکشی"
        },
        {
            id:"7",
            image:image_7,
            title:"مجموعه فیلم‌های آن"
        },
    ]
    return ( 
        <div className="w-full pb-8 mt-4 lg:mt-12 flex flex-col gap-4 px-7">
            <Swiper 
            slidesPerView={1.5}
            spaceBetween={10}
            breakpoints={{
                640:{
                    slidesPerView:2.1
                },
                1024:{
                    slidesPerView:2.5
                },
                1280:{
                    slidesPerView:3.5
                }
            }}
            navigation={true} 
            modules={[Navigation]} 
            className="mySwiper hidden-swiper group/hiddenSwiper w-full
            [&_.swiper-button-next_svg]:group-hover/hiddenSwiper:opacity-100
            [&_.swiper-button-prev_svg]:group-hover/hiddenSwiper:opacity-100">
                {seriesPosterData.map(elem=>{
                    return <SwiperSlide className="text-white text-xs">
                        <div className="w-full flex flex-col gap-2">
                            <img className="w-full" src={elem.image} alt={elem.title} />
                            <span>{elem.title}</span>
                        </div>
                    </SwiperSlide>
                })}
            </Swiper>
        </div>
     );
}
 
export default SeriesPosters;