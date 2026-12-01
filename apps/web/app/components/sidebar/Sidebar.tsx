
import React from 'react'


import Image from 'next/image';

interface Props {
    show: boolean
}

export default function Sidebar({ show }: Props) {
    return (
        <div className={` ${show?'translate-x-0':'translate-x-full'} duration-300 right-0 transition-all bg-white fixed  top-0 h-screen w-3/5 z-30 shadow-2xl p-5 flex flex-col gap-8`}>

            <Image src='/images/0x7v7Mb8DIDJ8Q4BYqRToX_1794457929545_na1fn_L2hvbWUvdWJ1bnR1L291dGxpbmUtbG9nby1jaXJjbGUtaWNvbi00NjQzNDEtdGlnaHQ.webp' className="w-22 md:w-24   " alt="" width={1000} height={1000} />

        </div>
    )
}
