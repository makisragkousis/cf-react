import {useEffect, useRef, useState} from "react";
import CounterButton from "@/components/CounterButton.tsx";

interface Message {
    id: number;
    text: string;
}

const ChatBot = () => {

    const initialMessages = [
        {id: 1, text: 'Hello', },
        {id: 2, text: 'How are you?', },
    ]

    const [messages, setMessages] = useState<Message[]>(initialMessages);

    const bottomRef = useRef<HTMLDivElement>(null);

    const addMessage = () => {
        setMessages((prev) => [
            ...prev,
            {id: prev.length +1, text: `Msg ${prev.length + 1}`}
        ])
    }

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth'});
    }, [messages]);

    return (
        <>
            <div className="pt-36">
                <div className="h-40 overflow-y-auto border px-4 py-2">
                    {messages.map((message) => (
                        <p key={message.id}>{message.text}</p>
                    ))}
                    <div ref={bottomRef}/>
                </div>
                <div className="text-center pt-4">
                    <CounterButton label="Add a message"  onClick={addMessage}/>
                </div>
            </div>
        </>
    )
}
export default ChatBot;