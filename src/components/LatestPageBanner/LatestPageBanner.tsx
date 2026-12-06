import Banner from "../Banner/Banner";
import mobileImage1 from "../../assets/images/latestPage/banner/bMobile1.jpg"
import mobileImage2 from "../../assets/images/latestPage/banner/bMobile2.jpg"
import mobileImage3 from "../../assets/images/latestPage/banner/bMobile3.jpg"
import mobileImage4 from "../../assets/images/latestPage/banner/bMobile4.jpg"
import mobileImage5 from "../../assets/images/latestPage/banner/bMobile5.jpg"
import desktopImage1 from "../../assets/images/latestPage/banner/bDesktop1.jpg"
import desktopImage2 from "../../assets/images/latestPage/banner/bDesktop2.jpg"
import desktopImage3 from "../../assets/images/latestPage/banner/bDesktop3.jpg"
import desktopImage4 from "../../assets/images/latestPage/banner/bDesktop4.jpg"
import desktopImage5 from "../../assets/images/latestPage/banner/bDesktop5.jpg"
import icon1 from "../../assets/images/latestPage/banner/icon1.png"
import icon2 from "../../assets/images/latestPage/banner/icon2.png"
import icon3 from "../../assets/images/latestPage/banner/icon3.png"
import icon4 from "../../assets/images/latestPage/banner/icon4.png"
import icon5 from "../../assets/images/latestPage/banner/icon5.png"
import type { BannerProps } from "../../types/Banner"
const LatestPageBanner = () => {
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
            title:"سقوط نهنگ",
            text:"به زودی با دوبله اختصاصی نماوا",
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
            id:"3",
            mobileImage:mobileImage3,
            desktopImage:desktopImage3,
            icon:icon3,
            title:"حصیری",
            text:null,
            isOut:true,
            commingSoon:null,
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
            title:"حصیری",
            text:null,
            isOut:true,
            commingSoon:null,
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
            id:"4",
            mobileImage:mobileImage4,
            desktopImage:desktopImage4,
            icon:icon4,
            title:"مبارز خیابانی",
            text:"به زودی با دوبله اختصاصی نماوا",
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
            id:"5",
            mobileImage:mobileImage5,
            desktopImage:desktopImage5,
            icon:icon5,
            title:"می توانی همه چیز را ببینی",
            text:"به زودی با دوبله اختصاصی نماوا",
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
    ]
    return ( 
        <Banner bannerInfo={bannerData}/>
     );
}
 
export default LatestPageBanner;