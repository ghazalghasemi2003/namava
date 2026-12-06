import { useState } from "react";
import MediaSlider from "../MediaSlider/MediaSlider";
import mediaImage1 from "../../assets/images/seriesPage/miniSeries/mediaImage1.jpg"
import mediaImage2 from "../../assets/images/seriesPage/miniSeries/mediaImage2.jpg"
import mediaImage3 from "../../assets/images/seriesPage/miniSeries/mediaImage3.jpg"
import mediaImage4 from "../../assets/images/seriesPage/miniSeries/mediaImage4.jpg"
import mediaImage5 from "../../assets/images/seriesPage/miniSeries/mediaImage5.jpg"
import mediaImage6 from "../../assets/images/seriesPage/miniSeries/mediaImage6.jpg"
import mediaImage7 from "../../assets/images/seriesPage/miniSeries/mediaImage7.jpg"
import mediaImage8 from "../../assets/images/seriesPage/miniSeries/mediaImage8.jpg"
import mediaImage9 from "../../assets/images/seriesPage/miniSeries/mediaImage9.jpg"
import mediaPosterImage1 from "../../assets/images/seriesPage/miniSeries/mediaPosterImage1.jpg"
import mediaPosterImage2 from "../../assets/images/seriesPage/miniSeries/mediaPosterImage2.jpg"
import mediaPosterImage3 from "../../assets/images/seriesPage/miniSeries/mediaPosterImage3.jpg"
import mediaPosterImage4 from "../../assets/images/seriesPage/miniSeries/mediaPosterImage4.jpg"
import mediaPosterImage5 from "../../assets/images/seriesPage/miniSeries/mediaPosterImage5.jpg"
import mediaPosterImage6 from "../../assets/images/seriesPage/miniSeries/mediaPosterImage6.jpg"
import mediaPosterImage7 from "../../assets/images/seriesPage/miniSeries/mediaPosterImage7.jpg"
import mediaPosterImage8 from "../../assets/images/seriesPage/miniSeries/mediaPosterImage8.jpg"
import mediaPosterImage9 from "../../assets/images/seriesPage/miniSeries/mediaPosterImage9.jpg"

const MiniSeries = () => {
    const mediaData=[
        {
            id:"1",
            image:mediaImage1,
            posterImage:mediaPosterImage1,
            title:"هیولاهای خدا",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:null,
            isOut:true,
            imdb:7.3,
            subtitle:false,
            dubbing:null,
            Genre:"جنایی - مستند",
            aboutMovie:"قاچاق خزندگان عجیب و غریب به یک تجارت جنایی میلیارد دلاری تبدیل شده است. دو مرد که رقیب یکدیگر هستند، گونه های نادر را برای باغ وحش های آمریکا تامین می کنند. تا اینکه خیانت، آتش یک کینه جویی ویرانگر را شعله ور می کند...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"2",
            image:mediaImage2,
            posterImage:mediaPosterImage2,
            title:"زیرآب",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:"89%",
            isOut:true,
            imdb:6.3,
            subtitle:true,
            dubbing:null,
            Genre:"درام - رازآلود",
            aboutMovie:"وقتی یک موجود دریایی عجیب و غریب، مردم شهری دورافتاده را به وحشت می اندازد، یک ماهیگیر باید برای نجات خانواده اش، مردم شهر و زندگی که به آن عادت دارد، مبارزه کند و…",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"series"
        },
        {
            id:"3",
            image:mediaImage3,
            posterImage:mediaPosterImage3,
            title:"رافا",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:null,
            isOut:false,
            imdb:8.5,
            subtitle:false,
            dubbing:null,
            Genre:"مستند - بیوگرافی",
            aboutMovie:"این مستند به دوران درخشان حرفه ای، بازیکن بزرگ تنیس، رافائل نادال می پردازد و نگاهی به زندگی شخصی او، تصاویر دیده نشده و تلاشش برای بازگشت به مسابقات در سال ۲۰۲۴ دارد و...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"serirs"
        },
        {
            id:"4",
            image:mediaImage4,
            posterImage:mediaPosterImage4,
            title:"بی رحمی محض",
            mediaType:"سریال",
            releaseYear:"2025",
            rating:"90%",
            isOut:true,
            imdb:7.5,
            subtitle:false,
            dubbing:null,
            Genre:"درام - اکشن",
            aboutMovie:"یک گانگستر سابق پس از اینکه ارتباطش را با باند خلافکاری اش قطع کرده، برای کشف حقیقت مرگ برادرش به این گروه باز می گردد. او در مسیر تلاشی بی امان برای گرفتن انتقام برادرش قرار می گیرد...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"series"
        },
        {
            id:"5",
            image:mediaImage5,
            posterImage:mediaPosterImage5,
            title:"داستان دو شهر",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:"91%",
            isOut:true,
            imdb:6.1,
            subtitle:false,
            dubbing:null,
            Genre:"درام - رازآلود",
            aboutMovie:"دو مرد شبیه به هم، یکی اشراف زاده فرانسوی و دیگری وکیل انگلیسی معتاد به الکل، در میانه آشوب انقلاب فرانسه عاشق یک زن می شوند...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"6",
            image:mediaImage6,
            posterImage:mediaPosterImage6,
            title:"رازهای نمکزار",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:null,
            isOut:true,
            imdb:6.3,
            subtitle:false,
            dubbing:null,
            Genre:"درام - جنایی",
            aboutMovie:"وقتی معلم مدرسه و کارآگاه سابق جکی الیس با یک فاجعه تکان دهنده رو به رو می شود، آرامش شکننده شهر کوچک او به هم می ریزد..",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"7",
            image:mediaImage7,
            posterImage:mediaPosterImage7,
            title:"مورینیو",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:"83%",
            isOut:true,
            imdb:7.7,
            subtitle:false,
            dubbing:null,
            Genre:"مستند",
            aboutMovie:"مروری بر کارنامه افسانه ای خوزه مورینیو و صعودش تا جایگاه یکی از تحسین شده ترین و بحث برانگیزترین مربیان فوتبال در بالاترین سطوح تاریخ ورزش فوتبال...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"8",
            image:mediaImage8,
            posterImage:mediaPosterImage8,
            title:"شیفتگی زیبا",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:null,
            isOut:true,
            imdb:7.6,
            subtitle:false,
            dubbing:null,
            Genre:"مستند",
            aboutMovie:"مستندی صمیمانه و بی پرده از پشت پرده باشگاه منچستر سیتی در طی دو فصل تعیین کننده که با دسترسی بی سابقه، بدترین دوران آنها در دهه اخیر و بازگشتشان به اوج موفقیت را دنبال می کند...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"9",
            image:mediaImage9,
            posterImage:mediaPosterImage9,
            title:"حرفه درخشان من",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:null,
            isOut:true,
            imdb:7.1,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فیلم کوتاه",
            aboutMovie:"در استرالیای سال ۱۹۰۰، دختری سرسخت به نام سیبیلا که در مزرعه زندگی می کند، آرزوی نویسنده شدن را در سر دارد. اما نقشه هایش با شروع یک رابطه عاشقانه با مردی جوان به هم می ریزد...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        }
    ]
    const [infoVisible,setInfoVisible]=useState<null|string>(null)
            const handleShowInfo=(id:string)=>{
                setInfoVisible(id)
            }
            const handleHiddenInfo=()=>{
                setInfoVisible(null)
            }
            const [mediaPoster,setMediaPoster]=useState<null|string>(null)
            const handleShowPoster=(id:string)=>{
                setMediaPoster(id)
            }
            const handleHidePoster=()=>{
                setMediaPoster(null)
            }
    return ( 
        <MediaSlider title="مینی سریال" mediaData={mediaData} showInfo={handleShowInfo} hideInfo={handleHiddenInfo} infoVisible={infoVisible} showPoster={handleShowPoster} hidePoster={handleHidePoster} posterVisible={mediaPoster} style={true}/>
     );
}
 
export default MiniSeries;