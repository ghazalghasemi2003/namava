import Banner from "../Banner/Banner";
import mobileImage1 from "../../assets/images/livePage/mobileImage1.jpg"
import mobileImage2 from "../../assets/images/livePage/mobileImage2.jpg"
import mobileImage3 from "../../assets/images/livePage/mobileImage3.jpg"
import desktopImage1 from "../../assets/images/livePage/desktopImage1.jpg"
import desktopImage2 from "../../assets/images/livePage/desktopImage2.jpg"
import desktopImage3 from "../../assets/images/livePage/desktopImage3.jpg"
import icon1 from "../../assets/images/livePage/icon1.png"
import icon2 from "../../assets/images/livePage/icon2.png"
import icon3 from "../../assets/images/livePage/icon3.png"
import type { BannerProps } from "../../types/Banner";
const LivePageBanner = () => {
    const bannerData:BannerProps[]=[
    {
            id:"1",
            mobileImage:mobileImage1,
            desktopImage:desktopImage1,
            icon:icon1,
            title:"فوتبال چلسی - لیورپول (گزارش نیما تاجیک)",
            text:"لیگ برتر انگلیس - هفته ۱۴",
            isOut:true,
            commingSoon:"گزارش فارسی",
            btn:[
                {
                    id:"5",
                    btnText:"ورود و پخش"
                },
                {
                    id:"6",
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
            title:"فرمول یک ابوظبی - دور تعیین خط (گزارش پرهام تحصیلی)",
            text:"مسابقات گرند پری ابوظبی 2026",
            isOut:true,
            commingSoon:"گزارش فارسی",
            btn:[
                {
                    id:"5",
                    btnText:"ورود و پخش"
                },
                {
                    id:"6",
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
            id:"3",
            mobileImage:mobileImage3,
            desktopImage:desktopImage3,
            icon:icon3,
            title:"فوتبال منچستر یونایتد - کاونتری (گزارش پویا نظری)",
            text:"لیگ برتر انگلیس - هفته ۱۴",
            isOut:true,
            commingSoon:"گزارش فارسی",
            btn:[
                {
                    id:"5",
                    btnText:"ورود و پخش"
                },
                {
                    id:"6",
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
    }]
    return ( 
        <Banner bannerInfo={bannerData}/>
     );
}
 
export default LivePageBanner;