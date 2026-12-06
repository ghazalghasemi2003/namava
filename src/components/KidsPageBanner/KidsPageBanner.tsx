import Banner from "../Banner/Banner";
import mobileImage1 from "../../assets/images/kidsPage/banner/mobileImage1.jpg"
import mobileImage2 from "../../assets/images/kidsPage/banner/mobileImage2.jpg"
import mobileImage3 from "../../assets/images/kidsPage/banner/mobileImage3.jpg"
import desktopImage1 from "../../assets/images/kidsPage/banner/desktopImage1.jpg"
import desktopImage2 from "../../assets/images/kidsPage/banner/desktopImage2.jpg"
import desktopImage3 from "../../assets/images/kidsPage/banner/desktopImage3.jpg"
import icon1 from "../../assets/images/kidsPage/banner/icon1.png"
import icon2 from "../../assets/images/kidsPage/banner/icon2.png"
import icon3 from "../../assets/images/kidsPage/banner/icon3.png"
import type { BannerProps } from "../../types/Banner";
const KidsPageBanner = () => {
    const bannerData:BannerProps[]=[
    {
            id:"1",
            mobileImage:mobileImage1,
            desktopImage:desktopImage1,
            icon:icon1,
            title:"مامبو جامبو: غول کوچولو",
            text:null,
            isOut:true,
            commingSoon:null,
            btn:[
                {
                    id:"4",
                    btnText:"ورود و پخش"
                },
                {
                    id:"5",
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
            title:"جزیره فراموش شده",
            text:null,
            isOut:true,
            commingSoon:null,
            btn:[
                {
                    id:"6",
                    btnText:"ورود و پخش"
                },
                {
                    id:"7",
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
            title:"مسابقه رالی از پاریس تا اهرام مصر",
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
    }
    ]
    return ( <Banner bannerInfo={bannerData}/> );
}
 
export default KidsPageBanner;