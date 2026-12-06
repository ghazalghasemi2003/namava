import type { BannerProps } from "../../types/Banner";
import Banner from "../Banner/Banner";
import mobileImage2 from "../../assets/images/homePage/banner/bMobile2.jpg"
import mobileImage4 from "../../assets/images/homePage/banner/bMobile4.jpg"
import mobileImage5 from "../../assets/images/homePage/banner/bMobile5.jpg"
import mobileImage6 from "../../assets/images/homePage/banner/bMobile6.jpg"
import mobileImage7 from "../../assets/images/homePage/banner/bMobile7.jpg"
import desktopImage2 from "../../assets/images/homePage/banner/bDesktop2.jpg"
import desktopImage4 from "../../assets/images/homePage/banner/bDesktop4.jpg"
import desktopImage5 from "../../assets/images/homePage/banner/bDesktop5.jpg"
import desktopImage6 from "../../assets/images/homePage/banner/bDesktop6.jpg"
import desktopImage7 from "../../assets/images/homePage/banner/bDesktop7.jpg"
import icon2 from "../../assets/images/homePage/banner/icon2.png"
import icon4 from "../../assets/images/homePage/banner/icon4.png"
import icon5 from "../../assets/images/homePage/banner/icon5.png"
import icon6 from "../../assets/images/homePage/banner/icon6.png"
import icon7 from "../../assets/images/homePage/banner/icon7.png"
const MoviePageBanner = () => {
    const bannerData:BannerProps[]=[
        {
                    id:"1",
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
            id:"2",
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
            id:"3",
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
            id:"4",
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
            id:"5",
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
        }
    ]
    return ( 
        <Banner bannerInfo={bannerData}/>
     );
}
 
export default MoviePageBanner;