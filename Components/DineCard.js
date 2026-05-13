

export default function DineCard({RestData}) {
    return (
        <div className="max-w-sm flex-none">
       <a target="_blank" href={RestData.cta.link}>
        <div className="relative">
          <img
            className="w-80 h-50 object-cover"
            src={
              "https://media-assets.swiggy.com/swiggy/image/upload/" +
              RestData?.info?.mediaFiles[0]?.url
            }
            alt="Restaurant"
          />
          {/* Gradient overlay behind the text */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black to-transparent"></div>
          {/* Text with higher z-index */}
          <p className="absolute bottom-2 left-2 text-xl text-white z-10">
            {RestData.info.name}
          </p>
          <p className="absolute bottom-2 right-2 text-xl text-white z-10">
            {RestData?.info?.rating?.value}
          </p>
        </div>
        </a>
        <div className="mt-4">
            <div className="flex justify-between">
                <p>{RestData?.info?.cuisines}</p>
                <p>{RestData?.info?.costForTwo}</p>
            </div>

            <div className="flex justify-between">
                <p>{RestData?.info?.locality},{RestData?.info?.locationInfo?.city?.name}</p>
                <p>{RestData?.info?.locationInfo?.distanceString}</p>
            </div>

            <div className="flex container mx-auto bg-green-500 rounded px-2 py-2">
                <p>{RestData?.info?.offerInfoV2?.otherOffers?.offers[0]?.header}</p>
            </div>

            <div>
                
            </div>
        </div>
      </div>
    )
}