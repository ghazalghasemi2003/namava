import { useState } from "react";
import MediaSlider from "../MediaSlider/MediaSlider";
import mediaImage1 from "../../assets/images/latestPage/latestSeries/mediaImage1.jpg"
import mediaImage2 from "../../assets/images/latestPage/latestSeries/mediaImage2.jpg"
import mediaImage3 from "../../assets/images/latestPage/latestSeries/mediaImage3.jpg"
import mediaImage4 from "../../assets/images/latestPage/latestSeries/mediaImage4.jpg"
import mediaImage5 from "../../assets/images/latestPage/latestSeries/mediaImage5.jpg"
import mediaImage6 from "../../assets/images/latestPage/latestSeries/mediaImage6.jpg"
import mediaImage7 from "../../assets/images/latestPage/latestSeries/mediaImage7.jpg"
import mediaImage8 from "../../assets/images/latestPage/latestSeries/mediaImage8.jpg"
import mediaImage9 from "../../assets/images/latestPage/latestSeries/mediaImage9.jpg"
import mediaPosterImage1 from "../../assets/images/latestPage/latestSeries/mediaPosterImage1.jpg"
import mediaPosterImage2 from "../../assets/images/latestPage/latestSeries/mediaPosterImage2.jpg"
import mediaPosterImage3 from "../../assets/images/latestPage/latestSeries/mediaPosterImage3.jpg"
import mediaPosterImage4 from "../../assets/images/latestPage/latestSeries/mediaPosterImage4.jpg"
import mediaPosterImage5 from "../../assets/images/latestPage/latestSeries/mediaPosterImage5.jpg"
import mediaPosterImage6 from "../../assets/images/latestPage/latestSeries/mediaPosterImage6.jpg"
import mediaPosterImage7 from "../../assets/images/latestPage/latestSeries/mediaPosterImage7.jpg"
import mediaPosterImage8 from "../../assets/images/latestPage/latestSeries/mediaPosterImage8.jpg"
import mediaPosterImage9 from "../../assets/images/latestPage/latestSeries/mediaPosterImage9.jpg"
const LatestSeries = () => {
const mediaData=[
        {
            id:"1",
            image:mediaImage1,
            posterImage:mediaPosterImage1,
            title:"دشمن سلطنتی من",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:"85%",
            isOut:true,
            imdb:7.5,
            subtitle:false,
            dubbing:null,
            Genre:"درام - کمدی",
            aboutMovie:"یک شخصیت شرور و افسانه ‌ای از دوران چوسان، در بدن یک بازیگر ناموفق امروزی دوباره زنده می ‌شود. او با وارث سرد و مغرور یک خانواده ثروتمند روبرو می ‌شود و بین آنها رابطه ‌ای پر از عشق و نفرت شکل می ‌گیرد و...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"2",
            image:mediaImage2,
            posterImage:mediaPosterImage2,
            title:"حرفه درخشان من",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:"89%",
            isOut:true,
            imdb:7.1,
            subtitle:true,
            dubbing:null,
            Genre:"درام - تاریخی",
            aboutMovie:"در استرالیای سال ۱۹۰۰، دختری سرسخت به نام سیبیلا که در مزرعه زندگی می کند، آرزوی نویسنده شدن را در سر دارد. اما نقشه هایش با شروع یک رابطه عاشقانه با مردی جوان به هم می ریزد...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"series"
        },
        {
            id:"3",
            image:mediaImage3,
            posterImage:mediaPosterImage3,
            title:"قربانی خون",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:null,
            isOut:false,
            imdb:6.3,
            subtitle:false,
            dubbing:null,
            Genre:"درام - جنایی",
            aboutMovie:"یک کارآگاه در استکهلم مجبور می شود برای دستگیری یک قاتل زنجیره ای که افسران پلیس را هدف قرار می دهد، با پدرش، یک افسر پلیس بازنشسته که سالهاست ارتباطشان با هم قطع شده همکاری کند...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"serirs"
        },
        {
            id:"4",
            image:mediaImage4,
            posterImage:mediaPosterImage4,
            title:"بلید رانر ۲۰۹۹",
            mediaType:"سریال",
            releaseYear:"2025",
            rating:null,
            isOut:true,
            imdb:5.1,
            subtitle:false,
            dubbing:null,
            Genre:"درام - اکشن",
            aboutMovie:"پس از قیام ربات ها، انسان ها به شهروند درجه دو تبدیل شده اند. اولوین که به پایان عمرش نزدیک می شود و با همکارش کورا، انسانی که خود را ربات جا زده، گروهی از ربات های یاغی را شکار می کنند...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"series"
        },
        {
            id:"5",
            image:mediaImage5,
            posterImage:mediaPosterImage5,
            title:"احمق های شگفت انگیز",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:"91%",
            isOut:true,
            imdb:7.6,
            subtitle:false,
            dubbing:null,
            Genre:"درام - رازآلود",
            aboutMovie:"گروهی از اهالی خجالتی و ناشی یک شهر به طور غیرمنتظره ابرقدرت هایی را به دست می آورند و با شرورهایی که آرامش شهرشان را تهدید می کنند، مبارزه می کنند.",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"series"
        },
        {
            id:"6",
            image:mediaImage6,
            posterImage:mediaPosterImage6,
            title:"ان دروید",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:null,
            isOut:true,
            imdb:7.7,
            subtitle:false,
            dubbing:null,
            Genre:"کمدی - علمی تخیلی",
            aboutMovie:"زنی بیوه به نام سو یک روبات دست دوم مراقبت از سالمندان از پسرش هدیه می گیرد تا از او مراقبت کند، اما کم کم آن روبات احساساتی انسانی را تجربه می کند...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"series"
        },
        {
            id:"7",
            image:mediaImage7,
            posterImage:mediaPosterImage7,
            title:"هیولاهای شوم",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:"81%",
            isOut:true,
            imdb:7.7,
            subtitle:false,
            dubbing:null,
            Genre:"کمدی - رازآلود",
            aboutMovie:"بابی و رومی بهترین دوستان هم هستند و به اشتباه دروازه ای به دنیایی دیگر باز می کنند که شهر ساحلی شان به کانونی برای موجودات هولناک و شیطانی تبدیل می کند. آن دو حالا باید با آنها بجنگند...",
            minAge:7,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"series"
        },
        {
            id:"8",
            image:mediaImage8,
            posterImage:mediaPosterImage8,
            title:"یگان ویژه",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:"82%",
            isOut:true,
            imdb:6.4,
            subtitle:false,
            dubbing:null,
            Genre:"اکشن",
            aboutMovie:"پس از حمله ای بی سابقه به یگان ویژه پلیس فرانسه، افسری عالی رتبه که در حال بازنشستگی است، مجبور به رهبری ماموریتی پرمخاطره می شود...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"series"
        },
        {
            id:"9",
            image:mediaImage9,
            posterImage:mediaPosterImage9,
            title:"۱۲ ۱۲ ۱۲",
            mediaType:"سریال",
            releaseYear:"2026",
            rating:"76%",
            isOut:true,
            imdb:5.9,
            subtitle:false,
            dubbing:null,
            Genre:"درام - اکشن",
            aboutMovie:"۱۲ ماه برنامه ریزی، ۱۲ ساعت سرقت و ۱۲ روز پس از سرقت در سه خط زمانی در هم تنیده به تصویر کشیده می شوند و یک مامور اف بی آی، تبهکاری نابغه را در سراسر اروپا تعقیب می کند...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"series"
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
        <MediaSlider title="سریال های جدید" mediaData={mediaData} showInfo={handleShowInfo} hideInfo={handleHiddenInfo} infoVisible={infoVisible} showPoster={handleShowPoster} hidePoster={handleHidePoster} posterVisible={mediaPoster} style={true}/>
     );
}
 
export default LatestSeries;