function W_Mensaje({msg, emisor, estado, fecha}) {
    const esMio = emisor === "yo"

    return (
        <div className={`flex ${esMio ? "justify-end" : "justify-start"}`}>
            <div className={`rounded-lg px-3 py-1.5 max-w-[65%] shadow-sm ${esMio ? "bg-[#d9fdd3]" : "bg-white"}`}>
                {/* nombre del que envia si no soy yo */}
                {!esMio && <p className="text-xs font-bold text-green-700">{emisor}</p>}

                {/* texto del mensaje */}
                <p className="text-sm">{msg}</p>

                {/* hora y tick */}
                <div className="flex justify-end items-center gap-1 mt-1">
                    <span className="text-[10px] text-gray-400">{fecha}</span>
                    {esMio && <span className="text-[10px] text-gray-400">✓</span>}
                </div>
            </div>
        </div>
    )
}

export default W_Mensaje
