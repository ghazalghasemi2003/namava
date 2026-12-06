import LivePrograms from "../LivePrograms/LivePrograms";
import image1 from "../../assets/images/livePage/championsLeague/image1.jpg"
import image2 from "../../assets/images/livePage/championsLeague/image2.jpg"
import image3 from "../../assets/images/livePage/championsLeague/image3.jpg"
import image4 from "../../assets/images/livePage/championsLeague/image4.jpg"
import image5 from "../../assets/images/livePage/championsLeague/image5.jpg"
const ChampionsLeague = () => {
    const liveStreamingData=[
        {
            id:"1",
            title:"فوتبال ویارئال - صباح",
            isLive:false,
            oncommingDate:"زمان شروع: سه‌شنبه ۱۷ آذر - ساعت ۲۱:۱۵",
            language:"گزارش زبان اصلی",
            image:image1
        },
        {
            id:"2",
            title:"فوتبال وایکینگ - فاینورد",
            isLive:false,
            oncommingDate:"زمان شروع: سه‌شنبه ۱۷ آذر - ساعت ۲۱:۱۵",
            language:"گزارش زبان اصلی",
            image:image2
        },
        {
            id:"3",
            title:"فوتبال بارسلونا - منچستر سیتی (گزارش فرشاد محمدی مرام)",
            isLive:false,
            oncommingDate:"زمان شروع: سه‌شنبه ۱۷ آذر - ساعت ۲۳:۳۰",
            language:"گزارش زبان اصلی",
            image:image3
        },
        {
            id:"4",
            title:"فوتبال استون ویلا - پاری سن ژرمن (گزارش نیما تاجیک)",
            isLive:false,
            oncommingDate:"زمان شروع: سه‌شنبه ۱۷ آذر - ساعت ۲۳:۳۰",
            language:"گزارش زبان اصلی",
            image:image4
        },
        {
            id:"5",
            title:"فوتبال بایرن مونیخ - اسلاویاپراگ",
            isLive:false,
            oncommingDate:"زمان شروع: سه‌شنبه ۱۷ آذر - ساعت ۲۳:۳۰",
            language:"گزارش زبان اصلی",
            image:image5
        }
    ]
    return ( 
        <LivePrograms title="لیگ قهرمانان اروپا" program={liveStreamingData}/>
     );
}
 
export default ChampionsLeague;