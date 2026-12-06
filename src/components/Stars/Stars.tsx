import { ChevronLeft } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css/navigation';
import image_1 from "../../assets/images/homePage/stars/stars1.jpg"
import image_2 from "../../assets/images/homePage/stars/stars2.jpg"
import image_3 from "../../assets/images/homePage/stars/stars3.jpg"
import image_4 from "../../assets/images/homePage/stars/stars4.jpg"
import image_5 from "../../assets/images/homePage/stars/stars5.jpg"
import image_6 from "../../assets/images/homePage/stars/stars6.jpg"
import image_7 from "../../assets/images/homePage/stars/stars7.jpg"
import image_8 from "../../assets/images/homePage/stars/stars8.jpg"
import image_9 from "../../assets/images/homePage/stars/stars9.jpg"
import image_10 from "../../assets/images/homePage/stars/stars10.jpg"
import image_11 from "../../assets/images/homePage/stars/stars11.jpeg"
import image_12 from "../../assets/images/homePage/stars/stars12.jpg"
import image_13 from "../../assets/images/homePage/stars/stars13.jpg"
import image_14 from "../../assets/images/homePage/stars/stars14.jpg"
import { Navigation } from "swiper/modules";
const Stars = () => {
    const starsData=[
        {
            id:"1",
            image:image_1,
            name:"تام هیدلستون"
        },
        {
            id:"2",
            image:image_2,
            name:"ان هتوی"
        },
        {
            id:"3",
            image:image_3,
            name:"شان بین"
        },
        {
            id:"4",
            image:image_4,
            name:"جنیفر کانلی"
        },
        {
            id:"5",
            image:image_5,
            name:"جوئل اجرتون"
        },
        {
            id:"6",
            image:image_6,
            name:"امیلی بلانت"
        },
        {
            id:"7",
            image:image_7,
            name:"آدام اسکات"
        },
        {
            id:"8",
            image:image_8,
            name:"ربکا فرگوسن"
        },
        {
            id:"9",
            image:image_9,
            name:"مت دیمن"
        },
        {
            id:"10",
            image:image_10,
            name:"تام هالند"
        },
        {
            id:"11",
            image:image_11,
            name:"زندایا"
        },
        {
            id:"12",
            image:image_12,
            name:"جسی باکلی"
        },
        {
            id:"13",
            image:image_13,
            name:"شان پن"
        },
        {
            id:"14",
            image:image_14,
            name:"مایکل بی جردن"
        },
    ]
    return ( 
        <div className="w-full pb-8 mt-4 lg:mt-12 flex flex-col gap-4 px-7">
            <div className="flex items-center gap-2 text-white text-sm lg:text-lg w-fit cursor-pointer font-semibold hover:text-blueLight">
            <h3>ستارگان</h3>
            <span><ChevronLeft/></span>
            </div>
            <div className="w-full">
                <Swiper 
                slidesPerView={3}
                spaceBetween={5}
                breakpoints={{
                    640:{
                        slidesPerView:4,
                        spaceBetween:10
                    },
                    1024:{
                        slidesPerView:5.1
                    },
                    1280:{
                        slidesPerView:7.1,
                        spaceBetween:15
                    }
                }}
                navigation={true} 
                modules={[Navigation]} 
                className="mySwiper hidden-swiper group/hiddenSwiper
            [&_.swiper-button-next_svg]:group-hover/hiddenSwiper:opacity-100
            [&_.swiper-button-prev_svg]:group-hover/hiddenSwiper:opacity-100">
                    {starsData.map(elem=>{
                        return <SwiperSlide key={elem.id}>
                            <div className="flex flex-col items-center gap-4 font-bold text-white text-xs">
                                <img className="w-full h-full rounded-full" src={elem.image} alt={elem.name} />
                                <h3>{elem.name}</h3>
                            </div>
                            </SwiperSlide>
                    })}
        </Swiper>
                </div>
        </div>
     );
}
 
export default Stars;