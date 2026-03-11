import React from "react";
import HeroHomeSection from "../section/HeroHomeSection";
import ShopByCategory from "../section/ShopByCategory";
import BestSellers from "../section/BestSellers";
import Offers from "../section/Offers";
import OurStory from "../section/OurStory";
import Testimonials from "../section/Testimonials";
import TransformSection from "../section/TransformSection";

export default function Home() {
    return (
        <>
            <HeroHomeSection />
            <ShopByCategory />
            <Offers />
            <BestSellers />
            <OurStory />
            <Testimonials />
            <TransformSection />
        </>
    );
}