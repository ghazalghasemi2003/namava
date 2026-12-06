import MediaSlider from "../MediaSlider/MediaSlider";
import mediaImage1 from "../../assets/images/homePage/namavaOnly/namavaOnly1.jpg"
import mediaImage2 from "../../assets/images/homePage/namavaOnly/namavaOnly2.jpg"
import mediaImage3 from "../../assets/images/homePage/namavaOnly/namavaOnly3.jpg"
import mediaImage4 from "../../assets/images/homePage/namavaOnly/namavaOnly4.jpg"
import mediaImage5 from "../../assets/images/homePage/namavaOnly/namavaOnly5.jpg"
import mediaImage6 from "../../assets/images/homePage/namavaOnly/namavaOnly6.jpg"
import mediaImage7 from "../../assets/images/homePage/namavaOnly/namavaOnly7.jpg"
import mediaImage8 from "../../assets/images/homePage/namavaOnly/namavaOnly8.jpg"
import mediaImage9 from "../../assets/images/homePage/namavaOnly/namavaOnly9.jpg"
import mediaImage10 from "../../assets/images/homePage/namavaOnly/namavaOnly10.jpg"
import mediaPosterImage1 from "../../assets/images/homePage/namavaOnly/namavaOnlyPoster1.jpg"
import mediaPosterImage2 from "../../assets/images/homePage/namavaOnly/namavaOnlyPoster2.jpg"
import mediaPosterImage3 from "../../assets/images/homePage/namavaOnly/namavaOnlyPoster3.jpg"
import mediaPosterImage4 from "../../assets/images/homePage/namavaOnly/namavaOnlyPoster4.jpg"
import mediaPosterImage5 from "../../assets/images/homePage/namavaOnly/namavaOnlyPoster5.jpg"
import mediaPosterImage6 from "../../assets/images/homePage/namavaOnly/namavaOnlyPoster6.jpg"
import mediaPosterImage7 from "../../assets/images/homePage/namavaOnly/namavaOnlyPoster7.jpg"
import mediaPosterImage8 from "../../assets/images/homePage/namavaOnly/namavaOnlyPoster8.jpg"
import mediaPosterImage9 from "../../assets/images/homePage/namavaOnly/namavaOnlyPoster9.jpg"
import mediaPosterImage10 from "../../assets/images/homePage/namavaOnly/namavaOnlyPoster10.jpg"
import { useState } from "react";
const NamavaOnly = () => {
    const mediaData=[
        {
            id:"1",
            image:mediaImage1,
            posterImage:mediaPosterImage1,
            title:"گنگستر",
            mediaType:"سریال",
            releaseYear:"1405",
            rating:null,
            isOut:false,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"کمدی - اکشن",
            aboutMovie:"منوچهر و نصرت، فرزندان ناخلف و بیکار خانواده، برای به دست آوردن دل بابای هایده و حمیرا تصمیم به گنگستر بازی می گیرن. ولی این یه بازی ساده نیست...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:"سریال کمدی گنگستر، به زودی و به صورت اختصاصی در نماوا",
            mediaTypeEn:"series"
        },
        {
            id:"2",
            image:mediaImage2,
            posterImage:mediaPosterImage2,
            title:"رازهای ماندگاری",
            mediaType:"سریال",
            releaseYear:"1405",
            rating:"89%",
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن",
            aboutMovie:"رازهای ماندگاری، حاصل پیوند افسانه های ایرانی و خیال نویسنده است. با این امید که میراث دار آزادگی و پایداری نیاکان مان باشد...",
            minAge:7,
            extraInfo:"1 فصل",
            upComingEpisode:"پنج شنبه ها ساعت ۲۰ به صورت اختصاصی در نماوا",
            mediaTypeEn:"series"
        },
        {
            id:"3",
            image:mediaImage3,
            posterImage:mediaPosterImage3,
            title:"سووشون",
            mediaType:"سریال",
            releaseYear:"1404",
            rating:"93%",
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"درام - تاریخی",
            aboutMovie:"به ایرانِ سال‌ های پایانی جنگ‌جهانی دوم سفر کنیم. به روایتی از تاریخ، تراژدی، عشق...به سوگ سیاوش...به سووشون",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:"فصل دوم سریال سووشون به زودی در نماوا",
            mediaTypeEn:"series"
        },
        {
            id:"4",
            image:mediaImage4,
            posterImage:mediaPosterImage4,
            title:"اکازیون",
            mediaType:"سریال",
            releaseYear:"1403",
            rating:"91%",
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"خانوادگی - کمدی",
            aboutMovie:"قصه اکازیون که در دهه ۷۰ می گذرد، داستان رحیم است که قصد دارد برای ادامه تحصیل به کانادا برود اما متوجه می شود ممنوع الخروج شده و این اتفاق زیر سر دایی محسن است، پس باید دنبال راه چاره ای باشد…",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"series"
        },
        {
            id:"5",
            image:mediaImage5,
            posterImage:mediaPosterImage5,
            title:"درجام",
            mediaType:"سریال",
            releaseYear:"1405",
            rating:"78%",
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"کمدی - ورزشی",
            aboutMovie:"ویژه‌برنامه‌ای شامل بخش‌های مختلف از قبیل بررسی اخبار و شایعات داغ جام جهانی، تحلیل طنزآمیز رویدادها و حواشی تیم‌ها و مرور اتفاقات غیرمنتظره و عجیب مسابقات...",
            minAge:12,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"series"
        },
        {
            id:"6",
            image:mediaImage6,
            posterImage:mediaPosterImage6,
            title:"هفت",
            mediaType:"سریال",
            releaseYear:"1402",
            rating:"83%",
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"درام - اکشن",
            aboutMovie:"چند دوست تصمیم می گیرند یک کافه به نام هفت راه اندازی کنند، اما با قتل یکی از اعضای گروه به دست یک مافیای مواد مخدر، تصمیم به انتقام می گیرند...",
            minAge:18,
            extraInfo:"1 فصل",
            upComingEpisode:"قسمت آخر سریال هفت، هم اکنون به صورت اختصاصی در نماوا",
            mediaTypeEn:"series"
        },
        {
            id:"7",
            image:mediaImage7,
            posterImage:mediaPosterImage7,
            title:"ازازیل",
            mediaType:"سریال",
            releaseYear:"1403",
            rating:"77%",
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"جنایی - رازآلود",
            aboutMovie:"دکتر شوکا مهرجویی در شب تولد همسرش مانی پاشایی، با وقایع رازآلودی منجمله مفقود شدن یکی از همسایه‌‌ هایشان روبرو می‌ شود. سرگردی به نام بهروز شریفی متوجه ارتباط این ماجرا با مفقود شدن افراد دیگر می‌ شود و به سرنخ‌ هایی می‌ رسد که به تدریج پرونده را وارد مسیری پیچیده و غیرعادی می‌ کند و...",
            minAge:18,
            extraInfo:"1 فصل",
            upComingEpisode:"فصل دوم سریال ازازیل، به زودی در نماوا",
            mediaTypeEn:"series"
        },
        {
            id:"8",
            image:mediaImage8,
            posterImage:mediaPosterImage8,
            title:"دیو و ماه پیشونی 2",
            mediaType:"سریال",
            releaseYear:"1403",
            rating:"93%",
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"درام - خانوادگی",
            aboutMovie:"ماجراهای سفری هیجان انگیز و پر ماجرا به سرزمین داستان‌های کهن، افسانه‌ها و اسطوره‌های سرزمین ایران.",
            minAge:7,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"series"
        },
        {
            id:"9",
            image:mediaImage9,
            posterImage:mediaPosterImage9,
            title:"جنگ جهانی سوم",
            mediaType:"فیلم",
            releaseYear:"1402",
            rating:"81%",
            isOut:true,
            imdb:7.1,
            subtitle:false,
            dubbing:null,
            Genre:"درام - جنگی",
            aboutMovie:"کارگری ساده و میانسال به نام شکیب، به کار کردن در پشت صحنه فیلم‌برداری یک فیلم سینمایی مشغول می‌شود. پس از مدتی انتخاب شکیب برای ایفای یکی از نقش‌های مهم و جنجالی فیلم، زندگی‌اش را متحول می‌کند و...",
            minAge:12,
            extraInfo:"108 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"10",
            image:mediaImage10,
            posterImage:mediaPosterImage10,
            title:"قوباغه",
            mediaType:"سریال",
            releaseYear:"1399",
            rating:"92%",
            isOut:true,
            imdb:8,
            subtitle:false,
            dubbing:null,
            Genre:"درام - اجتماعی",
            aboutMovie:"دنیا برای من جای کوچیکیه، احساس می کنم همه جا بسته ست و نمی تونم نفس بکشم. انگار همه این لحظه ها رو قبلاً دیدم: درخت ها، صدای آبشار، قورباغه ها... اونا رو زمانی می بینم که در حال مردنم...",
            minAge:18,
            extraInfo:"1 فصل",
            upComingEpisode:null,
            mediaTypeEn:"series"
        },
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
        <MediaSlider title="اختصاصی نماوا" mediaData={mediaData} showInfo={handleShowInfo} hideInfo={handleHiddenInfo} infoVisible={infoVisible} showPoster={handleShowPoster} hidePoster={handleHidePoster} posterVisible={mediaPoster} style={false}/>
     );
}
 
export default NamavaOnly;