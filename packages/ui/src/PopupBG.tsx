

interface Props {
    close: () => void
}

export default function PopupBG({ close }: Props) {


    return (
        <div onClick={close} className={`z-20 fixed top-0 left-0 w-full h-screen bg-black/30 cursor-pointer `} />

    )
}
