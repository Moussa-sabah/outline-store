'use client'
import React from 'react'
import { FaRegUser } from "react-icons/fa6";
import { IoIosArrowDown } from "react-icons/io";
import Image from 'next/image';
import Link from 'next/link';
import { MdOutlineDarkMode } from "react-icons/md";
import { FiSun } from "react-icons/fi";
import { useModeStore } from '@/stores/mode';
import { useCustomerStore } from '@/stores/customer_store';
import { useRouter } from 'next/navigation';
import { RiHome3Line } from "react-icons/ri";
import { RiHeartLine } from "react-icons/ri";
import { BiSupport } from "react-icons/bi";
import { IoCloseOutline } from "react-icons/io5";

interface Props {
    show: boolean
    close: () => void
    accountSide: boolean
    toggleAccountSide: () => void
}

export default function Sidebar({ show, accountSide, toggleAccountSide, close }: Props) {

    const router = useRouter();
    const mode = useModeStore(state => state.mode)
    const currentUser = useCustomerStore((state) => state.currentUser)
    const signOut = useCustomerStore((state) => state.signOut)
    const toggleMode = useModeStore(state => state.toggleMode)

    async function handleSignOut() {
        await signOut()
        router.refresh();
        router.push("/");
    }

    function handleWhatsappSupport() {
        const phoneNumber = "9647819100688";

        const message = 'مرحباً، عندي استفسار بخصوص المتجر.';

        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsappUrl, '_blank');
    }


    return (
        <div className={` ${show ? 'translate-x-0' : 'translate-x-full'} ${mode === 'light' ? 'bg-white' : 'bg-primary'} duration-300 right-0 transition-all fixed  top-0 h-screen w-4/5 500:w-3/5 sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/5 z-30 shadow-2xl p-5 flex flex-col gap-8`}>

            <div className='flex items-center justify-between'>
                <Image src={`/images/${mode === 'light' ? '0x7v7Mb8DIDJ8Q4BYqRToX_1794457929545_na1fn_L2hvbWUvdWJ1bnR1L291dGxpbmUtbG9nby1jaXJjbGUtaWNvbi00NjQzNDEtdGlnaHQ.webp' : 'outline-logo-white-transparent.png'}`} className="w-24 md:w-24   " alt="" width={1000} height={1000} />
                <button onClick={close}><IoCloseOutline className='text-3xl cursor-pointer' /></button>
            </div>

            <div className='flex flex-col gap-5 font-semibold '>
                <div className='flex items-center  w-fit hover:opacity-70 transition-all'>
                    <div className=' w-8'><RiHome3Line className='text-2xl' /></div>
                    <Link href='/' className=''>الصفحة الرئيسية</Link>
                </div>

                <div className='flex flex-col  gap-2 w-fit'>
                    <button onClick={toggleAccountSide} className='flex items-center hover:opacity-70 transition-all cursor-pointer'>
                        <div className='w-8'><FaRegUser className='text-xl' /></div>
                        <div className='flex items-center gap-1'>
                            <p>الحساب</p>
                            <IoIosArrowDown className={`${accountSide ? 'rotate-180' : 'rotate-0'} transition-all`} />
                        </div>
                    </button>
                    {accountSide && <div>
                        {currentUser ?
                            <button type="button" className={`${mode === 'light' ? 'bg-primary/5' : 'bg-secondary/20'} px-3 py-1  text-lg rounded-md`} onClick={handleSignOut}>تسجيل الخروج</button>
                            : <div className={`${mode === 'light' ? 'bg-primary/10' : 'bg-white/10 '} p-3  rounded-md flex flex-col gap-3`}>
                                <Link href='/sign-in' className='hover:opacity-70 transition-all'>تسجيل الدخول</Link>
                                <Link href='/sign-up' className='hover:opacity-70 transition-all'>إنشاء حساب</Link>
                            </div>}

                    </div>}
                </div>

                <div className='flex flex-col gap-3'>
                    <p className=''>المظهر</p>
                    <button onClick={toggleMode} className='flex  items-center   w-50 h-9  text-sm  border border-borders rounded-full cursor-pointer'>
                        <div className={`${mode === 'light' ? 'bg-primary text-white' : 'opacity-50'} h-full flex-1 rounded-full  flex items-center justify-center gap-2 `}><FiSun className='text-lg' />فاتح</div>
                        <div className={`${mode === 'dark' ? 'bg-white text-primary' : 'opacity-50'} h-full flex-1 rounded-full flex items-center justify-center gap-2 `}> <MdOutlineDarkMode className='text-lg' />داكن</div>
                    </button>

                </div>

                <div className='flex items-center  hover:opacity-70 transition-all '>
                    <div className=' w-8'><RiHeartLine className='text-2xl' /></div>
                    <Link href='/wishlist'>المفضلة</Link>
                </div>

                <button onClick={handleWhatsappSupport} className='flex items-center cursor-pointer hover:opacity-70 transition-all '>
                    <div className=' w-8'><BiSupport className='text-xl' /></div>
                    <p >الدعم</p>
                </button>

            </div>
        </div>
    )
}
