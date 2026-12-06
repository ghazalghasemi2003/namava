import { ChevronLeft, Heart, Info, Play, Plus, ThumbsDown, ThumbsUp } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { useEffect } from "react";
interface MediaSliderProps{
    title:string;
    mediaData:Media[],
    showInfo:(id:string)=>void;
    hideInfo:()=>void;
    infoVisible:string|null;
    showPoster:(id:string)=>void;
    hidePoster:()=>void;
    posterVisible:string|null;
    style:boolean
}
interface Media{
    id:string;
    image:string;
    posterImage:string;
    title:string;
    mediaType:string;
    mediaTypeEn:string;
    releaseYear:string;
    rating:string|null;
    isOut:boolean;
    imdb:number|null;
    subtitle:boolean;
    dubbing:string|null;
    Genre:string;
    aboutMovie:string;
    minAge:number;
    extraInfo:string;
    upComingEpisode:string|null
}
const MediaSlider = ({title,mediaData,showInfo,hideInfo,infoVisible,showPoster,hidePoster,posterVisible,style}:MediaSliderProps) => {
    useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1280px)");
//     if (!mediaQuery.matches) {
//     hidePoster();
// }
    const handleChange = (event:MediaQueryListEvent) => {
        if (!event.matches) {
            hidePoster();
        }
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => {
        mediaQuery.removeEventListener("change", handleChange);
    };
}, []);
    return ( 
        <>
        <div className={`w-full flex flex-col gap-4 ${style?"-mt-18":"mt-10"}`}>
            <div className="flex items-center gap-2 text-white text-sm lg:text-lg w-fit cursor-pointer font-semibold hover:text-blueLight px-7">
                <h3>{title}</h3>
                <span><ChevronLeft/></span>
            </div>
            <div className="w-full px-7">
                <Swiper
                spaceBetween={8}
                slidesPerView={3.2}
                breakpoints={{
                    640:{
                        slidesPerView:4.1
                    },
                    1024:{
                        slidesPerView:5.1
                    },
                    1280:{
                        slidesPerView:7.1
                    }
                }}
                 className="mySwiper">
                    {mediaData.map(media=>{
                        return <SwiperSlide 
                            onClick={() => {if(window.matchMedia("(min-width: 1280px)").matches){
                                showPoster(media.id);
                            }else{
                                hidePoster()
                            }
                        }}
                            // onClick={()=>showPoster(media.id)}
                                 key={media.id} className="flex flex-col gap-2 cursor-pointer">
                            <div onMouseEnter={()=>showInfo(media.id)} onMouseLeave={hideInfo} className="w-full flex flex-col gap-2 relative">
                                <img className="w-full rounded" src={media.image} alt={media.title} />
                                <div className={`w-full h-full bg-linear-to-t from-black/90 to-black/20 absolute top-0 flex flex-col gap-3 justify-end text-white p-3 pb-6 text-sm ${infoVisible===media.id?"block":"hidden"}`}>
                                    <div>{media.mediaType} - {media.releaseYear}</div>
                                    {media.rating!==null
                                        ?<div className="flex items-center gap-2">
                                            <span><Heart className="w-4 h-4"/></span>
                                            <span>{media.rating}</span>
                                        </div>
                                        :null
                                    }
                                    <span>{media.Genre}</span>
                                </div>
                                <div onClick={(e) => {
                                    e.stopPropagation();
                                    hidePoster();}} className={`absolute z-15 max-xl:hidden w-full h-full top-0 ${posterVisible!==media.id?"hidden":""}`}></div>
                            </div>
                            <span className="text-white text-[10px] md:text-xs">{media.title}</span>
                        </SwiperSlide>
                    })}
                </Swiper>
            </div>
            <div className={` w-full h-0 relative overflow-hidden transition-all duration-1000 ${posterVisible!==null?"h-130":""}`}>
                {mediaData.map(media=>{
                    return <div key={media.id} className={`w-full flex items-center justify-end transition-all duration-1000 ${posterVisible==media.id?"opacity-100 top-0":"opacity-0 bottom-full duration-1000 absolute"}`}>
                        <img className=" h-130 " src={media.posterImage} alt={media.title} />
                        <div className="w-full h-full absolute z-20 top-0 bg-linear-to-l from-[#1a1a1a] from-25% to-transparent">
                            <div className="h-full w-160 text-white text-xs flex flex-col gap-5 justify-center pr-7">
                                <span className="font-bold text-xl w-fit">{media.title}</span>
                                <div className="flex items-center gap-4">
                                    <div className={`rounded-xl px-3 py-1.5 border boder-white flex items-center justify-center text-black text-sm font-bold ${media.minAge===7?"bg-white":""} ${media.minAge===12?"bg-yellow-400":""} ${media.minAge===18?"bg-red-400":""}`}>{media.minAge}+</div>
                                    <div className="rounded-xl px-2 py-1 flex items-center justify-center bg-black/50 border text-sm font-bold">{media.extraInfo}</div>
                                    <div className="rounded-xl px-2 py-1 flex items-center justify-center bg-black/50 border text-sm font-bold">{media.releaseYear}</div>
                                    {media.imdb?<div className={`rounded-xl px-2 py-1 flex items-center justify-center gap-1 bg-black/50 border text-sm font-bold `}><span className="w-8 "><svg width="100%" height="100%" fill="#ffffff" viewBox="0 0 35 20"><path d="M11.107 9.587c.1-.424.122-.824.2-1.248l.122-.965.122-.918a7 7 0 0 1 .1-.706l.1-.753c.05-.235.073-.494.1-.73.024-.212 0-.212.22-.212h3.746c.122 0 .147.024.147.14V15.78c0 .094-.024.14-.122.14h-2.36c-.122 0-.147-.024-.147-.14v-6.3h-.024l-.27 1.46-.245 1.295-.22 1.295-.2 1.13-.22 1.177c-.024.094-.05.118-.147.118h-1.662c-.05 0-.1 0-.1-.07l-.343-1.837-.367-1.884-.367-1.978-.147-.73v6.357c0 .118-.024.165-.147.165h-2.4c-.122 0-.147-.024-.147-.14V4.242c0-.094.024-.14.122-.14h3.453c.073 0 .122 0 .147.094l.27 1.483.294 1.6.22 1.32a3.5 3.5 0 0 1 .272.99zm6.288.3V4.195c0-.14.05-.165.17-.165h3.942a4.46 4.46 0 0 1 1.665.235 2.66 2.66 0 0 1 1.175.8 2.25 2.25 0 0 1 .367.894 6.31 6.31 0 0 1 .049 1.176v6.352a1.8 1.8 0 0 1-.661 1.459 2.76 2.76 0 0 1-1.1.518 6.59 6.59 0 0 1-1.665.212l-3.8.024c-.122 0-.1-.07-.1-.14l-.043-5.67zm2.9-.094v3.858c0 .094.024.118.122.118a4.51 4.51 0 0 0 .563-.024.56.56 0 0 0 .514-.588V6.383c.006-.183-.1-.35-.27-.423a2.18 2.18 0 0 0-.784-.118c-.122 0-.147.024-.147.14zm8.917-3.08a5.12 5.12 0 0 1 1.494-.73 2.02 2.02 0 0 1 1.812.4 1.45 1.45 0 0 1 .588 1.2v7c-.022.595-.464 1.1-1.053 1.177a4.36 4.36 0 0 1-1.1.047 4.08 4.08 0 0 1-1.053-.26l-.857-.26c-.086-.026-.18.013-.22.094-.07.133-.12.276-.147.424-.024.07-.05.094-.122.094H26.12c-.073 0-.1-.024-.1-.07V4.22c0-.14.025-.165.17-.165h2.8c.17 0 .17 0 .17.188l.05 2.472zm.2 3.955v3.085a.46.46 0 0 0 .1.306c.082.133.244.2.392.14.17-.047.22-.118.22-.33v-6.1a.7.7 0 0 0-.024-.235c-.046-.186-.226-.308-.416-.282-.147.024-.27.07-.27.33zM1.924 9.963V4.195c0-.118.024-.14.147-.14h2.62c.122 0 .122.024.122.14v11.583c0 .118-.024.14-.147.14h-2.62c-.122 0-.147-.024-.147-.14l.025-5.815z"></path></svg></span>
                                    <span>{media.imdb}</span></div>:null}
                                    {media.rating?<div className={`rounded-xl px-2 py-1 flex gap-1 bg-black/50 border text-sm font-bold`}><span><Heart size={18} className=" "/></span>
                                    <span className="">{media.rating}</span></div>:null}
                                </div>
                                <p>{media.aboutMovie}</p>
                                {media.upComingEpisode?<p>{media.upComingEpisode}</p>:null}
                                <div className="flex items-center gap-4">
                                    {media.isOut
                                    ?<div className="px-4 py-3 text-black font-bold rounded-2xl text-sm bg-white flex items-center gap-2 cursor-pointer">
                                        <Play/>
                                        <span>ورود و پخش</span>
                                    </div>
                                    :<div className="px-4 py-3 text-yellow-400 border border-yellow-400 text-sm rounded-2xl font-bold bg-black/50">به زودی</div>}
                                    <div className="p-3 flex items-center justify-center rounded-full bg-white/30 cursor-pointer"><Plus/></div>
                                    {media.isOut
                                    ?<div className="flex items-center gap-4 *:p-3 *:items-center *:justify-center *:rounded-full *:bg-white/30 *:cursor-pointer">
                                        <div><ThumbsUp/></div>
                                        <div><ThumbsDown/></div>
                                    </div>:
                                    null}
                                    <div className="flex gap-2 cursor-pointer">
                                        <span><Info size={15}/></span>
                                        <span>توضیحات بیشتر</span>
                                    </div>
                                </div>
                                <span className="text-gray-300 text-xs">دسته بندی: {media.Genre}</span>
                            </div>
                        </div>
                    </div>
                })}
            </div>
        </div>
        </>
     );
}
 
export default MediaSlider;