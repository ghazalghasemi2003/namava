import { useState } from "react"
import MediaSlider from "../MediaSlider/MediaSlider"
import mediaImage1 from "../../assets/images/kidsPage/namavasDubbed/mediaImage1.jpg"
import mediaImage2 from "../../assets/images/kidsPage/namavasDubbed/mediaImage2.jpg"
import mediaImage3 from "../../assets/images/kidsPage/namavasDubbed/mediaImage3.jpg"
import mediaImage4 from "../../assets/images/kidsPage/namavasDubbed/mediaImage4.jpg"
import mediaImage5 from "../../assets/images/kidsPage/namavasDubbed/mediaImage5.jpg"
import mediaImage6 from "../../assets/images/kidsPage/namavasDubbed/mediaImage6.jpg"
import mediaImage7 from "../../assets/images/kidsPage/namavasDubbed/mediaImage7.jpg"
import mediaImage8 from "../../assets/images/kidsPage/namavasDubbed/mediaImage8.jpg"
import mediaPosterImage1 from "../../assets/images/latestPage/latestMovies/mediaPosterImage4.jpg"
import mediaPosterImage2 from "../../assets/images/moviePage/kidsMovies/mediaPosterImage2.jpg"
import mediaPosterImage3 from "../../assets/images/latestPage/latestSeries/mediaPosterImage7.jpg"
import mediaPosterImage4 from "../../assets/images/moviePage/kidsMovies/mediaPosterImage6.jpg"
import mediaPosterImage5 from "../../assets/images/moviePage/kidsMovies/mediaPosterImage7.jpg"
import mediaPosterImage6 from "../../assets/images/kidsPage/namavasDubbed/mediaPosterImage6.jpg"
import mediaPosterImage7 from "../../assets/images/moviePage/kidsMovies/mediaPosterImage9.jpg"
import mediaPosterImage8 from "../../assets/images/kidsPage/namavasDubbed/mediaPosterImage8.jpg"

const KidsNamavasDubbed = () => {
    const mediaData=[
        {
            id:"1",
            image:mediaImage1,
            posterImage:mediaPosterImage1,
            title:"پپا پیگ: ملاقات با بچه",
            mediaType:"فیلم",
            releaseYear:"2025",
            rating:"82%",
            isOut:true,
            imdb:5.5,
            subtitle:false,
            dubbing:"null",
            Genre:"انیمیشن - خانوادگی",
            aboutMovie:"یک عضو تازه به خانواده پیگ اضافه شده. سوال این است که در حالی که مامان، خوک کوچولویی به نام ایوی را به خانه می آورد، پپا و جورج چگونه با خواهر کوچکشان کنار خواهند آمد؟",
            minAge:7,
            extraInfo:"62 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"2",
            image:mediaImage2,
            posterImage:mediaPosterImage2,
            title:"تاد و چراغ جادو",
            mediaType:"فیلم",
            releaseYear:"2026",
            rating:"96%",
            isOut:true,
            imdb:6.4,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فانتزی",
            aboutMovie:"تاد و سارا بعد از اینکه والدین اولی شدند، با غول چراغ جادو رو به رو می شوند که به خاطر آرزوی دوستشان مومیا آنها را به گذشته باز می گرداند. حالا آنها باید بدون دستکاری تاریخ به خانه برگردند..",
            minAge:7,
            extraInfo:"91 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"3",
            image:mediaImage3,
            posterImage:mediaPosterImage3,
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
            id:"4",
            image:mediaImage4,
            posterImage:mediaPosterImage4,
            title:"بره ناقلا: هیولای ماسی‌ باتم",
            mediaType:"فیلم",
            releaseYear:"2026",
            rating:"89%",
            isOut:true,
            imdb:7.1,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - کمدی",
            aboutMovie:"در آستانه جشن هالووین، کشاورز دست و پا چلفتی مزرعه کدوحلوایی مورد علاقه شان و گوسفندها را خراب می ‌کند. شان برای جبران این اتفاق، با انجام آزمایش‌ های علمی سعی می ‌کند اوضاع را درست کند، اما همه ‌چیز بهم می ریزد و…",
            minAge:12,
            extraInfo:"81 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"5",
            image:mediaImage5,
            posterImage:mediaPosterImage5,
            title:"مامبو جامبو: غول کوچولو",
            mediaType:"فیلم",
            releaseYear:"2026",
            rating:"80%",
            isOut:true,
            imdb:6.5,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فانتزی",
            aboutMovie:"در یک ماجراجویی هیجان ‌انگیز، مامبو جامبو به‌ طور جادویی غول پیکر می‌ شود. او همراه سه دوستش راهی سفری خطرناک می شود تا جادوگر ترسناکی به نام بابا یاگا را پیدا کند و از او بخواهد دوباره مامبو را به اندازه معمولی برگرداند و…",
            minAge:12,
            extraInfo:"80 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"6",
            image:mediaImage6,
            posterImage:mediaPosterImage6,
            title:"دکتر دینازوروف",
            mediaType:"فیلم",
            releaseYear:"2025",
            rating:"89%",
            isOut:true,
            imdb:6.1,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن",
            aboutMovie:"اعضای خانواده دینازوروف هرکدام درگیر زندگی خود هستند و با هم ارتباط خوبی ندارد. اما ناگهان از طریق یک دروازه مخفی وارد دوران ماقبل تاریخ و عصر دایناسورها می شوند...",
            minAge:7,
            extraInfo:"94 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"7",
            image:mediaImage7,
            posterImage:mediaPosterImage7,
            title:"وروجک و سوء تفاهم بزرگ",
            mediaType:"فیلم",
            releaseYear:"2025",
            rating:"91%",
            isOut:true,
            imdb:7,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - کمدی",
            aboutMovie:"تابستان وروجک و فلوریان با سفری غیر منتظره به روستا، جشن تولد همسایه شان بورک و یک لاک پشت کنجکاو، پر از ماجراجویی می شود و دوستی آنها را به چالش می کشد...",
            minAge:12,
            extraInfo:"98 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"8",
            image:mediaImage8,
            posterImage:mediaPosterImage8,
            title:"جزیره فراموش شده",
            mediaType:"فیلم",
            releaseYear:"2026",
            rating:"89%",
            isOut:true,
            imdb:7.6,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فانتزی",
            aboutMovie:"جو و رایسا دو دوست دوران کودکی هستند که به دلیل مهاجرت رایسا در آستانه جدایی هستند. این دو از طریق دروازه جادویی به جزیره ای فراموش شده منتقل می شوند که در آن خاطرات افراد به تدریج محو می شود...",
            minAge:12,
            extraInfo:"109 دقیقه",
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
    return ( <MediaSlider title="دوبله نماوا" mediaData={mediaData} showInfo={handleShowInfo} hideInfo={handleHiddenInfo} infoVisible={infoVisible} showPoster={handleShowPoster} hidePoster={handleHidePoster} posterVisible={mediaPoster} style={false}/> );
}
 
export default KidsNamavasDubbed;