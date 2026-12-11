import {useEffect, useRef} from "react";

const FocusInput = () => {

    const inputRef = useRef<HTMLInputElement>(null)

    // useEffect(() => {inputRef.current?.focus()}, [])

    const handleClick = () => {
        inputRef.current?.focus()
    }

    return (
        <>
            <div className="text-center space-x-4 mt-12">
                <input ref={inputRef} type="text" className="border px-4 py-2"/>
                <button
                    onClick={handleClick}
                    className="bg-cf-dark-gray text-white px-4 py-2">
                    Focus Input
                </button>
            </div>
        </>
    )
}
export default FocusInput