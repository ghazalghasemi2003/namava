import type { BannerSlidesProps } from "../../types/Banner";

const BannerSlides = ({banner}:BannerSlidesProps) => {
    console.log("bannerx",banner);
    
    return (
                <div className="w-full h-full relative nth-of-type-[2]:**:data-btn:bg-white nth-of-type-[8]:**:data-btn:bg-white nth-[3]:**:data-icon:max-lg:w-20">
                    <div style={{ backgroundImage: `url(${banner.mobileImage})` }} className={`w-full h-full blur-2xl `}>
                    <div className="w-full h-full bg-[linear-gradient(rgba(18,18,18,0)_10vw,rgb(18,18,18)_32.8125vw)]"></div>
                </div>
                <div className={`h-112 sm:h-70 md:h-83 lg:h-109 xl:h-147 absolute z-20 w-[90%] lg:w-[94%] top-25! border border-gray-200/50 left-1/2 -translate-x-1/2 rounded-3xl overflow-hidden`}>
                    <img className="w-full h-full object-cover sm:hidden" src={banner.mobileImage} alt="" />
                    <img className="w-full h-full object-cover hidden sm:block" src={banner.desktopImage} alt="" />
                    <div className="w-full h-full absolute bottom-0 pb-2 px-6 z-20 flex flex-col items-center justify-end gap-4 lg:gap-6 text-white bg-linear-to-t from-gray/60 to-transparent sm:items-start sm:justify-center">
                        <img data-icon className="w-30 lg:w-40" src={banner.icon} alt="" />
                        <h2 className="font-bold text-sm lg:text-lg">{banner.title}</h2>
                        <span className={`${banner.text?"text-xs text-center lg:font-semibold":"hidden"}`}>{banner.text}</span>
                        {/* {banner.extraInfo?.length!==0
                            ?<div className="w-full h-5 hidden xl:flex items-center gap-4">
                                {banner.extraInfo.map(elem=>{
                                    return <span key={elem.id} className={`bg-gray/60 text-sm py-2 px-2 border-[0.5px]! border-gray-400 rounded-xl first-of-type:text-black ${elem.bgColor}`}>
                                        {elem.text}
                                    </span>
                                })}
                            </div>
                            :null} */}
                        <span className={`${banner.commingSoon!==null?"text-yellow-300 border border-yellow-300 rounded-full py-2 px-3 text-xs lg:text-sm lg:px-4":"hidden"}`}>{banner.commingSoon}</span>
                        <div className="w-full flex items-center justify-between gap-4 sm:w-60">
                            {banner.btn.map(btn=>{
                                return <span data-btn key={btn.id} className={`w-full flex items-center justify-center text-xs p-3 rounded-xl lg:font-bold ${banner.isOut?"first-of-type:bg-white first-of-type:text-black last-of-type:bg-white/35":"first-of-type:hidden bg-white/50"}`}>{btn.btnText}</span>
                            })}
                        </div>
                    </div>
                </div>
                </div>
    );
}
 
export default BannerSlides;