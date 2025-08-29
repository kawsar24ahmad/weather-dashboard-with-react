
import Heart from "../../assets/heart.svg"
export default function Favorite({ onShow }) {
    return (
        <div class="p-2 hover:bg-black/30 cursor-pointer flex gap-2 items-center rounded-md transition-all">
            <img src={Heart} alt="" />
            <span onClick={onShow}>Favourite Locations</span>
        </div>
    )
}
