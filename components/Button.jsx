import Loading from "./Loading.jsx";

function Button({ text, disabled, loading, onClick }) {
    return (
        <button
            disabled={disabled}
            className={`w-full bg-primary disabled:bg-primary-disabled rounded-10 py-2.5 text-white text-lg cursor-pointer ${
                loading && "cursor-not-allowed pointer-events-none"}
            `}
            onClick={onClick}
        >
            {loading ? <Loading /> : text}
        </button>
    )
}
export default Button;