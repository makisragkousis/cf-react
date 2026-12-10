import {useEffect, useState} from "react";

const NameChangerWithEffect = () => {
    const [name, setName] = useState("");

    useEffect(() => {
        document.title = name? `Hello, ${name}` : "Hello, stranger!"
        console.log(document.title);
    }, [name])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    }

    return (
        <>
            <h1 className="text-center text-xl">Hello, {name || "stranger"}</h1>
            <div className="text-center mt-4">
                <input
                    type="text"
                    placeholder="Enter your Name"
                    className="border px-4 py-2"
                    onChange={handleChange}
                    value={name}
                />
            </div>
        </>
    )
}

export default NameChangerWithEffect;