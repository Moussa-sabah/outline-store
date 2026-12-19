'use client'

import { Product_image } from "@repo/types"
import Image from "next/image"

import { useState } from "react"



interface Props {
    images: Product_image[]
}

export default function ProductImages({ images }: Props) {


    const [currentImageIndex, setCurrentImageIndex] = useState<number>(0)

    function changeImage(imageIndex: number) {
        setCurrentImageIndex(imageIndex)
    }

    return (
        <div className="  flex flex-col md:flex-row gap-2">
            <Image width={1000} height={1000} alt="" src={images[currentImageIndex]?.url as string} className=" md:hidden h-100  xxs_xs:w-90 xxs_xs:h-100 md:h-120 md:w-110  object-cover rounded-md md:rounded-lg lg_xl:rounded-2xl border border-borders" />
            <div className="flex flex-row justify-center md:flex-col md:justify-start  gap-2 ">
                {images?.map((image, index) =>
                    <Image onClick={() => changeImage(index)} key={index} width={1000} height={1000} alt="" src={image.url} className="h-17 w-16  xxs_xs:h-22 xxs_xs:w-21 md:h-28.5 md:w-27.5 rounded-md lg_xl:rounded-xl object-cover border border-borders" />
                )}
            </div>

            <Image width={1000} height={1000} alt="" src={images[currentImageIndex]?.url as string} className=" hidden md:block h-120 w-110  object-cover  rounded-lg lg_xl:rounded-2xl border border-borders" />

        </div>
    )
}