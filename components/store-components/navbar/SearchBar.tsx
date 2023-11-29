const SearchBar = () => {
    return (
        <div className="relative flex sm:w-32 md:w-36 lg:w-48">
            <input
                type="text"
                id="VisualSearchInput"
                className="w-full hidden sm:flex sm:flex-1 bg-white border border-gray-300 rounded-md py-2 px-4 focus:outline-none focus:ring focus:border-blue-300"
                name="search"
                autoComplete="off"
                data-var="vsInput"
                tabIndex={0}
                placeholder="Search"
                aria-label="Search Products"
                role="combobox"
                aria-controls="VisualSearchSuggestionsList"
                aria-owns="VisualSearchSuggestionsList"
                aria-expanded="false"
            />
            <button
                className="sm:absolute sm:right-4 sm:top-2"
            >
                <svg
                    aria-hidden="true"
                    className="text-black sm:text-gray-500 hover:text-gray-700"
                    focusable="false"
                    viewBox="0 0 24 24"
                    role="img"
                    width="24px"
                    height="24px"
                    fill="none"
                >
                    <path
                        stroke="currentColor"
                        strokeWidth="1"
                        d="M13.962 16.296a6.716 6.716 0 01-3.462.954 6.728 6.728 0 01-4.773-1.977A6.728 6.728 0 013.75 10.5c0-1.864.755-3.551 1.977-4.773A6.728 6.728 0 0110.5 3.75c1.864 0 3.551.755 4.773 1.977A6.728 6.728 0 0117.25 10.5a6.726 6.726 0 01-.921 3.407c-.517.882-.434 1.988.289 2.711l3.853 3.853"
                    ></path>
                </svg>
            </button>
        </div>
    );
};

export default SearchBar;
