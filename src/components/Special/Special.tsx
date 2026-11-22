import { ChevronLeft, ChevronRight, Play, VolumeOff } from "lucide-react";
import sepecialImage1 from "../../assets/images/homePage/special/s1.jpg"
import sepecialImage2 from "../../assets/images/homePage/special/s2.jpg"
import sepecialImage3 from "../../assets/images/homePage/special/s3.jpg"
import sepecialImage4 from "../../assets/images/homePage/special/s4.jpg"
import sepecialImage5 from "../../assets/images/homePage/special/s5.jpg"
import sepecialImage6 from "../../assets/images/homePage/special/s6.jpg"
import sepecialImage7 from "../../assets/images/homePage/special/s7.jpg"
import sepecialImage8 from "../../assets/images/homePage/special/s8.jpg"
import sepecialImage9 from "../../assets/images/homePage/special/s9.jpg"
import sepecialImage10 from "../../assets/images/homePage/special/s10.jpg"
import sepecialImage11 from "../../assets/images/homePage/special/s11.jpg"
import sepecialImage12 from "../../assets/images/homePage/special/s12.jpg"
import specialVideo1 from "../../assets/videos/homePage/special/sv1.mp4"
import specialVideo2 from "../../assets/videos/homePage/special/sv2.mp4"
import specialVideo3 from "../../assets/videos/homePage/special/sv3.mp4"
import specialVideo4 from "../../assets/videos/homePage/special/sv4.mp4"
import specialVideo5 from "../../assets/videos/homePage/special/sv5.mp4"
import specialVideo6 from "../../assets/videos/homePage/special/sv6.mp4"
import specialVideo7 from "../../assets/videos/homePage/special/sv7.mp4"
import specialVideo8 from "../../assets/videos/homePage/special/sv8.mp4"
import specialVideo9 from "../../assets/videos/homePage/special/sv9.mp4"
import specialVideo10 from "../../assets/videos/homePage/special/sv10.mp4"
import specialVideo11 from "../../assets/videos/homePage/special/sv11.mp4"
import specialVideo12 from "../../assets/videos/homePage/special/sv12.mp4"
import { useState } from "react";
const Special = () => {
    const [videoVisible,setVideoVisible]=useState<null|string>(null)
    const handleVideoVisible=(id:string)=>{
        setVideoVisible(id)
    }
    const handleVideoHide=()=>{
        setVideoVisible(null)
    }
    const sepcialMovies=[
        {
            id:"1",
            image:sepecialImage1,
            video:specialVideo1,
            title:"گنگستر",
        },
        {
            id:"2",
            image:sepecialImage2,
            video:specialVideo2,
            title:"قلب هیولا",
            
        },
        {
            id:"3",
            image:sepecialImage3,
            video:specialVideo3,
            title:"مدن"
        },
        {
            id:"4",
            image:sepecialImage4,
            video:specialVideo4,
            title:"اودیسه"
        },
        {
            id:"5",
            image:sepecialImage5,
            video:specialVideo5,
            title:"رازهای ماندگاری"
        },
        {
            id:"6",
            image:sepecialImage6,
            video:specialVideo6,
            title:"استعداد جنایت"
        },
        {
            id:"7",
            image:sepecialImage7,
            video:specialVideo7,
            title:"ارباب حلقه ها: حلقه های قدرت"
        },
        {
            id:"8",
            image:sepecialImage8,
            video:specialVideo8,
            title:"ستاره های سگی"
        },
        {
            id:"9",
            image:sepecialImage9,
            video:specialVideo9,
            title:"زیر آب"
        },
        {
            id:"10",
            image:sepecialImage10,
            video:specialVideo10,
            title:"رزیدنت ایول"
        },
        {
            id:"11",
            image:sepecialImage11,
            video:specialVideo11,
            title:"اتفاقات عجیب: داستان هایی از سال 85"
        },
        {
            id:"12",
            image:sepecialImage12,
            video:specialVideo12,
            title:"بره ناقلا: هیولای ماسی باتم"
        }
    ]
    return ( 
        <div className="w-full px-7 flex flex-col gap-4 -mt-25">
            <div className="flex items-center gap-2 text-white w-fit cursor-pointer">
                <h3>ویژه</h3>
                <span><ChevronLeft/></span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {sepcialMovies.map((elem,index)=>{
                    return <div key={elem.id} onMouseEnter={()=>handleVideoVisible(elem.id)} onMouseLeave={handleVideoHide} className={`w-full h-40 sm:h-34.5 md:h-42 lg:h-37 xl:h-40 rounded ${index>=4 && index<8?"hidden sm:block":""} ${index>=8?"hidden lg:block":""}`}>
                        <img className={`w-full h-full object-cover rounded xl:hidden`} src={elem.image} alt={elem.title} />
                        <div data-scale className={`w-full h-full relative rounded hidden xl:block transition-all duration-1000 ${(videoVisible==elem.id)?"scale-[1.2] z-30":"z-20"} ${videoVisible==elem.id && index<4?"translate-y-4":""} ${videoVisible === elem.id && index % 4 === 0?"-translate-x-8":""} ${videoVisible === elem.id && index % 4 === 3?"translate-x-8":""} ${videoVisible===elem.id && (7<index && index<12)?"-translate-y-4":""}`}>
                            <video className="w-full h-full object-cover rounded" poster={elem.image} src={elem.video}></video>
                            <div className={`absolute z-10 bg-black/80 backdrop-blur-2xl w-full py-1 px-2 top-full flex items-center justify-between gap-1 text-white rounded-b transition-all duration-1000 ${videoVisible==elem.id?"opacit-100":"opacity-0"}`}>
                                <div className="flex items-center gap-1">
                                    <span><ChevronRight/></span>
                                <div className="flex flex-col">
                                    <span className="text-xs">{elem.title}</span>
                                    <div className="flex items-center gap-2 *:bg-black/50">
                                    </div>
                                </div>
                                </div>
                                <div className="flex items-center gap-1 *:bg-white/40 *:p-3 *:rounded-full">
                                    <span><VolumeOff size={18}/></span>
                                    <span><Play size={18}/></span>
                                </div>
                            </div>
                        </div>
                    </div>
                })}
            </div>
        </div>
     );
}
 
export default Special;
