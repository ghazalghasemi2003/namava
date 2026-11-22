import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import mobileImage1 from "../../assets/images/homePage/banner/bMobile1.jpg"
import mobileImage2 from "../../assets/images/homePage/banner/bMobile2.jpg"
import mobileImage3 from "../../assets/images/homePage/banner/bMobile3.jpg"
import mobileImage4 from "../../assets/images/homePage/banner/bMobile4.jpg"
import mobileImage5 from "../../assets/images/homePage/banner/bMobile5.jpg"
import mobileImage6 from "../../assets/images/homePage/banner/bMobile6.jpg"
import mobileImage7 from "../../assets/images/homePage/banner/bMobile7.jpg"
import mobileImage8 from "../../assets/images/homePage/banner/bMobile8.jpg"
import mobileImage9 from "../../assets/images/homePage/banner/bMobile9.jpg"
import mobileImage10 from "../../assets/images/homePage/banner/bMobile10.jpg"
import desktopImage1 from "../../assets/images/homePage/banner/bDesktop1.jpg"
import desktopImage2 from "../../assets/images/homePage/banner/bDesktop2.jpg"
import desktopImage3 from "../../assets/images/homePage/banner/bDesktop3.jpg"
import desktopImage4 from "../../assets/images/homePage/banner/bDesktop4.jpg"
import desktopImage5 from "../../assets/images/homePage/banner/bDesktop5.jpg"
import desktopImage6 from "../../assets/images/homePage/banner/bDesktop6.jpg"
import desktopImage7 from "../../assets/images/homePage/banner/bDesktop7.jpg"
import desktopImage8 from "../../assets/images/homePage/banner/bDesktop8.jpg"
import desktopImage9 from "../../assets/images/homePage/banner/bDesktop9.jpg"
import desktopImage10 from "../../assets/images/homePage/banner/bDesktop10.jpg"
import icon1 from "../../assets/images/homePage/banner/icon1.png"
import icon2 from "../../assets/images/homePage/banner/icon2.png"
import icon3 from "../../assets/images/homePage/banner/icon3.png"
import icon4 from "../../assets/images/homePage/banner/icon4.png"
import icon5 from "../../assets/images/homePage/banner/icon5.png"
import icon6 from "../../assets/images/homePage/banner/icon6.png"
import icon7 from "../../assets/images/homePage/banner/icon7.png"
import icon8 from "../../assets/images/homePage/banner/icon8.png"
import icon9 from "../../assets/images/homePage/banner/icon9.png"
import icon10 from "../../assets/images/homePage/banner/icon10.png"
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import BannerSlides from "../BannerSlides/BannerSlides";
import type { BannerProps } from "../../types/Banner";
import { Heart } from "lucide-react";
// import { useEffect, useState } from "react";
const Banner = () => {
    // const [showNavigation,setShowNavigation]=useState(window.innerWidth>=1280)
    // const handleResize=()=>{
    //     setShowNavigation(window.innerWidth>=1280)
    // }
    // useEffect(()=>{
    //     window.addEventListener("resize",handleResize)
    //     return ()=>{
    //         window.removeEventListener("resize",handleResize)
    //     }
    // },[])
    const bannerInfo:BannerProps[]=[
        {
            id:"1",
            mobileImage:mobileImage1,
            desktopImage:desktopImage1,
            icon:icon1,
            title:"گنگستر",
            text:"سریال کمدی گنگستر، به زودی و به صورت اختصاصی در نماوا",
            isOut:false,
            commingSoon:"به زودی",
            btn:[
                {
                    id:"28",
                    btnText:"ورود و پخش"
                },
                {
                    id:"11",
                    btnText:"پیش نمایش"
                }
            ],
            extraInfo:[
                {
                    id:"29",
                    text:"12+",
                    bgColor:"bg-yellow-400"
                },
                {
                    id:"30",
                    text:"1 فصل",
                    bgColor:"bg-gray/60"
                },
                {
                    id:"31",
                    text:"1405",
                    bgColor:"bg-gray/60"
                }
            ]
        },
        {
            id:"2",
            mobileImage:mobileImage2,
            desktopImage:desktopImage2,
            icon:icon2,
            title:"در حال و هوای جی تی ای",
            text:null,
            isOut:true,
            commingSoon:null,
            btn:[
                {
                    id:"12",
                    btnText:"مشاهده فیلم ها"
                }
            ],
            extraInfo:[]         
        },
        {
            id:"3",
            mobileImage:mobileImage3,
            desktopImage:desktopImage3,
            icon:icon3,
            title:"رازهای ماندگاری",
            text:"پنج شنبه ها ساعت ۲۰ به صورت اختصاصی در نماوا",
            isOut:true,
            commingSoon:null,
            btn:[
                {
                    id:"13",
                    btnText:"ورود و پخش"
                },
                {
                    id:"14",
                    btnText:"پیش نمایش"
                }
            ],
            extraInfo:[
                {
                    id:"32",
                    text:"7+",
                    bgColor:"bg-yellow-400"
                },
                {
                    id:"33",
                    text:"1 فصل",
                    bgColor:"bg-gray/60"
                },
                {
                    id:"34",
                    text:"1405",
                    bgColor:"bg-gray/60"
                },
                {
                    id:"35",
                    text:"89%",
                    bgColor:"bg-gray/60",
                    icon:<Heart/>
                },
            ] 
        },
        {
            id:"4",
            mobileImage:mobileImage4,
            desktopImage:desktopImage4,
            icon:icon4,
            title:"مدن",
            text:"به زودی با دوبله اختصاصی نماوا",
            isOut:true,
            commingSoon:null,
            btn:[
                {
                    id:"15",
                    btnText:"ورود و پخش"
                },
                {
                    id:"16",
                    btnText:"پیش نمایش"
                }
            ],
            extraInfo:[]  
        },
        {
            id:"5",
            mobileImage:mobileImage5,
            desktopImage:desktopImage5,
            icon:icon5,
            title:"قلب هیولا",
            text:"هم اکنون با دوبله اختصاصی نماوا",
            isOut:true,
            commingSoon:null,
            btn:[
                {
                    id:"17",
                    btnText:"ورود و پخش"
                },
                {
                    id:"18",
                    btnText:"پیش نمایش"
                }
            ],
            extraInfo:[]  
        },
        {
            id:"6",
            mobileImage:mobileImage6,
            desktopImage:desktopImage6,
            icon:icon6,
            title:"استعداد جنایت",
            text:null,
            isOut:true,
            commingSoon:null,
            btn:[
                {
                    id:"19",
                    btnText:"ورود و پخش"
                },
                {
                    id:"20",
                    btnText:"پیش نمایش"
                }
            ],
            extraInfo:[]  
        },
        {
            id:"7",
            mobileImage:mobileImage7,
            desktopImage:desktopImage7,
            icon:icon7,
            title:"اودیسه",
            isOut:true,
            text:"هم اکنون با دوبله اختصاصی نماوا",
            commingSoon:null,
            btn:[
                {
                    id:"21",
                    btnText:"ورود و پخش"
                },
                {
                    id:"22",
                    btnText:"پیش نمایش"
                }
            ],
            extraInfo:[]  
        },
        {
            id:"8",
            mobileImage:mobileImage8,
            desktopImage:desktopImage8,
            icon:icon8,
            title:"ارباب حلقه ها: حلقه های قدرت",
            text:"فصل سوم به زودی با دوبله اختصاصی نماوا",
            isOut:true,
            commingSoon:null,
            btn:[
                {
                    id:"23",
                    btnText:"ورود و پخش"
                }
            ],
            extraInfo:[] 
        },
        {
            id:"9",
            mobileImage:mobileImage9,
            desktopImage:desktopImage9,
            icon:icon9,
            title:"ستاره های سگی",
            text:"هم اکنون با دوبله اختصاصی نماوا",
            isOut:true,
            commingSoon:null,
            btn:[
                {
                    id:"24",
                    btnText:"ورود و پخش"
                },
                {
                    id:"25",
                    btnText:"پیش نمایش"
                }
            ],
            extraInfo:[] 
        },
        {
            id:"10",
            mobileImage:mobileImage10,
            desktopImage:desktopImage10,
            icon:icon10,
            title:"رزیدنت ایول",
            text:"هم اکنون با دوبله اختصاصی نماوا",
            isOut:true,
            commingSoon:null,
            btn:[
                {
                    id:"26",
                    btnText:"ورود و پخش"
                },
                {
                    id:"27",
                    btnText:"پیش نمایش"
                }
            ],
            extraInfo:[] 
        },
    ]
    return ( 
        <>
            <div className="w-full h-150 sm:h-108 md:h-120 lg:h-146 xl:h-184 relative -top-26 xl:-top-24">
            <Swiper 
            effect={'fade'}
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[EffectFade, Navigation, Pagination,Autoplay]}
        className="mySwiper w-full h-full"
      >
        {bannerInfo.map(banner=>{
            return <SwiperSlide key={banner.id}>
                <BannerSlides banner={banner}/>
            </SwiperSlide>
        })}
      </Swiper>
      
        </div>
        </>
     );
}
 
export default Banner;
