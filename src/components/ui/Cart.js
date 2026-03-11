import { Link } from "react-router-dom";

export default function Cart() {
    return (
        <Link to={"/cart"} className="w-[30px] h-[30px]">
            <img className="w-full h-full" src={require("../../assets/icons/cart.svg").default} alt="" />
        </Link>
    );
}