import type { BannerProps } from "../../types/Banner";
import Banner from "../Banner/Banner";
import mobileImage1 from "../../assets/images/homePage/banner/bMobile1.jpg"
import mobileImage2 from "../../assets/images/homePage/banner/bMobile8.jpg"
import mobileImage3 from "../../assets/images/seriesPage/banner/bMobile3.jpg"
import mobileImage4 from "../../assets/images/seriesPage/banner/bMobile4.jpg"
import desktopImage1 from "../../assets/images/homePage/banner/bDesktop1.jpg"
import desktopImage2 from "../../assets/images/homePage/banner/bDesktop8.jpg"
import desktopImage3 from "../../assets/images/seriesPage/banner/bDesktop3.jpg"
import desktopImage4 from "../../assets/images/seriesPage/banner/bDesktop4.jpg"
import icon1 from "../../assets/images/homePage/banner/icon1.png"
import icon2 from "../../assets/images/homePage/banner/icon8.png"
import icon3 from "../../assets/images/seriesPage/banner/icon3.png"
import icon4 from "../../assets/images/seriesPage/banner/icon4.png"
const seiesPageBanner = () => {
    const bannerData:BannerProps[]=[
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
            title:"ارباب حلقه ها: حلقه های قدرت",
            text:"فصل سوم به زودی با دوبله اختصاصی نماوا",
            isOut:true,
            commingSoon:null,
            btn:[
                {
                    id:"7",
                    btnText:"ورود و پخش"
                }
            ],
            extraInfo:[] 
        },
        {
            id:"3",
            mobileImage:mobileImage3,
            desktopImage:desktopImage3,
            icon:icon3,
            title:"بلید رانر ۲۰۹۹",
            text:null,
            isOut:true,
            commingSoon:null,
            btn:[
                {
                    id:"8",
                    btnText:"ورود و پخش"
                },
                {
                    id:"9",
                    btnText:"پیش نمایش"
                }
            ],
            extraInfo:[] 
        },
        {
            id:"4",
            mobileImage:mobileImage4,
            desktopImage:desktopImage4,
            icon:icon4,
            title:"شب رو",
            text:null,
            isOut:true,
            commingSoon:null,
            btn:[
                {
                    id:"10",
                    btnText:"ورود و پخش"
                },
                {
                    id:"11",
                    btnText:"پیش نمایش"
                }
            ],
            extraInfo:[] 
        },
    ]
    return ( 
        <Banner bannerInfo={bannerData}/>
     );
}
 
export default seiesPageBanner;