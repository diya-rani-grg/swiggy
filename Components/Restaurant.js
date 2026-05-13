import { useEffect, useState } from "react";
import RestCard from "./RestCard";
import Shimmer from "../Utils/Shimmer";

export default function Restaurant() {

   const [restData, setRestData] = useState([]);

   useEffect(() => {

      async function fetchData() {

         try {

            const proxyServer =
               "https://cors-anywhere.herokuapp.com/";

            const swiggyAPI =
               "https://www.swiggy.com/dapi/restaurants/list/v5?lat=28.7040592&lng=77.10249019999999&is-seo-homepage-enabled=true";

            const response = await fetch(proxyServer + swiggyAPI);

            const data = await response.json();

            // console.log(data);

            const restaurantData = data?.data?.cards?.find(
               (item) =>
                  item?.card?.card?.gridElements?.infoWithStyle?.restaurants
            );

            setRestData(
               restaurantData?.card?.card?.gridElements?.infoWithStyle?.restaurants || []
            );

         } catch (err) {
            console.log(err);
         }
      }

      fetchData();

   }, []);

   if(restData.length==0)
           return <Shimmer></Shimmer>

   return (
      <>
      <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">

         {
            restData.map((restInfo) => (
               <RestCard
                  key={restInfo.info.id}
                  restInfo={restInfo}
               />
            ))
         }

      </div>
      </>
   );
}