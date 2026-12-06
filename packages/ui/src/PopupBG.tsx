

interface Props {
    close: () => void
    reset: () => void
}

export default function PopupBG({ close, reset }: Props) {

    function closePopupBG() {
        close()
        reset()
    }
    return (
        <div onClick={closePopupBG} className={`z-20 fixed top-0 left-0 w-full h-screen bg-black/30 cursor-pointer `} />

    )
}
