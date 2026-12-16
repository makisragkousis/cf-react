import {useState} from "react";

const ControlledInput = () => {
    const [name, setName] = useState<string>("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value);
    }

    return (
        <>
            <div className="text-center">
                <input
                    type="text"
                    value={name}
                    onChange={handleChange}
                    className="border rounded px-4 py-2"
                />
                <p>Value: {name}</p>
            </div>
        </>
    )
}

export default ControlledInput