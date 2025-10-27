

export const ResCard = () => {
    return (
        <div className="mt-10 p-13">
            <div className="rounded-xl cursor-pointer hover:scale-95 transition-all w-70 h-46 border border-black/50 shadow-md">
                <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/FOOD_CATALOG/IMAGES/CMS/2025/2/25/1b1dbecd-05f7-417b-baf7-53edbe2c680a_5cc6f0c5-b68d-44c1-901a-c0acfbbc39da.jpeg"
                    className="rounded-xl w-full h-full object-fill"
                />
                <div className="pl-3">
                    <h3 className="pt-2 font-bold">Meghana Foods</h3>

                    <span className="flex gap-2">
                        <h4 className="font-semibold ">4.6 •</h4>
                        <h4 className="font-semibold ">20-25 mins</h4>
                    </span>

                    <h4 className="text-gray-500">South Indian, Fast Food</h4>
                    <h4 className="text-gray-500">Ashok Nagar</h4>
                </div>
            </div>
        </div>
    )
}
