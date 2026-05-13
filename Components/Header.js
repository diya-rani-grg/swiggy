import { Link } from "react-router"

export default function Header() {

    return(
        <header className="bg-[#ff5200] font-serif">
        <div className=" flex container mx-auto justify-between py-8">
            <div>
                <img className="w-40 h-12" src="https://res.cloudinary.com/dutdah0l9/image/upload/v1720058694/Swiggy_logo_bml6he.png"></img>
            </div>
            <div className="text-white font-bold text-base flex gap-15 items-center">
                <a href="https://www.swiggy.com/corporate/" target="_blank">Swiggy Corporate</a>
                <a href="https://partner.swiggy.com/food/login" target="_blank">Partner with us</a>
                <a className=" border border-white py-3 px-4 rounded-2xl">Get the App</a>
                <a className="border border-black bg-black py-3 px-4 rounded-2xl">Sign in</a>
            </div>
        </div>
        <div className="pt-16 pb-8 relative">
            <img className="w-62 h-112 absolute" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Veggies_new.png"></img>
            <img className="w-62 h-112 absolute right-0"src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/testing/seo-home/Sushi_replace.png"></img>
            <div className="max-w-[60%] text-5xl font-bold container mx-auto text-center text-white">
                Order food. Discover best restaurants. Swiggy it!
            </div>
            <div className="w-322 flex container mx-auto gap-5 mt-10 items-center px-60">
                <input className="w-75 bg-white rounded-2xl py-4 px-6" placeholder="Enter your delivery location"></input>
                <input className="w-120 bg-white rounded-2xl text-l py-4 px-6"placeholder="Search for restuarant, item or more"></input>
            </div>
        </div>
        <div className="flex w-310 h-85 container mx-auto pl-30 pb-5">
            <Link to="/restaurant">
                <img className="w-81 h-75" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/ec86a309-9b06-48e2-9adc-35753f06bc0a_Food3BU.png"></img>
            </Link>

            <a href="https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1">
                <img className="w-81 h-75" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b5c57bbf-df54-4dad-95d1-62e3a7a8424d_IM3BU.png"></img>
            </a>

            <a href="https://www.swiggy.com/dineout">
                <img className="w-81 h-75" src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/MERCHANDISING_BANNERS/IMAGES/MERCH/2024/7/23/b6d9b7ab-91c7-4f72-9bf2-fcd4ceec3537_DO3BU.png"></img>
            </a>
        </div>
        </header>
    )
}