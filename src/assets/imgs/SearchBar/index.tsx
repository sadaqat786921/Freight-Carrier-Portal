import svgPaths from "@/assets/imgs/SearchBar/svg-yjct5fnmal"

function Search() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="search">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="14"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
        width="14"
      >
        <g clipPath="url(#clip0_0_4)" id="search">
          <path
            d={svgPaths.pb810ec0}
            id="Vector"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
        <defs>
          <clipPath id="clip0_0_4">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

export default function SearchBar() {
  return (
    <div
      className="bg-[#f3f4f6] content-stretch flex gap-[10px] items-center px-[12px] relative rounded-[8px] size-full"
      data-name="search-bar"
    >
      <Search />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#9ca3af] text-[13px] whitespace-nowrap">
        Search...
      </p>
    </div>
  )
}
