import MediaSlider from "../MediaSlider/MediaSlider";
import mediaImage1 from "../../assets/images/moviePage/iraniMovies/mediaImage1.jpg"
import mediaImage2 from "../../assets/images/moviePage/iraniMovies/mediaImage2.jpg"
import mediaImage3 from "../../assets/images/moviePage/iraniMovies/mediaImage3.jpg"
import mediaImage4 from "../../assets/images/moviePage/iraniMovies/mediaImage4.jpg"
import mediaImage5 from "../../assets/images/moviePage/iraniMovies/mediaImage5.jpg"
import mediaImage6 from "../../assets/images/moviePage/iraniMovies/mediaImage6.jpg"
import mediaImage7 from "../../assets/images/moviePage/iraniMovies/mediaImage7.jpg"
import mediaImage8 from "../../assets/images/moviePage/iraniMovies/mediaImage8.jpg"
import mediaImage9 from "../../assets/images/moviePage/iraniMovies/mediaImage9.jpg"
import mediaImage10 from "../../assets/images/moviePage/iraniMovies/mediaImage10.jpg"
import mediaPosterImage1 from "../../assets/images/moviePage/iraniMovies/mediaPosterImage1.jpg"
import mediaPosterImage2 from "../../assets/images/moviePage/iraniMovies/mediaPosterImage2.jpg"
import mediaPosterImage3 from "../../assets/images/moviePage/iraniMovies/mediaPosterImage3.jpg"
import mediaPosterImage4 from "../../assets/images/moviePage/iraniMovies/mediaPosterImage4.jpg"
import mediaPosterImage5 from "../../assets/images/moviePage/iraniMovies/mediaPosterImage5.jpg"
import mediaPosterImage6 from "../../assets/images/moviePage/iraniMovies/mediaPosterImage6.jpg"
import mediaPosterImage7 from "../../assets/images/moviePage/iraniMovies/mediaPosterImage7.jpg"
import mediaPosterImage8 from "../../assets/images/moviePage/iraniMovies/mediaPosterImage8.jpg"
import mediaPosterImage9 from "../../assets/images/moviePage/iraniMovies/mediaPosterImage9.jpg"
import mediaPosterImage10 from "../../assets/images/moviePage/iraniMovies/mediaPosterImage10.jpg"
import { useState } from "react";
const IraniMovies = () => {
    const mediaData=[
        {
            id:"1",
            image:mediaImage1,
            posterImage:mediaPosterImage1,
            title:"زبان دل",
            mediaType:"فیلم",
            releaseYear:"1404",
            rating:null,
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فیلم کوتاه",
            aboutMovie:"دو شخصیت در حالی که تنها یک درخت آنها را از یکدیگر جدا کرده، تلاش می کنند دنیای اطرافشان را با کلمات تعریف کنند. اما خیلی زود به محدودیت کلمات پی می برند و در سکوتی مشترک غرق می شوند...",
            minAge:12,
            extraInfo:"14 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"2",
            image:mediaImage2,
            posterImage:mediaPosterImage2,
            title:"تصمیم",
            mediaType:"فیلم",
            releaseYear:"1404",
            rating:null,
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فیلم کوتاه",
            aboutMovie:"مردی مشغول آماده کردن یک فنجان قهوه است که سروصدایی از اتاقش می شنود. اما او نمی داند که چه وقایع غافلگیرکننده ای در پشت آن در انتظارش را می کشد...",
            minAge:12,
            extraInfo:"10 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"3",
            image:mediaImage3,
            posterImage:mediaPosterImage3,
            title:"تپش",
            mediaType:"فیلم",
            releaseYear:"1403",
            rating:"75%",
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فیلم کوتاه",
            aboutMovie:"لک لکی ماموریت دارد نوزادی را به خانه اش برساند. او سفری پرخطر را آغاز می کند و از میان جنگل ها، و دریاها می گذرد، غافل از اینکه کرکسی بدجنس در تعقیب اوست...",
            minAge:12,
            extraInfo:"8 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"4",
            image:mediaImage4,
            posterImage:mediaPosterImage4,
            title:"شال سرخ",
            mediaType:"فیلم",
            releaseYear:"1404",
            rating:null,
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فیلم کوتاه",
            aboutMovie:"داستان مادری که پس از گم شدن همسرش در دریا، تنها فرزندش هم به جنگ می رود ولی دیگر خبری از او نمی شود، تا اینکه...",
            minAge:12,
            extraInfo:"11 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"5",
            image:mediaImage5,
            posterImage:mediaPosterImage5,
            title:"رویای رنگی",
            mediaType:"فیلم",
            releaseYear:"1404",
            rating:null,
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فیلم کوتاه",
            aboutMovie:"دختری جوان میان رویاهای خود و انتظارات والدین و مدرسه از او، دچار سردرگمی می شود و به دنیای نقاشی و خیال خود پناه می برد، تا اینکه...",
            minAge:12,
            extraInfo:"8 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"6",
            image:mediaImage6,
            posterImage:mediaPosterImage6,
            title:"روز اول",
            mediaType:"فیلم",
            releaseYear:"1404",
            rating:"88%",
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فیلم کوتاه",
            aboutMovie:"پسربچه ای مضطرب در اولین روز مدرسه، ناگهان خود را جهانی پر از ترس‌ها و نگرانی‌های درونی اش می بیند که پیش رویش قرار گرفته اند و او را تعقیب می کنند، اما...",
            minAge:12,
            extraInfo:"13 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"7",
            image:mediaImage7,
            posterImage:mediaPosterImage7,
            title:"رد زخم",
            mediaType:"فیلم",
            releaseYear:"1404",
            rating:null,
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فیلم کوتاه",
            aboutMovie:"دختری که مورد سوءاستفاده قرار گرفته، تصمیم می‌گیرد سکوت خود را بشکند. با این حال کابوسی مداوم در ذهن او، آزارش می دهد...",
            minAge:12,
            extraInfo:"7 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"8",
            image:mediaImage8,
            posterImage:mediaPosterImage8,
            title:"ماموریت ممکن",
            mediaType:"فیلم",
            releaseYear:"1404",
            rating:null,
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فیلم کوتاه",
            aboutMovie:"وقتی گربه محبوب یک دختربچه به دام هیولاهای انباری می افتد، او باید با تخیلش ترس خود را به شجاعت تبدیل کند و به جنگ هیولاهای انباری تاریک و مرموز برود...",
            minAge:12,
            extraInfo:"6 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"9",
            image:mediaImage9,
            posterImage:mediaPosterImage9,
            title:"لورک",
            mediaType:"فیلم",
            releaseYear:"1404",
            rating:null,
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فیلم کوتاه",
            aboutMovie:"دختربچه ای با لالایی کرمانجی مادرش به خواب می رود و در دنیای رنگارنگ نقش و نگارهای گلیم و چادر شب کرمانجی غرق می شود...",
            minAge:12,
            extraInfo:"9 دقیقه",
            upComingEpisode:null,
            mediaTypeEn:"movie"
        },
        {
            id:"10",
            image:mediaImage10,
            posterImage:mediaPosterImage10,
            title:"حفره بعدی",
            mediaType:"فیلم",
            releaseYear:"1401",
            rating:null,
            isOut:true,
            imdb:null,
            subtitle:false,
            dubbing:null,
            Genre:"انیمیشن - فیلم کوتاه",
            aboutMovie:"مردی به خاطر شغلش بر روی حفره ها حساس است. روزی حفره ای در زندگیش ایجاد می شود که هیچ چیز نمی تواند آن را پر کند...",
            minAge:12,
            extraInfo:"10 دقیقه",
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
        <MediaSlider title="ایرانی" mediaData={mediaData} showInfo={handleShowInfo} hideInfo={handleHiddenInfo} infoVisible={infoVisible} showPoster={handleShowPoster} hidePoster={handleHidePoster} posterVisible={mediaPoster} style={true}/>
     );
}
 
export default IraniMovies;