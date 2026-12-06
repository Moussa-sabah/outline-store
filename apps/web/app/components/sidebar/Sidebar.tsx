'use client'
import React, { useState } from 'react'
import { RiAccountCircleLine } from "react-icons/ri";
import { IoIosArrowDown } from "react-icons/io";
import Image from 'next/image';
import Link from 'next/link';

interface Props {
    show: boolean
    accountSide: boolean
    toggleAccountSide: () => void
}

export default function Sidebar({ show, accountSide, toggleAccountSide }: Props) {



    return (
        <div className={` ${show ? 'translate-x-0' : 'translate-x-full'}  duration-300 right-0 transition-all bg-white fixed  top-0 h-screen w-3/5 z-30 shadow-2xl p-5 flex flex-col gap-8`}>

            <Image src='/images/0x7v7Mb8DIDJ8Q4BYqRToX_1794457929545_na1fn_L2hvbWUvdWJ1bnR1L291dGxpbmUtbG9nby1jaXJjbGUtaWNvbi00NjQzNDEtdGlnaHQ.webp' className="w-24 md:w-24   " alt="" width={1000} height={1000} />

            <div>
                <div className='flex flex-col w-fit gap-1'>
                    <button onClick={toggleAccountSide} className='flex items-center  gap-2 font-semibold'>
                        <RiAccountCircleLine className='text-2xl ' />
                        <p className=' text-xl'>الحساب</p>
                        <IoIosArrowDown className={`${accountSide ? 'rotate-180' : 'rotate-0'} transition-all`} />
                    </button>
                    {accountSide && <div className='bg-primary/5 p-3 text-lg rounded-md flex flex-col gap-3'>
                        <Link href='/sign-in'>تسجيل الدخول</Link>
                        <Link href='/sign-up'>إنشاء حساب</Link>
                    </div>}
                </div>

            </div>
        </div>
    )
}
