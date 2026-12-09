interface CardProps {
    title: string;
    description?: string;
    children: React.ReactNode;
}

const Card = ({title, description, children}: CardProps) => {
    return (
        <>
            <div className="mx-auto my-12 max-w-md rounded-lg border border-black bg-white p-6 mt-48">
                <h2 className="mb-2 text-lg font-bold text-black">{title}</h2>
                <p>{description}</p>
                <div className="text-red mt-4">{children}</div>
            </div>
        </>
    )
}

export default Card;