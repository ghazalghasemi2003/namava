import { useState } from "react";
import MediaSlider from "../MediaSlider/MediaSlider";
import mediaImage1 from "../../assets/images/latestPage/latestMovies/mediaImage1.jpg"
import mediaImage2 from "../../assets/images/latestPage/latestMovies/mediaImage2.jpg"
import mediaImage3 from "../../assets/images/latestPage/latestMovies/mediaImage3.jpg"
import mediaImage4 from "../../assets/images/latestPage/latestMovies/mediaImage4.jpg"
import mediaImage5 from "../../assets/images/latestPage/latestMovies/mediaImage5.jpg"
import mediaImage6 from "../../assets/images/latestPage/latestMovies/mediaImage6.jpg"
import mediaImage7 from "../../assets/images/latestPage/latestMovies/mediaImage7.jpg"
import mediaImage8 from "../../assets/images/latestPage/latestMovies/mediaImage8.jpg"
import mediaImage9 from "../../assets/images/latestPage/latestMovies/mediaImage9.jpg"
import mediaPosterImage1 from "../../assets/images/latestPage/latestMovies/mediaPosterImage1.jpg"
import mediaPosterImage2 from "../../assets/images/latestPage/latestMovies/mediaPosterImage2.jpg"
import mediaPosterImage3 from "../../assets/images/latestPage/latestMovies/mediaPosterImage3.jpg"
import mediaPosterImage4 from "../../assets/images/latestPage/latestMovies/mediaPosterImage4.jpg"
import mediaPosterImage5 from "../../assets/images/latestPage/latestMovies/mediaPosterImage5.jpg"
import mediaPosterImage6 from "../../assets/images/latestPage/latestMovies/mediaPosterImage6.jpg"
import mediaPosterImage7 from "../../assets/images/latestPage/latestMovies/mediaPosterImage7.jpg"
import mediaPosterImage8 from "../../assets/images/latestPage/latestMovies/mediaPosterImage8.jpg"
import mediaPosterImage9 from "../../assets/images/latestPage/latestMovies/mediaPosterImage9.jpg"
const LatestMovies = () => {
    const mediaData=[
        {
            id:"1",
            image:mediaImage1,
            posterImage:mediaPosterImage1,
            title:"چائو",
            mediaType:"فیلم",
            releaseYear:"2026",
            rating:null,
            isOut:true,
            imdb:6.7,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - کمدی",
            aboutMovie:"در دنیایی که انسان‌ ها و موجودات افسانه ای دریایی در کنار هم زندگی می ‌کنند، شاهزاده چائو با یک انسان به نام استیون نامزد می کند، اما سرنوشت عشق آنها چه خواهد شد؟",
            minAge:12,
            extraInfo:"90 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"2",
            image:mediaImage2,
            posterImage:mediaPosterImage2,
            title:"سقوط نهنگ",
            mediaType:"فیلم",
            releaseYear:"2026",
            rating:"78%",
            isOut:true,
            imdb:6.6,
            subtitle:true,
            dubbing:null,
            Genre:"درام - ماجراجویی",
            aboutMovie:"غواصی که در جستجوی بقایای جسد پدرش در اقیانوس است، توسط یک نهنگ عنبر غول پیکر بلعیده می شود و تنها یک ساعت فرصت دارد تا پیش از تمام شدن اکسیژنش از آنجا خارج شود...",
            minAge:12,
            extraInfo:"106 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"3",
            image:mediaImage3,
            posterImage:mediaPosterImage3,
            title:"حصیری",
            mediaType:"فیلم",
            releaseYear:"2026",
            rating:"87%",
            isOut:false,
            imdb:7.3,
            subtitle:false,
            dubbing:null,
            Genre:"درام - کمدی",
            aboutMovie:"ماهیگیری که از سوی اهالی روستا طرد شده، از سبدباف محلی می خواهد برایش همسری از جنس حصیر بسازد، اما این مرد حصیری برخلاف انتظار موجودی شگفت انگیز از آب در می آید و...",
            minAge:12,
            extraInfo:"99 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"4",
            image:mediaImage4,
            posterImage:mediaPosterImage4,
            title:"پپا پیگ: ملاقات با بچه",
            mediaType:"فیلم",
            releaseYear:"2025",
            rating:"87%",
            isOut:true,
            imdb:5.5,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن",
            aboutMovie:"یک عضو تازه به خانواده پیگ اضافه شده. سوال این است که در حالی که مامان، خوک کوچولویی به نام ایوی را به خانه می آورد، پپا و جورج چگونه با خواهر کوچکشان کنار خواهند آمد؟",
            minAge:7,
            extraInfo:"62 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"5",
            image:mediaImage5,
            posterImage:mediaPosterImage5,
            title:"مبارزه ییرژی پروخازکا - ناواهو استیرلینگ (گزارش علیرضا نیکو)",
            mediaType:"فیلم",
            releaseYear:"2026",
            rating:null,
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"ورزشی",
            aboutMovie:"مبارزه ییرژی پروخازکا در برابر ناواهو استیرلینگ با آنالیز مبارزه",
            minAge:12,
            extraInfo:"42 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"6",
            image:mediaImage6,
            posterImage:mediaPosterImage6,
            title:"مبارزه آلجامین استرلینگ - کوین وایخوس (گزارش علیرضا نیکو)",
            mediaType:"فیلم",
            releaseYear:"2026",
            rating:null,
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"ورزشی",
            aboutMovie:"مبارزه آلجامین استرلینگ در برابر کوین وایخوس با آنالیز مبارزه",
            minAge:12,
            extraInfo:"21 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"7",
            image:mediaImage7,
            posterImage:mediaPosterImage7,
            title:"مبارزه دن هوکر - برایان اورتگا (گزارش علیرضا نیکو)",
            mediaType:"فیلم",
            releaseYear:"2026",
            rating:null,
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"ورزشی",
            aboutMovie:"مبارزه دن هوکر در برابر برایان اورتگا با آنالیز مبارزه",
            minAge:12,
            extraInfo:"20 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"8",
            image:mediaImage8,
            posterImage:mediaPosterImage8,
            title:"مبارز خیابانی",
            mediaType:"فیلم",
            releaseYear:"2026",
            rating:"73%",
            isOut:true,
            imdb:6,
            subtitle:false,
            dubbing:null,
            Genre:"اکشن",
            aboutMovie:"ریو و کن توسط جان لی مرموز برای شرکت در مسابقات جنگجوی جهانی استخدام می شوند. اما پشت پرده این مسابقات، توطئه ای مرگبار نهفته است که آنها را مجبور می کند با گذشته تاریک خود رو به رو شوند...",
            minAge:12,
            extraInfo:"117 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"9",
            image:mediaImage9,
            posterImage:mediaPosterImage9,
            title:"زبان دل",
            mediaType:"فیلم",
            releaseYear:"2026",
            rating:"46%",
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن",
            aboutMovie:"۱۲ دو شخصیت در حالی که تنها یک درخت آنها را از یکدیگر جدا کرده، تلاش می کنند دنیای اطرافشان را با کلمات تعریف کنند. اما خیلی زود به محدودیت کلمات پی می برند و در سکوتی مشترک غرق می شوند...",
            minAge:12,
            extraInfo:"14 دقیقه",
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
        <MediaSlider title="فیلم های جدید" mediaData={mediaData} showInfo={handleShowInfo} hideInfo={handleHiddenInfo} infoVisible={infoVisible} showPoster={handleShowPoster} hidePoster={handleHidePoster} posterVisible={mediaPoster} style={false}/>
     );
}
 
export default LatestMovies;