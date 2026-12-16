'use client'
import {  PopupBG } from "@repo/ui";
import Link from "next/link";

import { useState } from "react";
import { GoHeart } from "react-icons/go";
import Image from "next/image";
import { IoMenuOutline } from "react-icons/io5";
import Sidebar from "../sidebar/Sidebar";
import { useModeStore } from "@/stores/mode";

export default function Header() {

    const mode = useModeStore(state=>state.mode)
 


    const [sidebar, setSidebar] = useState(false)
    const [accountSide, setAccountSide] = useState(false)

   
    function closeSidebar(){
        setSidebar(false)
        setAccountSide(false)
    }

    return (
        <main className=" flex items-center relative justify-between px-5 sm:px-10 lg:px-20 h-18 w-full  border-b border-borders/60 ">
            <button onClick={() => setSidebar(true)}><IoMenuOutline className="text-3xl" /></button>
            <Link href='/'> <Image src={`/images/${mode==='light'?'0x7v7Mb8DIDJ8Q4BYqRToX_1794457929545_na1fn_L2hvbWUvdWJ1bnR1L291dGxpbmUtbG9nby1jaXJjbGUtaWNvbi00NjQzNDEtdGlnaHQ.webp':'outline-logo-white-transparent.png'}`} className="w-22 md:w-24   " alt="" width={1000} height={1000} /></Link>

    
                <Link href='/wishlist'> <GoHeart className="text-[26px] " /></Link>
         

      
            {sidebar && <PopupBG close={closeSidebar} />}
            <Sidebar close={closeSidebar} show={sidebar} accountSide={accountSide} toggleAccountSide={() => setAccountSide(prev => !prev)} />
        </main>
    )
}