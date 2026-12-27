import { useRef } from "react";
import { assets } from "../assets/assets";
import { useAppContext } from "../context/AppContext";

export default function Header() {
    const { setInput, input } = useAppContext();
    const inputRef = useRef(null);

    const onSubmitHandler = (e) => {
        e.preventDefault();
        setInput(inputRef.current.value.trim());
    };

    const onClear = () => {
        setInput("");
        inputRef.current.value = "";
    };

    return (
        <section className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-16 sm:pt-20 pb-8 overflow-hidden">

            <img
                src={assets.gradientBackground}
                className="absolute top-0 left-1/2 -translate-x-1/2 -z-10 w-full max-w-5xl opacity-40 pointer-events-none"
                alt=""
            />

            <div className="text-center">

                <div className="inline-flex items-center gap-3 px-5 py-2 mb-6 border border-primary/20 bg-primary/10 rounded-full text-sm text-primary">
                    <span>New: AI feature integrated</span>
                    <img src={assets.star_icon} className="w-3" alt="" />
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight text-gray-800">
                    Your Own <span className="text-primary">Blogging</span>
                    <br className="hidden sm:block" /> Platform.
                </h1>

                <p className="mt-6 mb-8 max-w-2xl mx-auto text-sm sm:text-base leading-7 text-gray-500">
                    This is your space to think out loud, to share what matters,
                    and to write without filters. Whether it's one word or a
                    thousand, your story starts right here.
                </p>

                <form
                    onSubmit={onSubmitHandler}
                    className="flex items-center max-w-xl mx-auto p-1.5 bg-white border border-gray-200 rounded-xl shadow-sm focus-within:border-primary transition"
                >
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Search blogs by title or category..."
                        required
                        defaultValue={input}
                        className="flex-1 min-w-0 px-3 sm:px-4 py-3 outline-none text-sm sm:text-base text-gray-700"
                    />

                    <button
                        type="submit"
                        className="bg-primary text-white px-5 sm:px-8 py-3 rounded-lg text-sm font-medium hover:opacity-90 transition cursor-pointer"
                    >
                        Search
                    </button>
                </form>

                {input && (
                    <button
                        onClick={onClear}
                        className="mt-4 text-sm text-gray-500 hover:text-primary underline underline-offset-4 cursor-pointer"
                    >
                        Clear search
                    </button>
                )}

            </div>
        </section>
    );
}