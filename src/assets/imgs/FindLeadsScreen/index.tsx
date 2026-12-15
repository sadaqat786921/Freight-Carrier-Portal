import svgPaths from "@/assets/imgs/FindLeadsScreen/svg-t8z877euby"
import imgExteriaLogoV31 from "@/assets/imgs/FindLeadsScreen/5450d4f82ce383ddddced249deb7aaf33f7045d8.png"

function LayoutDashboard() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="layout-dashboard">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="18"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
        width="18"
      >
        <g id="layout-dashboard">
          <g id="Vector">
            <path
              d={svgPaths.p2f7c3ff0}
              stroke="white"
              strokeLinecap="round"
              strokeOpacity="0.501961"
            />
            <path
              d={svgPaths.p772e900}
              stroke="white"
              strokeLinecap="round"
              strokeOpacity="0.501961"
            />
            <path
              d={svgPaths.p99ad200}
              stroke="white"
              strokeLinecap="round"
              strokeOpacity="0.501961"
            />
            <path
              d={svgPaths.p3fc0d440}
              stroke="white"
              strokeLinecap="round"
              strokeOpacity="0.501961"
            />
          </g>
        </g>
      </svg>
    </div>
  )
}

function NavigationItem() {
  return (
    <div
      className="content-stretch flex gap-[10px] h-[42px] items-center px-[12px] relative rounded-[8px] shrink-0 w-full"
      data-name="Navigation item"
    >
      <LayoutDashboard />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.5)] whitespace-nowrap">
        Dashboard
      </p>
    </div>
  )
}

function DatabaseSearch() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="database-search">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="18"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
        width="18"
      >
        <g id="database-search">
          <path
            d={svgPaths.p255d7800}
            id="Vector"
            stroke="white"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  )
}

function NavigationItem1() {
  return (
    <div
      className="bg-[#315bea] content-stretch flex gap-[10px] h-[42px] items-center px-[12px] relative rounded-[8px] shrink-0 w-full"
      data-name="Navigation item"
    >
      <DatabaseSearch />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap">
        Find Leads
      </p>
    </div>
  )
}

function UserRound() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="user-round">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="18"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
        width="18"
      >
        <g id="user-round">
          <path
            d={svgPaths.p1be63f60}
            id="Vector"
            stroke="white"
            strokeLinecap="round"
            strokeOpacity="0.501961"
          />
        </g>
      </svg>
    </div>
  )
}

function NavigationItem2() {
  return (
    <div
      className="content-stretch flex gap-[10px] h-[42px] items-center px-[12px] relative rounded-[8px] shrink-0 w-full"
      data-name="Navigation item"
    >
      <UserRound />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.5)] whitespace-nowrap">
        My Leads
      </p>
    </div>
  )
}

function ChartNetwork() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="chart-network">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="18"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
        width="18"
      >
        <g id="chart-network">
          <path
            d={svgPaths.p39228200}
            id="Vector"
            stroke="white"
            strokeLinecap="round"
            strokeOpacity="0.501961"
          />
        </g>
      </svg>
    </div>
  )
}

function NavigationItem3() {
  return (
    <div
      className="content-stretch flex gap-[10px] h-[42px] items-center px-[12px] relative rounded-[8px] shrink-0 w-full"
      data-name="Navigation item"
    >
      <ChartNetwork />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.5)] whitespace-nowrap">
        Pipeline
      </p>
    </div>
  )
}

function MessageCircle() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="message-circle">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="18"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
        width="18"
      >
        <g id="message-circle">
          <path
            d={svgPaths.p16ccbb80}
            id="Vector"
            stroke="white"
            strokeLinecap="round"
            strokeOpacity="0.501961"
          />
        </g>
      </svg>
    </div>
  )
}

function NavigationItem4() {
  return (
    <div
      className="content-stretch flex gap-[10px] h-[42px] items-center px-[12px] relative rounded-[8px] shrink-0 w-full"
      data-name="Navigation item"
    >
      <MessageCircle />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.5)] whitespace-nowrap">
        Messages
      </p>
    </div>
  )
}

function Workflow() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="workflow">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="18"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
        width="18"
      >
        <g id="workflow">
          <path
            d={svgPaths.p108a2c20}
            id="Vector"
            stroke="white"
            strokeLinecap="round"
            strokeOpacity="0.501961"
          />
        </g>
      </svg>
    </div>
  )
}

function NavigationItem5() {
  return (
    <div
      className="content-stretch flex gap-[10px] h-[42px] items-center px-[12px] relative rounded-[8px] shrink-0 w-full"
      data-name="Navigation item"
    >
      <Workflow />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.5)] whitespace-nowrap">
        Automation
      </p>
    </div>
  )
}

function ChartLine() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="chart-line">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="18"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
        width="18"
      >
        <g id="chart-line">
          <path
            d={svgPaths.pbb6ce00}
            id="Vector"
            stroke="white"
            strokeLinecap="round"
            strokeOpacity="0.501961"
          />
        </g>
      </svg>
    </div>
  )
}

function NavigationItem6() {
  return (
    <div
      className="content-stretch flex gap-[10px] h-[42px] items-center px-[12px] relative rounded-[8px] shrink-0 w-full"
      data-name="Navigation item"
    >
      <ChartLine />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[13px] text-[rgba(255,255,255,0.5)] whitespace-nowrap">
        Reports
      </p>
    </div>
  )
}

function PrimaryNavigation() {
  return (
    <div
      className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-full"
      data-name="Primary navigation"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[10px] text-[rgba(255,255,255,0.25)] tracking-[1px] uppercase whitespace-nowrap">
        Main Menu
      </p>
      <NavigationItem />
      <NavigationItem1 />
      <NavigationItem2 />
      <NavigationItem3 />
      <NavigationItem4 />
      <NavigationItem5 />
      <NavigationItem6 />
    </div>
  )
}

function AvatarCircle() {
  return (
    <div
      className="bg-[#315bea] content-stretch flex flex-col items-center justify-center relative rounded-[999px] shrink-0 size-[34px]"
      data-name="avatar-circle"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">
        AF
      </p>
    </div>
  )
}

function User() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start leading-[normal] min-w-px not-italic relative whitespace-nowrap"
      data-name="User"
    >
      <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold relative shrink-0 text-[12px] text-white">
        Albert Flores
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[11px] text-[rgba(255,255,255,0.38)]">
        Administrator
      </p>
    </div>
  )
}

function Account() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.04)] content-stretch flex gap-[10px] items-center p-[12px] relative rounded-[10px] shrink-0 w-full"
      data-name="Account"
    >
      <AvatarCircle />
      <User />
    </div>
  )
}

function Sidebar() {
  return (
    <div
      className="bg-[#0b1020] content-stretch flex flex-col gap-[28px] h-full items-start pb-[24px] pt-[28px] px-[16px] relative shrink-0 w-[220px]"
      data-name="Sidebar"
    >
      <div
        className="h-[46px] relative shrink-0 w-[180px]"
        data-name="Exteria Logo v3 1"
      >
        <img
          alt=""
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
          src={imgExteriaLogoV31}
        />
      </div>
      <PrimaryNavigation />
      <Account />
    </div>
  )
}

function PageTitleGroup() {
  return (
    <div
      className="content-stretch flex items-center relative shrink-0"
      data-name="page-title-group"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#0b1020] text-[17px] tracking-[-0.3px] whitespace-nowrap">
        Find Leads
      </p>
    </div>
  )
}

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
        <g clipPath="url(#clip0_0_11)" id="search">
          <path
            d={svgPaths.pb810ec0}
            id="Vector"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
        <defs>
          <clipPath id="clip0_0_11">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function SearchBar() {
  return (
    <div
      className="bg-[#f3f4f6] content-stretch flex gap-[10px] h-[36px] items-center px-[12px] relative rounded-[8px] shrink-0 w-[200px]"
      data-name="search-bar"
    >
      <Search />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#9ca3af] text-[13px] whitespace-nowrap">
        Search...
      </p>
    </div>
  )
}

function Bell() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="bell">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="16"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
        width="16"
      >
        <g id="bell">
          <path
            d={svgPaths.p1033e080}
            id="Vector"
            stroke="#6B7280"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  )
}

function NotifBtn() {
  return (
    <div
      className="bg-[#f3f4f6] content-stretch flex flex-col items-center justify-center relative rounded-[8px] shrink-0 size-[36px]"
      data-name="notif-btn"
    >
      <Bell />
    </div>
  )
}

function AvatarCircle1() {
  return (
    <div
      className="bg-[#315bea] content-stretch flex flex-col items-center justify-center relative rounded-[999px] shrink-0 size-[34px]"
      data-name="avatar-circle"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap">
        AF
      </p>
    </div>
  )
}

function Utilities() {
  return (
    <div
      className="content-stretch flex gap-[16px] items-center relative shrink-0"
      data-name="Utilities"
    >
      <SearchBar />
      <NotifBtn />
      <AvatarCircle1 />
    </div>
  )
}

function TopBar() {
  return (
    <div
      className="bg-white content-stretch flex h-[64px] items-center justify-between px-[28px] relative shrink-0 w-full"
      data-name="Top bar"
    >
      <div
        aria-hidden
        className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none"
      />
      <PageTitleGroup />
      <Utilities />
    </div>
  )
}

function Introduction() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start leading-[normal] not-italic relative shrink-0 whitespace-nowrap"
      data-name="Introduction"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#0b1020] text-[20px] tracking-[-0.4px]">
        Start a sourcing job
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#6b7280] text-[13px]">
        Set three criteria and FreightFlow will build a qualified lead list.
      </p>
    </div>
  )
}

function Filter() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="filter">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="14"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
        width="14"
      >
        <g clipPath="url(#clip0_0_22)" id="filter">
          <path
            d={svgPaths.p2bf4c380}
            id="Vector"
            stroke="#315BEA"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
        <defs>
          <clipPath id="clip0_0_22">
            <rect fill="white" height="14" width="14" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function FormIcon() {
  return (
    <div
      className="bg-[#eff6ff] content-stretch flex flex-col items-center justify-center relative rounded-[8px] shrink-0 size-[28px]"
      data-name="form-icon"
    >
      <Filter />
    </div>
  )
}

function FormHeader() {
  return (
    <div
      className="content-stretch flex gap-[8px] items-center relative shrink-0"
      data-name="form-header"
    >
      <FormIcon />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#0b1020] text-[14px] whitespace-nowrap">
        Sourcing Criteria
      </p>
    </div>
  )
}

function ChevronDown() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="chevron-down">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="12"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
        width="12"
      >
        <g id="chevron-down">
          <path
            d="M3 4.5L6 7.5L9 4.5"
            id="Vector"
            stroke="#6B7280"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  )
}

function Control() {
  return (
    <div
      className="bg-[#f8f9ff] content-stretch flex h-[44px] items-center justify-between px-[14px] relative rounded-[10px] shrink-0 w-full"
      data-name="Control"
    >
      <div
        aria-hidden
        className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[10px]"
      />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#0b1020] text-[14px] whitespace-nowrap">
        Spain
      </p>
      <ChevronDown />
    </div>
  )
}

function Field() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px relative"
      data-name="Field"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#374151] text-[12px] tracking-[0.2px] whitespace-nowrap">
        FROM
      </p>
      <Control />
    </div>
  )
}

function ArrowRight() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="arrow-right">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="16"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
        width="16"
      >
        <g id="arrow-right">
          <path
            d={svgPaths.p3bfa7a00}
            id="Vector"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function ArrowSep() {
  return (
    <div
      className="content-stretch flex flex-col h-[44px] items-center justify-center relative shrink-0 w-[32px]"
      data-name="arrow-sep"
    >
      <ArrowRight />
    </div>
  )
}

function ChevronDown1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="chevron-down">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="12"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
        width="12"
      >
        <g id="chevron-down">
          <path
            d="M3 4.5L6 7.5L9 4.5"
            id="Vector"
            stroke="#6B7280"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  )
}

function Control1() {
  return (
    <div
      className="bg-[#f8f9ff] content-stretch flex h-[44px] items-center justify-between px-[14px] relative rounded-[10px] shrink-0 w-full"
      data-name="Control"
    >
      <div
        aria-hidden
        className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[10px]"
      />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#0b1020] text-[14px] whitespace-nowrap">
        Germany
      </p>
      <ChevronDown1 />
    </div>
  )
}

function Field1() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px relative"
      data-name="Field"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#374151] text-[12px] tracking-[0.2px] whitespace-nowrap">
        TO
      </p>
      <Control1 />
    </div>
  )
}

function Route() {
  return (
    <div
      className="content-stretch flex gap-[16px] items-center justify-center relative shrink-0 w-full"
      data-name="Route"
    >
      <Field />
      <ArrowSep />
      <Field1 />
    </div>
  )
}

function ChevronDown2() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="chevron-down">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="12"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
        width="12"
      >
        <g id="chevron-down">
          <path
            d="M3 4.5L6 7.5L9 4.5"
            id="Vector"
            stroke="#6B7280"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  )
}

function Control2() {
  return (
    <div
      className="bg-[#f8f9ff] content-stretch flex h-[44px] items-center justify-between px-[14px] relative rounded-[10px] shrink-0 w-full"
      data-name="Control"
    >
      <div
        aria-hidden
        className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[10px]"
      />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#0b1020] text-[14px] whitespace-nowrap">
        Manufacturing · Automotive Parts
      </p>
      <ChevronDown2 />
    </div>
  )
}

function Field2() {
  return (
    <div
      className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full"
      data-name="Field"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#374151] text-[12px] tracking-[0.2px] whitespace-nowrap">
        INDUSTRY
      </p>
      <Control2 />
    </div>
  )
}

function SizeOption() {
  return (
    <div
      className="bg-white content-stretch flex flex-col h-[36px] items-start justify-center px-[16px] relative rounded-[8px] shrink-0"
      data-name="Size option"
    >
      <div
        aria-hidden
        className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] whitespace-nowrap">
        Small
      </p>
    </div>
  )
}

function SizeOption1() {
  return (
    <div
      className="bg-[#eff6ff] content-stretch flex flex-col h-[36px] items-start justify-center px-[16px] relative rounded-[8px] shrink-0"
      data-name="Size option"
    >
      <div
        aria-hidden
        className="absolute border-[#315bea] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#315bea] text-[13px] whitespace-nowrap">
        Medium
      </p>
    </div>
  )
}

function SizeOption2() {
  return (
    <div
      className="bg-white content-stretch flex flex-col h-[36px] items-start justify-center px-[16px] relative rounded-[8px] shrink-0"
      data-name="Size option"
    >
      <div
        aria-hidden
        className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[normal] not-italic relative shrink-0 text-[#6b7280] text-[13px] whitespace-nowrap">
        Large
      </p>
    </div>
  )
}

function SizeOptions() {
  return (
    <div
      className="content-stretch flex gap-[8px] items-start relative shrink-0"
      data-name="Size options"
    >
      <SizeOption />
      <SizeOption1 />
      <SizeOption2 />
    </div>
  )
}

function CompanySize() {
  return (
    <div
      className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full"
      data-name="Company size"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#374151] text-[12px] tracking-[0.2px] whitespace-nowrap">
        COMPANY SIZE
      </p>
      <SizeOptions />
    </div>
  )
}

function Play() {
  return (
    <div className="relative shrink-0 size-[14px]" data-name="play">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="14"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
        width="14"
      >
        <g id="play">
          <path
            d={svgPaths.p333e2600}
            id="Vector"
            stroke="white"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function Button() {
  return (
    <div
      className="bg-[#315bea] content-stretch drop-shadow-[0px_4px_6px_rgba(49,91,234,0.19)] flex gap-[8px] h-[42px] items-center px-[20px] relative rounded-[8px] shrink-0"
      data-name="Button"
    >
      <Play />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[13px] text-white whitespace-nowrap">
        Start Sourcing Job
      </p>
    </div>
  )
}

function FormAction() {
  return (
    <div
      className="content-stretch flex items-center justify-between relative shrink-0 w-full"
      data-name="Form action"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#9ca3af] text-[12px] whitespace-nowrap">
        Results will appear below after job completes
      </p>
      <Button />
    </div>
  )
}

function CriteriaForm() {
  return (
    <div
      className="bg-white content-stretch drop-shadow-[0px_2px_6px_rgba(11,16,32,0.05)] flex flex-col gap-[20px] items-start p-[24px] relative rounded-[14px] shrink-0 w-full"
      data-name="Criteria form"
    >
      <div
        aria-hidden
        className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]"
      />
      <FormHeader />
      <Route />
      <Field2 />
      <CompanySize />
      <FormAction />
    </div>
  )
}

function CompletedBadge() {
  return (
    <div
      className="bg-[#dcfce7] content-stretch flex flex-col items-start px-[10px] py-[3px] relative rounded-[999px] shrink-0"
      data-name="completed-badge"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#16a34a] text-[11px] whitespace-nowrap">
        Completed
      </p>
    </div>
  )
}

function JobTitleRow() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-center relative shrink-0"
      data-name="job-title-row"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#0b1020] text-[14px] whitespace-nowrap">
        Sourcing Job - Spain to Germany
      </p>
      <CompletedBadge />
    </div>
  )
}

function JobDetails() {
  return (
    <div
      className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0"
      data-name="Job details"
    >
      <JobTitleRow />
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#9ca3af] text-[12px] whitespace-nowrap">
        Started 10 min ago
      </p>
    </div>
  )
}

function Button1() {
  return (
    <div
      className="bg-white content-stretch flex h-[36px] items-center px-[16px] relative rounded-[8px] shrink-0"
      data-name="Button"
    >
      <div
        aria-hidden
        className="absolute border-[#e5e7eb] border-[1.5px] border-solid inset-0 pointer-events-none rounded-[8px]"
      />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#374151] text-[13px] whitespace-nowrap">
        View in My Leads →
      </p>
    </div>
  )
}

function JobHeading() {
  return (
    <div
      className="content-stretch flex items-center justify-between relative shrink-0 w-full"
      data-name="Job heading"
    >
      <JobDetails />
      <Button1 />
    </div>
  )
}

function Check() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="12"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
        width="12"
      >
        <g id="check">
          <path
            d={svgPaths.p2a580400}
            id="Vector"
            stroke="white"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function StepDot() {
  return (
    <div
      className="bg-[#2e9e5b] content-stretch flex flex-col items-center justify-center relative rounded-[999px] shrink-0 size-[26px]"
      data-name="step-dot"
    >
      <Check />
    </div>
  )
}

function IndicatorRow() {
  return (
    <div
      className="content-stretch flex items-center relative shrink-0 w-full"
      data-name="Indicator row"
    >
      <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Connector">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg
            className="block size-full"
            fill="none"
            height="2"
            preserveAspectRatio="none"
            viewBox="0 0 126.5 2"
            width="126.5"
          >
            <line
              id="Connector"
              stroke="#F3F4F6"
              strokeWidth="2"
              x2="126.5"
              y1="1"
              y2="1"
            />
          </svg>
        </div>
      </div>
      <StepDot />
      <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Connector">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg
            className="block size-full"
            fill="none"
            height="2"
            preserveAspectRatio="none"
            viewBox="0 0 126.5 2"
            width="126.5"
          >
            <line
              id="Connector"
              stroke="#2E9E5B"
              strokeWidth="2"
              x2="126.5"
              y1="1"
              y2="1"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

function ProgressStep() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px relative"
      data-name="Progress step"
    >
      <IndicatorRow />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2e9e5b] text-[11px] whitespace-nowrap">
        Pulling Candidates
      </p>
    </div>
  )
}

function Check1() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="12"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
        width="12"
      >
        <g id="check">
          <path
            d={svgPaths.p2a580400}
            id="Vector"
            stroke="white"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function StepDot1() {
  return (
    <div
      className="bg-[#2e9e5b] content-stretch flex flex-col items-center justify-center relative rounded-[999px] shrink-0 size-[26px]"
      data-name="step-dot"
    >
      <Check1 />
    </div>
  )
}

function IndicatorRow1() {
  return (
    <div
      className="content-stretch flex items-center relative shrink-0 w-full"
      data-name="Indicator row"
    >
      <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Connector">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg
            className="block size-full"
            fill="none"
            height="2"
            preserveAspectRatio="none"
            viewBox="0 0 126.5 2"
            width="126.5"
          >
            <line
              id="Connector"
              stroke="#2E9E5B"
              strokeWidth="2"
              x2="126.5"
              y1="1"
              y2="1"
            />
          </svg>
        </div>
      </div>
      <StepDot1 />
      <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Connector">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg
            className="block size-full"
            fill="none"
            height="2"
            preserveAspectRatio="none"
            viewBox="0 0 126.5 2"
            width="126.5"
          >
            <line
              id="Connector"
              stroke="#2E9E5B"
              strokeWidth="2"
              x2="126.5"
              y1="1"
              y2="1"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

function ProgressStep1() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px relative"
      data-name="Progress step"
    >
      <IndicatorRow1 />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2e9e5b] text-[11px] whitespace-nowrap">
        Checking Duplicates
      </p>
    </div>
  )
}

function Check2() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="12"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
        width="12"
      >
        <g id="check">
          <path
            d={svgPaths.p2a580400}
            id="Vector"
            stroke="white"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function StepDot2() {
  return (
    <div
      className="bg-[#2e9e5b] content-stretch flex flex-col items-center justify-center relative rounded-[999px] shrink-0 size-[26px]"
      data-name="step-dot"
    >
      <Check2 />
    </div>
  )
}

function IndicatorRow2() {
  return (
    <div
      className="content-stretch flex items-center relative shrink-0 w-full"
      data-name="Indicator row"
    >
      <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Connector">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg
            className="block size-full"
            fill="none"
            height="2"
            preserveAspectRatio="none"
            viewBox="0 0 126.5 2"
            width="126.5"
          >
            <line
              id="Connector"
              stroke="#2E9E5B"
              strokeWidth="2"
              x2="126.5"
              y1="1"
              y2="1"
            />
          </svg>
        </div>
      </div>
      <StepDot2 />
      <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Connector">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg
            className="block size-full"
            fill="none"
            height="2"
            preserveAspectRatio="none"
            viewBox="0 0 126.5 2"
            width="126.5"
          >
            <line
              id="Connector"
              stroke="#2E9E5B"
              strokeWidth="2"
              x2="126.5"
              y1="1"
              y2="1"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

function ProgressStep2() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px relative"
      data-name="Progress step"
    >
      <IndicatorRow2 />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] not-italic relative shrink-0 text-[#2e9e5b] text-[11px] whitespace-nowrap">
        Checking Exclusions
      </p>
    </div>
  )
}

function Check3() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="check">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="12"
        preserveAspectRatio="none"
        viewBox="0 0 12 12"
        width="12"
      >
        <g id="check">
          <path
            d={svgPaths.p2a580400}
            id="Vector"
            stroke="white"
            strokeLinecap="round"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  )
}

function StepDot3() {
  return (
    <div
      className="bg-[#315bea] content-stretch drop-shadow-[0px_3px_4px_rgba(49,91,234,0.31)] flex flex-col items-center justify-center relative rounded-[999px] shrink-0 size-[26px]"
      data-name="step-dot"
    >
      <Check3 />
    </div>
  )
}

function IndicatorRow3() {
  return (
    <div
      className="content-stretch flex items-center relative shrink-0 w-full"
      data-name="Indicator row"
    >
      <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Connector">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg
            className="block size-full"
            fill="none"
            height="2"
            preserveAspectRatio="none"
            viewBox="0 0 126.5 2"
            width="126.5"
          >
            <line
              id="Connector"
              stroke="#2E9E5B"
              strokeWidth="2"
              x2="126.5"
              y1="1"
              y2="1"
            />
          </svg>
        </div>
      </div>
      <StepDot3 />
      <div className="flex-[1_0_0] h-0 min-w-px relative" data-name="Connector">
        <div className="absolute inset-[-2px_0_0_0]">
          <svg
            className="block size-full"
            fill="none"
            height="2"
            preserveAspectRatio="none"
            viewBox="0 0 126.5 2"
            width="126.5"
          >
            <line
              id="Connector"
              stroke="#F3F4F6"
              strokeWidth="2"
              x2="126.5"
              y1="1"
              y2="1"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

function ProgressStep3() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-center min-w-px relative"
      data-name="Progress step"
    >
      <IndicatorRow3 />
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[normal] not-italic relative shrink-0 text-[#315bea] text-[11px] whitespace-nowrap">
        Done
      </p>
    </div>
  )
}

function Progress() {
  return (
    <div
      className="content-stretch flex items-start relative shrink-0 w-full"
      data-name="Progress"
    >
      <ProgressStep />
      <ProgressStep1 />
      <ProgressStep2 />
      <ProgressStep3 />
    </div>
  )
}

function Result() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-center leading-[normal] min-w-px not-italic relative whitespace-nowrap"
      data-name="Result"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#0b1020] text-[24px] tracking-[-0.5px]">
        42
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#6b7280] text-[11px]">
        Candidates Found
      </p>
    </div>
  )
}

function Result1() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-center leading-[normal] min-w-px not-italic relative whitespace-nowrap"
      data-name="Result"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#0b1020] text-[24px] tracking-[-0.5px]">
        6
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#6b7280] text-[11px]">
        Duplicates Removed
      </p>
    </div>
  )
}

function Result2() {
  return (
    <div
      className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-center leading-[normal] min-w-px not-italic relative whitespace-nowrap"
      data-name="Result"
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold relative shrink-0 text-[#ef4444] text-[24px] tracking-[-0.5px]">
        3
      </p>
      <p className="font-['Inter:Regular',sans-serif] font-normal relative shrink-0 text-[#6b7280] text-[11px]">
        Excluded
      </p>
    </div>
  )
}

function Results() {
  return (
    <div
      className="bg-[#f8f9ff] content-stretch flex items-start p-[16px] relative rounded-[10px] shrink-0 w-full"
      data-name="Results"
    >
      <Result />
      <div
        className="bg-[#e5e7eb] h-[40px] relative shrink-0 w-px"
        data-name="sep"
      />
      <Result1 />
      <div
        className="bg-[#e5e7eb] h-[40px] relative shrink-0 w-px"
        data-name="sep"
      />
      <Result2 />
    </div>
  )
}

function JobStatus() {
  return (
    <div
      className="bg-white content-stretch drop-shadow-[0px_2px_6px_rgba(11,16,32,0.05)] flex flex-col gap-[20px] items-start p-[24px] relative rounded-[14px] shrink-0 w-full"
      data-name="Job status"
    >
      <div
        aria-hidden
        className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[14px]"
      />
      <JobHeading />
      <Progress />
      <Results />
    </div>
  )
}

function FindLeadsContent() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-h-px px-[28px] py-[24px] relative w-full"
      data-name="Find leads content"
    >
      <Introduction />
      <CriteriaForm />
      <JobStatus />
    </div>
  )
}

function Workspace() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px relative"
      data-name="Workspace"
    >
      <TopBar />
      <FindLeadsContent />
    </div>
  )
}

export default function FindLeadsScreen() {
  return (
    <div
      className="bg-[#f0f2fa] content-stretch flex items-start relative size-full"
      data-name="Find Leads screen"
    >
      <Sidebar />
      <Workspace />
    </div>
  )
}
