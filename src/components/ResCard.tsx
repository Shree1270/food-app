import { resLists } from "../constant"


export const ResCard = () => {


    return (
        <div className="mt-10 p-13 grid grid-cols-4 justify-center items-center">
            {resLists.map((res) => (
                <div className="max-h-150">
                    <div className="rounded-xl cursor-pointer hover:scale-95 transition-all w-70 h-46 border border-black/50 shadow-md mb-38">
                        <img src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" + res.card?.card?.info?.cloudinaryImageId}
                            className="rounded-xl w-full h-full object-fill"
                        />

                        <div className="pl-3">
                            <h3 key={res.card?.card?.info?.id} className="pt-2 font-bold ">{res.card?.card?.info?.name}</h3>

                            <span className="flex gap-2">
                                <h4 className="font-semibold ">{res.card?.card?.info?.avgRating} •</h4>
                                <h4 className="font-semibold ">{res.card?.card?.info?.sla.deliveryTime} mins</h4>
                            </span>

                            <h4 className="text-gray-500 overflow-hidden">{res.card?.card?.info?.cuisines.join(", ")}</h4>
                            <h4 className="text-gray-500">{res.card?.card?.info?.locality}</h4>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
