import categoryImage1 from "../../assets/images/categoryPage/category1.jpg"
import categoryImage2 from "../../assets/images/categoryPage/category2.jpg"
import categoryImage3 from "../../assets/images/categoryPage/category3.jpg"
import categoryImage4 from "../../assets/images/categoryPage/category4.jpg"
import categoryImage5 from "../../assets/images/categoryPage/category5.jpg"
import categoryImage6 from "../../assets/images/categoryPage/category6.jpg"
import categoryImage7 from "../../assets/images/categoryPage/category7.jpg"
import categoryImage8 from "../../assets/images/categoryPage/category8.jpg"
import categoryImage9 from "../../assets/images/categoryPage/category9.jpg"
import categoryImage10 from "../../assets/images/categoryPage/category10.jpg"
import categoryImage11 from "../../assets/images/categoryPage/category11.jpg"
import categoryImage12 from "../../assets/images/categoryPage/category12.jpg"
import categoryImage13 from "../../assets/images/categoryPage/category13.jpg"
import categoryImage14 from "../../assets/images/categoryPage/category14.jpg"
import categoryImage15 from "../../assets/images/categoryPage/category15.jpg"
import categoryImage16 from "../../assets/images/categoryPage/category16.jpg"
import categoryImage17 from "../../assets/images/categoryPage/category17.jpg"
import categoryImage18 from "../../assets/images/categoryPage/category18.jpg"
import categoryImage19 from "../../assets/images/categoryPage/category19.jpg"
import categoryImage20 from "../../assets/images/categoryPage/category20.jpg"
import categoryImage21 from "../../assets/images/categoryPage/category21.jpg"
import categoryImage22 from "../../assets/images/categoryPage/category22.jpg"
import categoryImage23 from "../../assets/images/categoryPage/category23.jpg"
import categoryImage24 from "../../assets/images/categoryPage/category24.jpg"
import categoryImage25 from "../../assets/images/categoryPage/category25.jpg"
const Categories = () => {
    const categoryData=[
        {
            id:"1",
            title:"دوبله نماوا",
            image:categoryImage1
        },
        {
            id:"2",
            title:"انیمه و انیمیشن",
            image:categoryImage2
        },
        {
            id:"3",
            title:"ایرانی",
            image:categoryImage3
        },
        {
            id:"4",
            title:"کره ای",
            image:categoryImage4
        },
        {
            id:"5",
            title:"هندی",
            image:categoryImage5
        },
        {
            id:"6",
            title:"ترکی",
            image:categoryImage6
        },
        {
            id:"7",
            title:"برترین ها",
            image:categoryImage7
        },
        {
            id:"8",
            title:"اسکار",
            image:categoryImage8
        },
        {
            id:"9",
            title:"آموزش و سرگرمی",
            image:categoryImage9
        },
        {
            id:"10",
            title:"اکشن",
            image:categoryImage10
        },
        {
            id:"11",
            title:"کمدی",
            image:categoryImage11
        },
        {
            id:"12",
            title:"ترسناک",
            image:categoryImage12
        },
        {
            id:"13",
            title:"عاشقانه",
            image:categoryImage13
        },
        {
            id:"14",
            title:"درام",
            image:categoryImage14
        },
        {
            id:"15",
            title:"علمی تخیلی",
            image:categoryImage15
        },
        {
            id:"16",
            title:"مستند",
            image:categoryImage16
        },
        {
            id:"17",
            title:"خانوادگی",
            image:categoryImage17
        },
        {
            id:"18",
            title:"کلاسیک",
            image:categoryImage18
        },
        {
            id:"19",
            title:"جنایی",
            image:categoryImage19
        },
        {
            id:"20",
            title:"ماجراجویی",
            image:categoryImage20
        },
        {
            id:"21",
            title:"فیلم های کوتاه",
            image:categoryImage21
        },
        {
            id:"22",
            title:"ریلیتی شو",
            image:categoryImage22
        },
        {
            id:"23",
            title:"پخش زنده",
            image:categoryImage23
        },
        {
            id:"24",
            title:"کودک",
            image:categoryImage24
        },
        {
            id:"25",
            title:"موسیقی متن",
            image:categoryImage25
        },
    ]
    return ( 
    <div className="max-w-355 mx-auto max-xl:px-4 pb-4">
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-3">
            {categoryData.map(elem=>{
                return <div key={elem.id} className="w-full h-full relative text-white text-xs sm:text-lg">
                    <img src={elem.image} alt={elem.title} />
                    <div className="absolute top-0 right-0 px-2 sm:px-6 h-full flex items-center"><h2>{elem.title}</h2></div>
                </div>
            })}
        </div>
    </div>
     );
}
 
export default Categories;