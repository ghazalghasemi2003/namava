import LivePrograms from "../LivePrograms/LivePrograms";
import liveProgamImage1 from "../../assets/images/homePage/liveStream/ls1.jpg"
import liveProgamImage2 from "../../assets/images/homePage/liveStream/ls2.jpg"
import liveProgamImage3 from "../../assets/images/homePage/liveStream/ls3.jpg"
import liveProgamImage4 from "../../assets/images/homePage/liveStream/ls4.jpg"
import liveProgamImage5 from "../../assets/images/homePage/liveStream/ls5.jpg"
import liveProgamImage6 from "../../assets/images/homePage/liveStream/ls6.jpg"
import liveProgamImage7 from "../../assets/images/homePage/liveStream/ls7.jpg"
const LiveStreaming = () => {
    const liveStreamingData=[
        {
            id:"1",
            title:"مسابقات جهانی قوی‌ترین مردان - روز پایانی",
            isLive:true,
            oncommingDate:null,
            language:"گزارش زبان اصلی",
            image:liveProgamImage1
        },
        {
            id:"2",
            title:"مسابقات دارت گرند اسلم - فینال",
            isLive:true,
            oncommingDate:null,
            language:"گزارش زبان اصلی",
            image:liveProgamImage2
        },
        {
            id:"3",
            title:"اسنوکر قهرمانی بریتانیا - بخش سوم",
            isLive:true,
            oncommingDate:null,
            language:"گزارش زبان اصلی",
            image:liveProgamImage3
        },
        {
            id:"4",
            title:"فوتبال آتالانتا - اینتر (گزارش ایمان میثمی)",
            isLive:true,
            oncommingDate:null,
            language:"گزارش زبان اصلی",
            image:liveProgamImage4
        },
        {
            id:"5",
            title:"فوتبال ختافه - اتلتیکو مادرید (گزارش سبحان ساعد)",
            isLive:true,
            oncommingDate:null,
            language:"گزارش زبان اصلی",
            image:liveProgamImage5
        },
        {
            id:"6",
            title:"بسکتبال آتلانتا - دیترویت",
            isLive:true,
            oncommingDate:null,
            language:"گزارش زبان اصلی",
            image:liveProgamImage6
        },
        {
            id:"7",
            title:"فوتبال ساحلی ایران - لبنان",
            isLive:false,
            oncommingDate:"زمان شروع: دوشنبه 2 آذر - ساعت 10:30",
            language:"گزارش زبان اصلی",
            image:liveProgamImage7
        },
    ]
    return ( 
        <LivePrograms title={"پخش زنده"} program={liveStreamingData}/>
     );
}
 
export default LiveStreaming;