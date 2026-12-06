import { useState } from "react"
import MediaSlider from "../MediaSlider/MediaSlider"
import mediaImage1 from "../../assets/images/moviePage/kidsMovies/mediaImage1.jpg"
import mediaImage2 from "../../assets/images/moviePage/kidsMovies/mediaImage2.jpg"
import mediaImage3 from "../../assets/images/moviePage/kidsMovies/mediaImage3.jpg"
import mediaImage4 from "../../assets/images/moviePage/kidsMovies/mediaImage4.jpg"
import mediaImage5 from "../../assets/images/moviePage/kidsMovies/mediaImage5.jpg"
import mediaImage6 from "../../assets/images/moviePage/kidsMovies/mediaImage6.jpg"
import mediaImage7 from "../../assets/images/moviePage/kidsMovies/mediaImage7.jpg"
import mediaImage8 from "../../assets/images/moviePage/kidsMovies/mediaImage8.jpg"
import mediaImage9 from "../../assets/images/moviePage/kidsMovies/mediaImage9.jpg"
import mediaPosterImage1 from "../../assets/images/moviePage/kidsMovies/mediaPosterImage1.jpg"
import mediaPosterImage2 from "../../assets/images/moviePage/kidsMovies/mediaPosterImage2.jpg"
import mediaPosterImage3 from "../../assets/images/moviePage/kidsMovies/mediaPosterImage3.jpg"
import mediaPosterImage4 from "../../assets/images/moviePage/kidsMovies/mediaPosterImage4.jpg"
import mediaPosterImage5 from "../../assets/images/moviePage/kidsMovies/mediaPosterImage5.jpg"
import mediaPosterImage6 from "../../assets/images/moviePage/kidsMovies/mediaPosterImage6.jpg"
import mediaPosterImage7 from "../../assets/images/moviePage/kidsMovies/mediaPosterImage7.jpg"
import mediaPosterImage8 from "../../assets/images/moviePage/kidsMovies/mediaPosterImage8.jpg"
import mediaPosterImage9 from "../../assets/images/moviePage/kidsMovies/mediaPosterImage9.jpg"
const KidsMovies = () => {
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
            title:"روفوس: مار دریایی که شنا نمی دانست",
            mediaType:"فیلم",
            releaseYear:"2025",
            rating:"84%",
            isOut:true,
            imdb:6.4,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - خانوادگی",
            aboutMovie:"روفوس در میان جامعه مارهای دریایی در جزیره ای دورافتاده زندگی می کند، اما برخلاف دیگران نمی تواند شنا کند. وقتی گونه او با چالشی غیرمنتظره رو به رو می شود، او باید جزیره را از دست انسانها نجات دهد...",
            minAge:7,
            extraInfo:"79 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"4",
            image:mediaImage4,
            posterImage:mediaPosterImage4,
            title:"فینیک ۲",
            mediaType:"فیلم",
            releaseYear:"2025",
            rating:"90%",
            isOut:true,
            imdb:5.8,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - خانوادگی",
            aboutMovie:"فینیک با بیدار کردن جادوی یک عصای باستانی، قدرت نامرئی شدنش را از دست می ‌دهد و همه فین ها را به خطر می اندازد. حال او باید همراه کریستین به ماجراجویی برود تا قدرت نامرئی شدنش را پس بگیرد و فین ‌ها را نجات دهد و...",
            minAge:7,
            extraInfo:"87 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"5",
            image:mediaImage5,
            posterImage:mediaPosterImage5,
            title:"شمال",
            mediaType:"فیلم",
            releaseYear:"2025",
            rating:"76%",
            isOut:true,
            imdb:6,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فیلم کوتاه",
            aboutMovie:"پس از اینکه کای به طرز اسرارآمیزی ناپدید می شود، گردای جوان به دل ناشناخته ها قدم می گذارد تا دوستش را پیدا کند...",
            minAge:7,
            extraInfo:"90 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"6",
            image:mediaImage6,
            posterImage:mediaPosterImage6,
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
            id:"7",
            image:mediaImage7,
            posterImage:mediaPosterImage7,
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
            id:"8",
            image:mediaImage8,
            posterImage:mediaPosterImage8,
            title:"دکتر دینازوروف",
            mediaType:"فیلم",
            releaseYear:"2025",
            rating:"90%",
            isOut:true,
            imdb:6.1,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - کمدی",
            aboutMovie:"اعضای خانواده دینازوروف هرکدام درگیر زندگی خود هستند و با هم ارتباط خوبی ندارد. اما ناگهان از طریق یک دروازه مخفی وارد دوران ماقبل تاریخ و عصر دایناسورها می شوند...",
            minAge:12,
            extraInfo:"94 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"9",
            image:mediaImage9,
            posterImage:mediaPosterImage9,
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
        <MediaSlider title="کودک" mediaData={mediaData} showInfo={handleShowInfo} hideInfo={handleHiddenInfo} infoVisible={infoVisible} showPoster={handleShowPoster} hidePoster={handleHidePoster} posterVisible={mediaPoster} style={false}/>
     );
}
 
export default KidsMovies;