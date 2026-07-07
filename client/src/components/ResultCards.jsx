function ResultCards(props) {
    const { title, eid, url, description, photos, tags, onTagClick } = props;
  
  const shortDescription =
      description.length > 100 ? `${description.slice(0, 100)}...` : description;
  
  const handleCopyLink = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(url);
  };
  
  const handleTagClick = (e, tag) => {
    e.preventDefault();
    onTagClick(tag);
  };
  
    return (
      <div className="relative flex flex-row gap-6 border-b border-gray-100 pb-10 last:border-b-0 md:flex-row md:gap-8">
        {/* Large Image */}
        <div className="md:w-1/3">
          <img
            src={photos[0]}
            className="h-64 w-full rounded-2xl object-cover md:h-full md:min-h-[320px]"
            alt={title}
          />
        </div>
  
        {/* Content */}
        <div className="flex flex-1 flex-col pb-14 md:w-2/3">
          <h2 className="text-2xl font-bold leading-snug text-gray-900 md:text-3xl">
            {title}
          </h2>
  
          <p className="mt-3 leading-relaxed text-gray-500">
            {shortDescription}{" "}
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="text-sky-500 underline hover:text-sky-600"
            >
              อ่านต่อ
            </a>
          </p>
  
          {/* Tags */}
          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-500">
            <span>หมวด</span>
            {tags.map((tag, index) => (
              <span key={tag} className="flex items-center gap-x-2">
                {index === tags.length - 1 && tags.length > 1 && <span>และ</span>}
                <a 
                  href="#" 
                  onClick={(e) => handleTagClick(e, tag)}
                  className="underline hover:text-sky-500 cursor-pointer"
                >
                  {tag}
                </a>
              </span>
            ))}
          </div>
  
          {/* Gallery */}
          <div className="mt-5 flex gap-3">
            {photos.slice(1, 4).map((photo, index) => (
              <img
                key={photo}
                src={photo}
                className="h-24 w-24 rounded-xl object-cover md:h-28 md:w-28"
                alt={`${title} ${index + 2}`}
              />
            ))}
          </div>
        </div>
  
        {/* Link Button */}
        <button
          onClick={handleCopyLink}
          aria-label="Copy link"
          className="absolute bottom-10 right-0 flex h-12 w-12 items-center justify-center rounded-full border-2 border-sky-400 bg-white text-sky-500 shadow-md transition hover:bg-sky-50"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
        </button>
      </div>
    );
  }
  
  export default ResultCards;
  
  
  