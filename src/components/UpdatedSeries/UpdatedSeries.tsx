import { ChevronLeft, Play } from "lucide-react";
import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css/navigation';
import image_1 from "../../assets/images/homePage/updatedSeries/us1.jpg"
import image_2 from "../../assets/images/homePage/updatedSeries/us2.jpg"
import image_3 from "../../assets/images/homePage/updatedSeries/us3.jpg"
import image_4 from "../../assets/images/homePage/updatedSeries/us4.jpg"
import image_5 from "../../assets/images/homePage/updatedSeries/us5.jpg"
import image_6 from "../../assets/images/homePage/updatedSeries/us6.jpg"
import image_7 from "../../assets/images/homePage/updatedSeries/us7.jpg"
import { Link } from "react-router-dom";
const UpdatedSeries = () => {
    const updatedSeriesData=[
        {
            id:"1",
            image:image_1,
            title:"ماه لالا",
            episode:"فصل 1 قسمت 72"
        },
        {
            id:"2",
            image:image_2,
            title:"وان پیس",
            episode:"فصل 1 قسمت 1030"
        },
        {
            id:"3",
            image:image_3,
            title:"این دریا طغیان خواهد کرد",
            episode:"فصل 1 قسمت 15"
        },
        {
            id:"4",
            image:image_4,
            title:"من تو را می شناسم",
            episode:"فصل 1 قسمت 4"
        },
        {
            id:"5",
            image:image_5,
            title:"عشق و روزگار",
            episode:"فصل 1 قسمت 6"
        },
        {
            id:"6",
            image:image_6,
            title:"تشکیلات",
            episode:"فصل 5 قسمت 29 و 30"
        },
        {
            id:"7",
            image:image_7,
            title:"بتمن: شوالیه شنل دار",
            episode:"فصل 2 قسمت 10"
        },
    ]
    return ( <div className="w-full pb-8 mt-4 lg:mt-12 flex flex-col gap-4 px-7">
        <div className="flex items-center gap-2 text-white text-sm lg:text-lg w-fit cursor-pointer font-semibold hover:text-blueLight">
            <h3>سریال های به روز شده</h3>
            <span><ChevronLeft/></span>
        </div>
        <div className="w-full">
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
            className="mySwiper hidden-swiper group/hiddenSwiper
            [&_.swiper-button-next_svg]:group-hover/hiddenSwiper:opacity-100
            [&_.swiper-button-prev_svg]:group-hover/hiddenSwiper:opacity-100">
                {updatedSeriesData.map(elem=>{
                    return <SwiperSlide className="w-full h-33! sm:h-48.25! md:h-59! relative font-bold rounded-lg overflow-hidden group">
                        <Link to="/login">
                            <img className="w-full h-full block object-cover" src={elem.image} alt={elem.title} />
                        <div className="absolute top-0 w-full h-full bg-gray/50 flex flex-col justify-end gap-2 p-2 text-[10px] text-white lg:text-sm">
                        <span>{elem.title}</span>
                        <span>{elem.episode}</span>
                        </div>
                        <div className="absolute top-0 w-full h-full flex items-center justify-center xl:opacity-0 xl:group-hover:opacity-100 transition-all duration-300">
                            <div className="bg-white rounded-full p-2 xl:p-4"><Play className="w-4 h-4 xl:w-8 xl:h-8" color="black"/></div>
                        </div>
                        </Link>
                    </SwiperSlide>
                })}
            </Swiper>
        </div>
    </div> );
}
 
export default UpdatedSeries;