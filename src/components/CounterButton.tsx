interface CounterButtonProps {
    label: string;
    onClick: () => void;
    addClass?: string;
    disabled?: boolean;
}

const CounterButton = ({
                           label,
                           onClick,
                           addClass = "bg-cf-dark-gray",
                           disabled = false,
                       }: CounterButtonProps) => {

    return (
        <button
            className={'text-white py-2 px-4 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed ' + addClass}
            onClick={onClick}
            disabled={disabled}
        >
            {label}
        </button>
    )
}

export default CounterButton;
