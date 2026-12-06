import { ChevronLeft } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
interface props{
    title:string;
    program:program[]
}
interface program{
    id:string;
    title:string;
    isLive:boolean;
    oncommingDate:null|string;
    language:string;
    image:string;
}
const LivePrograms = ({title,program}:props) => {
    return ( 
        <div className="w-full flex flex-col gap-4 mt-4 pr-7">
        <div className="flex items-center gap-2 text-white text-sm w-fit cursor-pointer">
            <h3>{title}</h3>
            <span><ChevronLeft/></span>
        </div>
        <div className="w-full">
            <Swiper
            spaceBetween={9}
            slidesPerView={1.1}
            breakpoints={{
                640:{
                    spaceBetween:15,
                    slidesPerView:1.5
                },
                1024:{
                slidesPerView:2.1
                },
                1280:{
                slidesPerView:2.5
                }
            }}
            className="mySwiper w-full">
        {program.map(elem=>{
            return <SwiperSlide className="border  bg-[#222327] rounded-md overflow-hidden">
                <div className="flex flex-col gap-2 md:gap-4">
                    <img className="w-full h-38 sm:h-40.75 md:h-49.5 lg:h-55" src={elem.image} alt="" />
                <div className="flex flex-col gap-3 md:gap-4 px-3 pb-4">
                    <span className="text-white text-xs lg:text-sm">{elem.title}</span>
                {elem.isLive
                    ?<span className="text-red-500 text-xs lg:text-sm">درحال پخش</span>
                    :<span className="text-xs text-white lg:text-sm">{elem.oncommingDate}</span>
                }
                <span className="text-xs lg:text-sm text-blueLight bg-black/30 px-2 py-1 rounded-xl border border-bluelitext-blueLight w-fit">{elem.language}</span>
                </div>
                </div>
            </SwiperSlide>
        })}
      </Swiper>
        </div>
    </div>
     );
}
 
export default LivePrograms;