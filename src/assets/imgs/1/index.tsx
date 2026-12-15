import svgPaths from "@/assets/imgs/1/svg-xe2y53pjoc"
import imgExteriaLogoV31 from "@/assets/imgs/1/5450d4f82ce383ddddced249deb7aaf33f7045d8.png"

function Container() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[16px] pt-[20px] px-[16px] relative shrink-0 w-full"
      data-name="Container"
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
    </div>
  )
}

function Paragraph() {
  return (
    <div
      className="content-stretch flex flex-col items-start px-[4px] relative shrink-0 w-[200.015px]"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[16px] relative shrink-0 text-[12px] text-[rgba(255,255,255,0.3)] tracking-[1.2px] whitespace-nowrap">
        MAIN MENU
      </p>
    </div>
  )
}

function GridIcon() {
  return (
    <div className="relative shrink-0 size-[16.996px]" data-name="GridIcon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="16.9958"
        preserveAspectRatio="none"
        viewBox="0 0 16.9958 16.9958"
        width="16.9958"
      >
        <g id="GridIcon">
          <path
            d={svgPaths.p2f79c80}
            fill="white"
            fillOpacity="0.55"
            id="Vector"
            opacity="0.85"
          />
          <path
            d={svgPaths.p4522f00}
            fill="white"
            fillOpacity="0.55"
            id="Vector_2"
            opacity="0.85"
          />
          <path
            d={svgPaths.p16c38680}
            fill="white"
            fillOpacity="0.55"
            id="Vector_3"
            opacity="0.85"
          />
          <path
            d={svgPaths.p1379e900}
            fill="white"
            fillOpacity="0.55"
            id="Vector_4"
            opacity="0.85"
          />
        </g>
      </svg>
    </div>
  )
}

function Button() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-center px-[12px] py-[10px] relative rounded-[8px] shrink-0 w-[200.015px]"
      data-name="Button"
    >
      <GridIcon />
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[21px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.55)] whitespace-nowrap">
        Dashboard
      </p>
    </div>
  )
}

function SearchPlusIcon() {
  return (
    <div
      className="relative shrink-0 size-[16.996px]"
      data-name="SearchPlusIcon"
    >
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="16.9958"
        preserveAspectRatio="none"
        viewBox="0 0 16.9958 16.9958"
        width="16.9958"
      >
        <g id="SearchPlusIcon">
          <path
            d={svgPaths.p34f41100}
            id="Vector"
            stroke="white"
            strokeOpacity="0.55"
            strokeWidth="1.69958"
          />
          <path
            d={svgPaths.p3ef9f300}
            id="Vector_2"
            stroke="white"
            strokeLinecap="round"
            strokeOpacity="0.55"
            strokeWidth="1.69958"
          />
          <path
            d={svgPaths.p3cfde140}
            id="Vector_3"
            stroke="white"
            strokeLinecap="round"
            strokeOpacity="0.55"
            strokeWidth="1.59336"
          />
        </g>
      </svg>
    </div>
  )
}

function Button1() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-center px-[12px] py-[10px] relative rounded-[8px] shrink-0 w-[200.015px]"
      data-name="Button"
    >
      <SearchPlusIcon />
      <p className="[word-break:break-word] font-['Arimo:Regular',sans-serif] font-medium leading-[21px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.55)] whitespace-nowrap">
        Find Leads
      </p>
    </div>
  )
}

function UsersIcon() {
  return (
    <div className="relative shrink-0 size-[16.997px]" data-name="UsersIcon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="16.9966"
        preserveAspectRatio="none"
        viewBox="0 0 16.9966 16.9966"
        width="16.9966"
      >
        <g id="UsersIcon">
          <path
            d={svgPaths.pa3ca580}
            id="Vector"
            stroke="white"
            strokeOpacity="0.55"
            strokeWidth="1.59343"
          />
          <path
            d={svgPaths.p3581100}
            id="Vector_2"
            stroke="white"
            strokeLinecap="round"
            strokeOpacity="0.55"
            strokeWidth="1.59343"
          />
          <path
            d={svgPaths.p1431880}
            id="Vector_3"
            opacity="0.6"
            stroke="white"
            strokeOpacity="0.55"
            strokeWidth="1.4872"
          />
          <path
            d={svgPaths.p190a5280}
            id="Vector_4"
            opacity="0.6"
            stroke="white"
            strokeLinecap="round"
            strokeOpacity="0.55"
            strokeWidth="1.4872"
          />
        </g>
      </svg>
    </div>
  )
}

function Button2() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-center px-[12px] py-[10px] relative rounded-[8px] shrink-0 w-[200.003px]"
      data-name="Button"
    >
      <UsersIcon />
      <p className="[word-break:break-word] font-['Arimo:Regular',sans-serif] font-medium leading-[21px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.55)] whitespace-nowrap">
        My Leads
      </p>
    </div>
  )
}

function KanbanIcon() {
  return (
    <div className="relative shrink-0 size-[16.997px]" data-name="KanbanIcon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="16.9966"
        preserveAspectRatio="none"
        viewBox="0 0 16.9966 16.9966"
        width="16.9966"
      >
        <g clipPath="url(#clip0_0_33)" id="KanbanIcon">
          <path
            d={svgPaths.p449de80}
            id="Vector"
            stroke="white"
            strokeWidth="1.59343"
          />
          <path
            d={svgPaths.p1678a900}
            id="Vector_2"
            stroke="white"
            strokeWidth="1.59343"
          />
          <path
            d={svgPaths.p3cf4d780}
            id="Vector_3"
            stroke="white"
            strokeWidth="1.59343"
          />
        </g>
        <defs>
          <clipPath id="clip0_0_33">
            <rect fill="white" height="16.9966" width="16.9966" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function Button3() {
  return (
    <div
      className="bg-[#315bea] content-stretch flex gap-[10px] items-center px-[12px] py-[10px] relative rounded-[8px] shrink-0 w-[200.003px]"
      data-name="Button"
    >
      <KanbanIcon />
      <p className="[word-break:break-word] font-['Arimo:Bold',sans-serif] font-bold leading-[21px] relative shrink-0 text-[14px] text-white whitespace-nowrap">
        Pipeline
      </p>
    </div>
  )
}

function InboxIcon() {
  return (
    <div className="relative shrink-0 size-[16.996px]" data-name="InboxIcon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="16.9958"
        preserveAspectRatio="none"
        viewBox="0 0 16.9958 16.9958"
        width="16.9958"
      >
        <g clipPath="url(#clip0_0_21)" id="InboxIcon">
          <path
            d={svgPaths.p2e5e3f00}
            id="Vector"
            stroke="white"
            strokeOpacity="0.55"
            strokeWidth="1.59336"
          />
          <path
            d={svgPaths.p2c6d5960}
            id="Vector_2"
            stroke="white"
            strokeLinejoin="round"
            strokeOpacity="0.55"
            strokeWidth="1.59336"
          />
        </g>
        <defs>
          <clipPath id="clip0_0_21">
            <rect fill="white" height="16.9958" width="16.9958" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function Text() {
  return (
    <div
      className="bg-[#315bea] content-stretch flex items-center justify-center relative rounded-[37054000px] shrink-0 size-[19.998px]"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[13.333px] relative shrink-0 text-[10px] text-white whitespace-nowrap">
        3
      </p>
    </div>
  )
}

function TextAlign() {
  return (
    <div
      className="content-stretch flex flex-[1_0_0] items-start justify-end min-w-px relative"
      data-name="Text:align"
    >
      <Text />
    </div>
  )
}

function Button4() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-center px-[12px] py-[10px] relative rounded-[8px] shrink-0 w-[200.015px]"
      data-name="Button"
    >
      <InboxIcon />
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.55)] whitespace-nowrap">
        Messages
      </p>
      <TextAlign />
    </div>
  )
}

function ZapIcon() {
  return (
    <div className="relative shrink-0 size-[16.996px]" data-name="ZapIcon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="16.9958"
        preserveAspectRatio="none"
        viewBox="0 0 16.9958 16.9958"
        width="16.9958"
      >
        <g clipPath="url(#clip0_0_14)" id="ZapIcon">
          <path
            d={svgPaths.pae5ce80}
            id="Vector"
            stroke="white"
            strokeLinejoin="round"
            strokeOpacity="0.55"
            strokeWidth="1.59336"
          />
        </g>
        <defs>
          <clipPath id="clip0_0_14">
            <rect fill="white" height="16.9958" width="16.9958" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function Button5() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-center px-[12px] py-[10px] relative rounded-[8px] shrink-0 w-[200.015px]"
      data-name="Button"
    >
      <ZapIcon />
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.55)] whitespace-nowrap">
        Automation
      </p>
    </div>
  )
}

function BarChartIcon() {
  return (
    <div className="relative shrink-0 size-[16.996px]" data-name="BarChartIcon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="16.9958"
        preserveAspectRatio="none"
        viewBox="0 0 16.9958 16.9958"
        width="16.9958"
      >
        <g id="BarChartIcon">
          <path
            d={svgPaths.p3f73e900}
            fill="white"
            fillOpacity="0.55"
            id="Vector"
          />
          <path
            d={svgPaths.p162f9680}
            fill="white"
            fillOpacity="0.55"
            id="Vector_2"
          />
          <path
            d={svgPaths.pa3d5e00}
            fill="white"
            fillOpacity="0.55"
            id="Vector_3"
          />
        </g>
      </svg>
    </div>
  )
}

function Button6() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-center px-[12px] py-[10px] relative rounded-[8px] shrink-0 w-[200.015px]"
      data-name="Button"
    >
      <BarChartIcon />
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Medium',sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.55)] whitespace-nowrap">
        Reports
      </p>
    </div>
  )
}

function Group() {
  return (
    <div className="absolute inset-[6.25%]" data-name="Group">
      <div className="absolute inset-[-3.36%]">
        <svg
          className="block size-full"
          fill="none"
          height="15.875"
          preserveAspectRatio="none"
          viewBox="0 0 15.875 15.875"
          width="15.875"
        >
          <g id="Group">
            <path
              d={svgPaths.p1708d580}
              id="Vector"
              stroke="#91939B"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d={svgPaths.p32808640}
              id="Vector_2"
              stroke="#91939B"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </svg>
      </div>
    </div>
  )
}

function BytesizeSettings() {
  return (
    <div
      className="overflow-clip relative shrink-0 size-[17px]"
      data-name="bytesize:settings"
    >
      <Group />
    </div>
  )
}

function Button7() {
  return (
    <div
      className="content-stretch flex gap-[10px] items-center px-[12px] py-[10px] relative rounded-[8px] shrink-0 w-[200.015px]"
      data-name="Button"
    >
      <BytesizeSettings />
      <p className="[word-break:break-word] font-['Arimo:Regular',sans-serif] font-medium leading-[21px] relative shrink-0 text-[14px] text-[rgba(255,255,255,0.55)] whitespace-nowrap">
        Settings
      </p>
    </div>
  )
}

function Navigation() {
  return (
    <div
      className="content-stretch flex flex-col gap-[2px] h-[304px] items-start pt-[12px] relative shrink-0 w-[200.015px]"
      data-name="Navigation"
    >
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
      <Button4 />
      <Button5 />
      <Button6 />
      <Button7 />
    </div>
  )
}

function Container1() {
  return (
    <div
      className="content-stretch flex flex-col h-[328px] items-start pt-[8px] px-[12px] relative shrink-0 w-[223.999px]"
      data-name="Container"
    >
      <Paragraph />
      <Navigation />
    </div>
  )
}

function Container3() {
  return (
    <div
      className="bg-[rgba(255,255,255,0.08)] h-[0.984px] relative shrink-0 w-full"
      data-name="Container"
    />
  )
}

function Container4() {
  return (
    <div
      className="bg-[#315bea] content-stretch flex items-center justify-center relative rounded-[37054000px] shrink-0 size-[31.99px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:Bold',sans-serif] font-bold leading-[16px] relative shrink-0 text-[12px] text-white whitespace-nowrap">
        AF
      </p>
    </div>
  )
}

function Paragraph1() {
  return (
    <div
      className="content-stretch flex flex-col h-[19.981px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Plus_Jakarta_Sans:SemiBold',sans-serif] font-semibold leading-[20px] relative shrink-0 text-[14px] text-white whitespace-nowrap">
        Albert Flores
      </p>
    </div>
  )
}

function Paragraph2() {
  return (
    <div
      className="content-stretch flex flex-col h-[15.978px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[16px] not-italic relative shrink-0 text-[12px] text-[rgba(255,255,255,0.45)] whitespace-nowrap">
        Administrator
      </p>
    </div>
  )
}

function Container5() {
  return (
    <div
      className="content-stretch flex flex-[106.064_0_0] flex-col items-start min-w-px relative"
      data-name="Container"
    >
      <Paragraph1 />
      <Paragraph2 />
    </div>
  )
}

function ChevronIcon() {
  return (
    <div className="relative shrink-0 size-[13.993px]" data-name="ChevronIcon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="32"
        preserveAspectRatio="none"
        viewBox="0 0 32 32"
        width="32"
      >
        <g id="ChevronIcon" opacity="0">
          <path
            d={svgPaths.p3e3d6480}
            id="Vector"
            stroke="white"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.4"
            strokeWidth="1.4993"
          />
        </g>
      </svg>
    </div>
  )
}

function Button8() {
  return (
    <div
      className="bg-[#141929] content-stretch flex gap-[12px] items-center p-[12px] relative rounded-[12px] shrink-0 w-[200.015px]"
      data-name="Button"
    >
      <Container4 />
      <Container5 />
      <ChevronIcon />
    </div>
  )
}

function ButtonMargin() {
  return (
    <div
      className="content-stretch flex flex-col items-center pt-[12px] relative shrink-0 w-full"
      data-name="Button:margin"
    >
      <Button8 />
    </div>
  )
}

function Container2() {
  return (
    <div
      className="content-stretch flex flex-col h-[84.918px] items-start pb-[12px] px-[12px] relative shrink-0 w-[223.999px]"
      data-name="Container"
    >
      <Container3 />
      <ButtonMargin />
    </div>
  )
}

function ContainerMarginAlign() {
  return (
    <div
      className="content-stretch flex flex-col h-[490px] items-start justify-end relative shrink-0 w-[223.999px]"
      data-name="Container:margin:align"
    >
      <Container2 />
    </div>
  )
}

function Sidebar() {
  return (
    <div
      className="bg-[#0b1020] content-stretch flex flex-col h-[900px] items-start relative shrink-0 w-[223.999px]"
      data-name="Sidebar"
    >
      <Container />
      <Container1 />
      <ContainerMarginAlign />
    </div>
  )
}

function Heading() {
  return (
    <div
      className="content-stretch flex flex-col h-[30px] items-start overflow-clip relative shrink-0 w-[87.785px]"
      data-name="Heading 1"
    >
      <p className="[word-break:break-word] font-['Arimo:Bold',sans-serif] font-extrabold leading-[30px] relative shrink-0 text-[#111827] text-[20px] whitespace-nowrap">
        Pipeline
      </p>
    </div>
  )
}

function Container7() {
  return (
    <div
      className="flex-[723.711_0_0] h-0 min-w-px relative"
      data-name="Container"
    />
  )
}

function SearchIcon() {
  return (
    <div className="relative shrink-0 size-[13.993px]" data-name="SearchIcon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="13.9929"
        preserveAspectRatio="none"
        viewBox="0 0 13.9929 13.9929"
        width="13.9929"
      >
        <g id="SearchIcon">
          <path
            d={svgPaths.p18a84480}
            id="Vector"
            stroke="#9CA3AF"
            strokeWidth="1.31183"
          />
          <path
            d={svgPaths.p9d3d320}
            id="Vector_2"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeWidth="1.31183"
          />
        </g>
      </svg>
    </div>
  )
}

function TextInput() {
  return (
    <div
      className="content-stretch flex flex-[192.018_0_0] flex-col h-[19.506px] items-start justify-center min-w-px overflow-clip relative"
      data-name="Text Input"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#9ca3af] text-[13px] w-full">
        Search...
      </p>
    </div>
  )
}

function Container8() {
  return (
    <div
      className="bg-[#f3f4f6] content-stretch flex gap-[10px] h-[35.99px] items-center px-[12px] relative rounded-[8px] shrink-0 w-[239.986px]"
      data-name="Container"
    >
      <SearchIcon />
      <TextInput />
    </div>
  )
}

function BellIcon() {
  return (
    <div className="relative shrink-0 size-[17.986px]" data-name="BellIcon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="17.9856"
        preserveAspectRatio="none"
        viewBox="0 0 17.9856 17.9856"
        width="17.9856"
      >
        <g clipPath="url(#clip0_0_4)" id="BellIcon">
          <path
            d={svgPaths.pb517000}
            id="Vector"
            stroke="#6B7280"
            strokeLinejoin="round"
            strokeWidth="1.68615"
          />
          <path
            d={svgPaths.p3be6b5e0}
            id="Vector_2"
            stroke="#6B7280"
            strokeWidth="1.68615"
          />
        </g>
        <defs>
          <clipPath id="clip0_0_4">
            <rect fill="white" height="17.9856" width="17.9856" />
          </clipPath>
        </defs>
      </svg>
    </div>
  )
}

function Text1() {
  return (
    <div
      className="absolute bg-[#d64545] border-[1.172px] border-solid border-white left-[22.02px] rounded-[3.993px] size-[7.985px] top-[5.99px]"
      data-name="Text"
    />
  )
}

function Button9() {
  return (
    <div
      className="content-stretch flex items-center justify-center relative rounded-[8px] shrink-0 size-[35.99px]"
      data-name="Button"
    >
      <BellIcon />
      <Text1 />
    </div>
  )
}

function Button10() {
  return (
    <div
      className="bg-[#315bea] content-stretch flex items-center justify-center relative rounded-[15.998px] shrink-0 size-[31.997px]"
      data-name="Button"
    >
      <p className="[word-break:break-word] font-['Arimo:Bold',sans-serif] font-bold leading-[18px] relative shrink-0 text-[12px] text-center text-white whitespace-nowrap">
        AF
      </p>
    </div>
  )
}

function Header() {
  return (
    <div
      className="bg-white border-[#e5e7eb] border-b-[1.172px] border-solid content-stretch flex gap-[12px] h-[63.994px] items-center px-[24px] relative shrink-0 w-full"
      data-name="Header"
    >
      <Heading />
      <Container7 />
      <Container8 />
      <Button9 />
      <Button10 />
    </div>
  )
}

function Text2() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Active
      </p>
    </div>
  )
}

function Text3() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[17.5px] not-italic relative shrink-0 text-[#111827] text-[12.25px] whitespace-nowrap">
        7
      </p>
    </div>
  )
}

function Container10() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-center relative shrink-0"
      data-name="Container"
    >
      <Text2 />
      <Text3 />
    </div>
  )
}

function Text4() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        In Progress
      </p>
    </div>
  )
}

function Text5() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[17.5px] not-italic relative shrink-0 text-[#111827] text-[12.25px] whitespace-nowrap">
        4
      </p>
    </div>
  )
}

function Container11() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-center relative shrink-0"
      data-name="Container"
    >
      <Text4 />
      <Text5 />
    </div>
  )
}

function Text6() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Won
      </p>
    </div>
  )
}

function Text7() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[17.5px] not-italic relative shrink-0 text-[#111827] text-[12.25px] whitespace-nowrap">
        1
      </p>
    </div>
  )
}

function Container12() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-center relative shrink-0"
      data-name="Container"
    >
      <Text6 />
      <Text7 />
    </div>
  )
}

function Text8() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Won Value
      </p>
    </div>
  )
}

function Text9() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[17.5px] not-italic relative shrink-0 text-[#111827] text-[12.25px] whitespace-nowrap">
        €87K
      </p>
    </div>
  )
}

function Container13() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-center relative shrink-0"
      data-name="Container"
    >
      <Text8 />
      <Text9 />
    </div>
  )
}

function Container9() {
  return (
    <div
      className="bg-white border-[#f3f4f6] border-b-[1.172px] border-solid content-stretch flex gap-[21px] items-center px-[17.5px] py-[10.5px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container10 />
      <Container11 />
      <Container12 />
      <Container13 />
    </div>
  )
}

function Text10() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#1d4ed8] text-[10.5px] whitespace-nowrap">
        NEW OPPORTUNITY
      </p>
    </div>
  )
}

function Text11() {
  return (
    <div
      className="bg-[#dbeafe] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[17.491px]"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#1d4ed8] text-[10.5px] whitespace-nowrap">
        2
      </p>
    </div>
  )
}

function Container17() {
  return (
    <div
      className="bg-[#eff6ff] border-[#315bea] border-l-[3.517px] border-solid content-stretch flex items-center justify-between px-[10.5px] py-[8.75px] relative rounded-[10.5px] shrink-0 w-full"
      data-name="Container"
    >
      <Text10 />
      <Text11 />
    </div>
  )
}

function ContainerMargin() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container17 />
    </div>
  )
}

function Paragraph3() {
  return (
    <div
      className="content-stretch flex flex-[174.966_0_0] flex-col items-start min-w-px relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[15.313px] not-italic relative shrink-0 text-[#111827] text-[12.25px] whitespace-nowrap">
        Hapag-Lloyd AG
      </p>
    </div>
  )
}

function Text12() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex flex-col items-start px-[5.25px] py-[1.75px] relative rounded-[39331800px] shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#315bea] text-[10.5px] whitespace-nowrap">
        88
      </p>
    </div>
  )
}

function Container20() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-start relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Paragraph3 />
      <Text12 />
    </div>
  )
}

function Paragraph4() {
  return (
    <div
      className="content-stretch flex flex-col h-[17.5px] items-start pt-[3.5px] relative shrink-0 w-[206.011px]"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Shipping Lines · Germany
      </p>
    </div>
  )
}

function Icon() {
  return (
    <div className="relative shrink-0 size-[9.982px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="9.98185"
        preserveAspectRatio="none"
        viewBox="0 0 9.98185 9.98185"
        width="9.98185"
      >
        <g id="Icon">
          <path d={svgPaths.p1c69ae00} fill="#9CA3AF" id="Vector" />
          <path
            d="M2.99414 4.99121H8.48416"
            id="Vector_2"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeWidth="0.998185"
          />
          <path
            d={svgPaths.p3a4faf40}
            id="Vector_3"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="0.998185"
          />
        </g>
      </svg>
    </div>
  )
}

function Paragraph5() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#6b7280] text-[10.5px] whitespace-nowrap">
        Hamburg → Singapore
      </p>
    </div>
  )
}

function Container21() {
  return (
    <div
      className="content-stretch flex gap-[3.5px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Icon />
      <Paragraph5 />
    </div>
  )
}

function ContainerMargin1() {
  return (
    <div
      className="content-stretch flex flex-col items-center pt-[5.25px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container21 />
    </div>
  )
}

function Container19() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] pt-[12.25px] px-[12.25px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container20 />
      <Paragraph4 />
      <ContainerMargin1 />
    </div>
  )
}

function Container24() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[#315bea] text-[9px] whitespace-nowrap">
        SB
      </p>
    </div>
  )
}

function Paragraph6() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#374151] text-[10.5px] whitespace-nowrap">
        Sophie Bertrand
      </p>
    </div>
  )
}

function Paragraph7() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Trade Manager
      </p>
    </div>
  )
}

function Container25() {
  return (
    <div
      className="content-stretch flex flex-[178.025_0_0] flex-col items-start min-w-px relative"
      data-name="Container"
    >
      <Paragraph6 />
      <Paragraph7 />
    </div>
  )
}

function Container23() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Container24 />
      <Container25 />
    </div>
  )
}

function Container22() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex flex-col items-start px-[12.25px] py-[8.75px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container23 />
    </div>
  )
}

function Paragraph8() {
  return (
    <div
      className="content-stretch flex flex-[178.025_0_0] flex-col h-[13.993px] items-start min-w-px overflow-clip relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Added 30m ago
      </p>
    </div>
  )
}

function Container27() {
  return (
    <div
      className="bg-[#0b1020] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">
        AH
      </p>
    </div>
  )
}

function ContainerMargin2() {
  return (
    <div
      className="content-stretch flex items-start pl-[7px] relative shrink-0"
      data-name="Container:margin"
    >
      <Container27 />
    </div>
  )
}

function Container26() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex items-center px-[12.25px] py-[8.75px] relative shrink-0 w-[230.48px]"
      data-name="Container"
    >
      <Paragraph8 />
      <ContainerMargin2 />
    </div>
  )
}

function OppCard() {
  return (
    <div
      className="bg-white border-[#315bea] border-b-[1.172px] border-l-[2.344px] border-r-[1.172px] border-solid border-t-[1.172px] content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.04)] flex flex-col items-start relative rounded-[10.5px] shrink-0 w-full"
      data-name="OppCard"
    >
      <Container19 />
      <Container22 />
      <Container26 />
    </div>
  )
}

function Paragraph9() {
  return (
    <div
      className="content-stretch flex flex-[174.966_0_0] flex-col items-start min-w-px relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[15.313px] not-italic relative shrink-0 text-[#111827] text-[12.25px] whitespace-nowrap">
        Nippon Yusen KK
      </p>
    </div>
  )
}

function Text13() {
  return (
    <div
      className="bg-[#fef3c7] content-stretch flex flex-col items-start px-[5.25px] py-[1.75px] relative rounded-[39331800px] shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#e3a008] text-[10.5px] whitespace-nowrap">
        72
      </p>
    </div>
  )
}

function Container29() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-start relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Paragraph9 />
      <Text13 />
    </div>
  )
}

function Paragraph10() {
  return (
    <div
      className="content-stretch flex flex-col h-[17.5px] items-start pt-[3.5px] relative shrink-0 w-[206.011px]"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Shipping Lines · Japan
      </p>
    </div>
  )
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[9.982px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="9.98185"
        preserveAspectRatio="none"
        viewBox="0 0 9.98185 9.98185"
        width="9.98185"
      >
        <g id="Icon">
          <path d={svgPaths.p1c69ae00} fill="#9CA3AF" id="Vector" />
          <path
            d="M2.99414 4.99121H8.48416"
            id="Vector_2"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeWidth="0.998185"
          />
          <path
            d={svgPaths.p3a4faf40}
            id="Vector_3"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="0.998185"
          />
        </g>
      </svg>
    </div>
  )
}

function Paragraph11() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#6b7280] text-[10.5px] whitespace-nowrap">
        Rotterdam → Shanghai
      </p>
    </div>
  )
}

function Container30() {
  return (
    <div
      className="content-stretch flex gap-[3.5px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Icon1 />
      <Paragraph11 />
    </div>
  )
}

function ContainerMargin3() {
  return (
    <div
      className="content-stretch flex flex-col items-center pt-[5.25px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container30 />
    </div>
  )
}

function Container28() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] pt-[12.25px] px-[12.25px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container29 />
      <Paragraph10 />
      <ContainerMargin3 />
    </div>
  )
}

function Container33() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[#315bea] text-[9px] whitespace-nowrap">
        KT
      </p>
    </div>
  )
}

function Paragraph12() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#374151] text-[10.5px] whitespace-nowrap">
        Kenji Tanaka
      </p>
    </div>
  )
}

function Paragraph13() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        European Trade Director
      </p>
    </div>
  )
}

function Container34() {
  return (
    <div
      className="content-stretch flex flex-[178.025_0_0] flex-col items-start min-w-px relative"
      data-name="Container"
    >
      <Paragraph12 />
      <Paragraph13 />
    </div>
  )
}

function Container32() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Container33 />
      <Container34 />
    </div>
  )
}

function Container31() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex flex-col items-start px-[12.25px] py-[8.75px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container32 />
    </div>
  )
}

function Paragraph14() {
  return (
    <div
      className="content-stretch flex flex-[178.025_0_0] flex-col h-[13.993px] items-start min-w-px overflow-clip relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Added 1h ago
      </p>
    </div>
  )
}

function Container36() {
  return (
    <div
      className="bg-[#0b1020] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">
        ML
      </p>
    </div>
  )
}

function ContainerMargin4() {
  return (
    <div
      className="content-stretch flex items-start pl-[7px] relative shrink-0"
      data-name="Container:margin"
    >
      <Container36 />
    </div>
  )
}

function Container35() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex items-center px-[12.25px] py-[8.75px] relative shrink-0 w-[230.48px]"
      data-name="Container"
    >
      <Paragraph14 />
      <ContainerMargin4 />
    </div>
  )
}

function OppCard1() {
  return (
    <div
      className="bg-white border-[#315bea] border-b-[1.172px] border-l-[2.344px] border-r-[1.172px] border-solid border-t-[1.172px] content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.04)] flex flex-col items-start relative rounded-[10.5px] shrink-0 w-full"
      data-name="OppCard"
    >
      <Container28 />
      <Container31 />
      <Container35 />
    </div>
  )
}

function Container18() {
  return (
    <div
      className="content-stretch flex flex-[716.147_0_0] flex-col gap-[8.75px] items-start min-h-px overflow-clip pb-[7px] relative w-full"
      data-name="Container"
    >
      <OppCard />
      <OppCard1 />
    </div>
  )
}

function Container16() {
  return (
    <div
      className="content-stretch flex flex-col h-full items-start min-w-[234px] relative shrink-0 w-[234px]"
      data-name="Container"
    >
      <ContainerMargin />
      <Container18 />
    </div>
  )
}

function Text14() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#6d28d9] text-[10.5px] whitespace-nowrap">
        CONTACTED
      </p>
    </div>
  )
}

function Text15() {
  return (
    <div
      className="bg-[#ede9fe] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[17.491px]"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#6d28d9] text-[10.5px] whitespace-nowrap">
        1
      </p>
    </div>
  )
}

function Container38() {
  return (
    <div
      className="bg-[#f5f3ff] border-[#7c3aed] border-l-[3.517px] border-solid content-stretch flex items-center justify-between px-[10.5px] py-[8.75px] relative rounded-[10.5px] shrink-0 w-full"
      data-name="Container"
    >
      <Text14 />
      <Text15 />
    </div>
  )
}

function ContainerMargin5() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container38 />
    </div>
  )
}

function Paragraph15() {
  return (
    <div
      className="content-stretch flex flex-[174.966_0_0] flex-col items-start min-w-px relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[15.313px] not-italic relative shrink-0 text-[#111827] text-[12.25px] whitespace-nowrap">
        Maersk Line A/S
      </p>
    </div>
  )
}

function Text16() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex flex-col items-start px-[5.25px] py-[1.75px] relative rounded-[39331800px] shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#315bea] text-[10.5px] whitespace-nowrap">
        94
      </p>
    </div>
  )
}

function Container41() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-start relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Paragraph15 />
      <Text16 />
    </div>
  )
}

function Paragraph16() {
  return (
    <div
      className="content-stretch flex flex-col h-[17.5px] items-start pt-[3.5px] relative shrink-0 w-[206.011px]"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Shipping Lines · Denmark
      </p>
    </div>
  )
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[9.982px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="9.98185"
        preserveAspectRatio="none"
        viewBox="0 0 9.98185 9.98185"
        width="9.98185"
      >
        <g id="Icon">
          <path d={svgPaths.p1c69ae00} fill="#9CA3AF" id="Vector" />
          <path
            d="M2.99414 4.99121H8.48416"
            id="Vector_2"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeWidth="0.998185"
          />
          <path
            d={svgPaths.p3a4faf40}
            id="Vector_3"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="0.998185"
          />
        </g>
      </svg>
    </div>
  )
}

function Paragraph17() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#6b7280] text-[10.5px] whitespace-nowrap">
        Rotterdam → Shanghai
      </p>
    </div>
  )
}

function Container42() {
  return (
    <div
      className="content-stretch flex gap-[3.5px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Icon2 />
      <Paragraph17 />
    </div>
  )
}

function ContainerMargin6() {
  return (
    <div
      className="content-stretch flex flex-col items-center pt-[5.25px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container42 />
    </div>
  )
}

function Container40() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] pt-[12.25px] px-[12.25px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container41 />
      <Paragraph16 />
      <ContainerMargin6 />
    </div>
  )
}

function Container45() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[#315bea] text-[9px] whitespace-nowrap">
        HS
      </p>
    </div>
  )
}

function Paragraph18() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#374151] text-[10.5px] whitespace-nowrap">
        Henrik Sørensen
      </p>
    </div>
  )
}

function Paragraph19() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        VP Freight Sales
      </p>
    </div>
  )
}

function Container46() {
  return (
    <div
      className="content-stretch flex flex-[178.025_0_0] flex-col items-start min-w-px relative"
      data-name="Container"
    >
      <Paragraph18 />
      <Paragraph19 />
    </div>
  )
}

function Container44() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Container45 />
      <Container46 />
    </div>
  )
}

function Container43() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex flex-col items-start px-[12.25px] py-[8.75px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container44 />
    </div>
  )
}

function Paragraph20() {
  return (
    <div
      className="content-stretch flex flex-[178.025_0_0] flex-col h-[13.993px] items-start min-w-px overflow-clip relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Reply received 2h ago
      </p>
    </div>
  )
}

function Container48() {
  return (
    <div
      className="bg-[#0b1020] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">
        AH
      </p>
    </div>
  )
}

function ContainerMargin7() {
  return (
    <div
      className="content-stretch flex items-start pl-[7px] relative shrink-0"
      data-name="Container:margin"
    >
      <Container48 />
    </div>
  )
}

function Container47() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex items-center px-[12.25px] py-[8.75px] relative shrink-0 w-[230.48px]"
      data-name="Container"
    >
      <Paragraph20 />
      <ContainerMargin7 />
    </div>
  )
}

function OppCard2() {
  return (
    <div
      className="bg-white border-[#7c3aed] border-b-[1.172px] border-l-[2.344px] border-r-[1.172px] border-solid border-t-[1.172px] content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.04)] flex flex-col items-start relative rounded-[10.5px] shrink-0 w-full"
      data-name="OppCard"
    >
      <Container40 />
      <Container43 />
      <Container47 />
    </div>
  )
}

function Container39() {
  return (
    <div
      className="content-stretch flex flex-[716.147_0_0] flex-col items-start min-h-px overflow-clip pb-[7px] relative w-full"
      data-name="Container"
    >
      <OppCard2 />
    </div>
  )
}

function Container37() {
  return (
    <div
      className="content-stretch flex flex-col h-full items-start min-w-[234px] relative shrink-0 w-[234px]"
      data-name="Container"
    >
      <ContainerMargin5 />
      <Container39 />
    </div>
  )
}

function Text17() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#0e7490] text-[10.5px] whitespace-nowrap">
        ENGAGED
      </p>
    </div>
  )
}

function Text18() {
  return (
    <div
      className="bg-[#cffafe] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[17.491px]"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#0e7490] text-[10.5px] whitespace-nowrap">
        2
      </p>
    </div>
  )
}

function Container50() {
  return (
    <div
      className="bg-[#ecfeff] border-[#0891b2] border-l-[3.517px] border-solid content-stretch flex items-center justify-between px-[10.5px] py-[8.75px] relative rounded-[10.5px] shrink-0 w-full"
      data-name="Container"
    >
      <Text17 />
      <Text18 />
    </div>
  )
}

function ContainerMargin8() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container50 />
    </div>
  )
}

function Paragraph21() {
  return (
    <div
      className="content-stretch flex flex-[174.966_0_0] flex-col items-start min-w-px relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[15.313px] not-italic relative shrink-0 text-[#111827] text-[12.25px] whitespace-nowrap">
        Kuehne+Nagel Int.
      </p>
    </div>
  )
}

function Text19() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex flex-col items-start px-[5.25px] py-[1.75px] relative rounded-[39331800px] shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#315bea] text-[10.5px] whitespace-nowrap">
        91
      </p>
    </div>
  )
}

function Container53() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-start relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Paragraph21 />
      <Text19 />
    </div>
  )
}

function Paragraph22() {
  return (
    <div
      className="content-stretch flex flex-col h-[17.5px] items-start pt-[3.5px] relative shrink-0 w-[206.011px]"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Logistics · Switzerland
      </p>
    </div>
  )
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[9.982px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="9.98185"
        preserveAspectRatio="none"
        viewBox="0 0 9.98185 9.98185"
        width="9.98185"
      >
        <g id="Icon">
          <path d={svgPaths.p1c69ae00} fill="#9CA3AF" id="Vector" />
          <path
            d="M2.99414 4.99121H8.48416"
            id="Vector_2"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeWidth="0.998185"
          />
          <path
            d={svgPaths.p3a4faf40}
            id="Vector_3"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="0.998185"
          />
        </g>
      </svg>
    </div>
  )
}

function Paragraph23() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#6b7280] text-[10.5px] whitespace-nowrap">
        Rotterdam → Los Angeles
      </p>
    </div>
  )
}

function Container54() {
  return (
    <div
      className="content-stretch flex gap-[3.5px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Icon3 />
      <Paragraph23 />
    </div>
  )
}

function ContainerMargin9() {
  return (
    <div
      className="content-stretch flex flex-col items-center pt-[5.25px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container54 />
    </div>
  )
}

function Container52() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] pt-[12.25px] px-[12.25px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container53 />
      <Paragraph22 />
      <ContainerMargin9 />
    </div>
  )
}

function Container57() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[#315bea] text-[9px] whitespace-nowrap">
        DR
      </p>
    </div>
  )
}

function Paragraph24() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#374151] text-[10.5px] whitespace-nowrap">
        David Richter
      </p>
    </div>
  )
}

function Paragraph25() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Head of Sea Freight
      </p>
    </div>
  )
}

function Container58() {
  return (
    <div
      className="content-stretch flex flex-[178.025_0_0] flex-col items-start min-w-px relative"
      data-name="Container"
    >
      <Paragraph24 />
      <Paragraph25 />
    </div>
  )
}

function Container56() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Container57 />
      <Container58 />
    </div>
  )
}

function Container55() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex flex-col items-start px-[12.25px] py-[8.75px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container56 />
    </div>
  )
}

function Paragraph26() {
  return (
    <div
      className="content-stretch flex flex-[178.025_0_0] flex-col h-[13.993px] items-start min-w-px overflow-clip relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Quote requested yesterday
      </p>
    </div>
  )
}

function Container60() {
  return (
    <div
      className="bg-[#0b1020] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">
        ML
      </p>
    </div>
  )
}

function ContainerMargin10() {
  return (
    <div
      className="content-stretch flex items-start pl-[7px] relative shrink-0"
      data-name="Container:margin"
    >
      <Container60 />
    </div>
  )
}

function Container59() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex items-center px-[12.25px] py-[8.75px] relative shrink-0 w-[230.48px]"
      data-name="Container"
    >
      <Paragraph26 />
      <ContainerMargin10 />
    </div>
  )
}

function OppCard3() {
  return (
    <div
      className="bg-white border-[#0891b2] border-b-[1.172px] border-l-[2.344px] border-r-[1.172px] border-solid border-t-[1.172px] content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.04)] flex flex-col items-start relative rounded-[10.5px] shrink-0 w-full"
      data-name="OppCard"
    >
      <Container52 />
      <Container55 />
      <Container59 />
    </div>
  )
}

function Paragraph27() {
  return (
    <div
      className="content-stretch flex flex-[174.966_0_0] flex-col items-start min-w-px relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[15.313px] not-italic relative shrink-0 text-[#111827] text-[12.25px] whitespace-nowrap">
        Evergreen Marine
      </p>
    </div>
  )
}

function Text20() {
  return (
    <div
      className="bg-[#fef3c7] content-stretch flex flex-col items-start px-[5.25px] py-[1.75px] relative rounded-[39331800px] shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#e3a008] text-[10.5px] whitespace-nowrap">
        77
      </p>
    </div>
  )
}

function Container62() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-start relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Paragraph27 />
      <Text20 />
    </div>
  )
}

function Paragraph28() {
  return (
    <div
      className="content-stretch flex flex-col h-[17.5px] items-start pt-[3.5px] relative shrink-0 w-[206.011px]"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Shipping Lines · Taiwan
      </p>
    </div>
  )
}

function Icon4() {
  return (
    <div className="relative shrink-0 size-[9.982px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="9.98185"
        preserveAspectRatio="none"
        viewBox="0 0 9.98185 9.98185"
        width="9.98185"
      >
        <g id="Icon">
          <path d={svgPaths.p1c69ae00} fill="#9CA3AF" id="Vector" />
          <path
            d="M2.99414 4.99121H8.48416"
            id="Vector_2"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeWidth="0.998185"
          />
          <path
            d={svgPaths.p3a4faf40}
            id="Vector_3"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="0.998185"
          />
        </g>
      </svg>
    </div>
  )
}

function Paragraph29() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#6b7280] text-[10.5px] whitespace-nowrap">
        Rotterdam → Shanghai
      </p>
    </div>
  )
}

function Container63() {
  return (
    <div
      className="content-stretch flex gap-[3.5px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Icon4 />
      <Paragraph29 />
    </div>
  )
}

function ContainerMargin11() {
  return (
    <div
      className="content-stretch flex flex-col items-center pt-[5.25px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container63 />
    </div>
  )
}

function Container61() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] pt-[12.25px] px-[12.25px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container62 />
      <Paragraph28 />
      <ContainerMargin11 />
    </div>
  )
}

function Container66() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[#315bea] text-[9px] whitespace-nowrap">
        JL
      </p>
    </div>
  )
}

function Paragraph30() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#374151] text-[10.5px] whitespace-nowrap">
        James Lin
      </p>
    </div>
  )
}

function Paragraph31() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        VP Commercial Europe
      </p>
    </div>
  )
}

function Container67() {
  return (
    <div
      className="content-stretch flex flex-[178.025_0_0] flex-col items-start min-w-px relative"
      data-name="Container"
    >
      <Paragraph30 />
      <Paragraph31 />
    </div>
  )
}

function Container65() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Container66 />
      <Container67 />
    </div>
  )
}

function Container64() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex flex-col items-start px-[12.25px] py-[8.75px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container65 />
    </div>
  )
}

function Paragraph32() {
  return (
    <div
      className="content-stretch flex flex-[178.025_0_0] flex-col h-[13.993px] items-start min-w-px overflow-clip relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Interested — call booked
      </p>
    </div>
  )
}

function Container69() {
  return (
    <div
      className="bg-[#0b1020] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">
        AH
      </p>
    </div>
  )
}

function ContainerMargin12() {
  return (
    <div
      className="content-stretch flex items-start pl-[7px] relative shrink-0"
      data-name="Container:margin"
    >
      <Container69 />
    </div>
  )
}

function Container68() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex items-center px-[12.25px] py-[8.75px] relative shrink-0 w-[230.48px]"
      data-name="Container"
    >
      <Paragraph32 />
      <ContainerMargin12 />
    </div>
  )
}

function OppCard4() {
  return (
    <div
      className="bg-white border-[#0891b2] border-b-[1.172px] border-l-[2.344px] border-r-[1.172px] border-solid border-t-[1.172px] content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.04)] flex flex-col items-start relative rounded-[10.5px] shrink-0 w-full"
      data-name="OppCard"
    >
      <Container61 />
      <Container64 />
      <Container68 />
    </div>
  )
}

function Container51() {
  return (
    <div
      className="content-stretch flex flex-[716.147_0_0] flex-col gap-[8.75px] items-start min-h-px overflow-clip pb-[7px] relative w-full"
      data-name="Container"
    >
      <OppCard3 />
      <OppCard4 />
    </div>
  )
}

function Container49() {
  return (
    <div
      className="content-stretch flex flex-col h-full items-start min-w-[234px] relative shrink-0 w-[234px]"
      data-name="Container"
    >
      <ContainerMargin8 />
      <Container51 />
    </div>
  )
}

function Text21() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#b45309] text-[10.5px] whitespace-nowrap">
        QUOTE / PROPOSAL
      </p>
    </div>
  )
}

function Text22() {
  return (
    <div
      className="bg-[#fef3c7] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[17.491px]"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#b45309] text-[10.5px] whitespace-nowrap">
        1
      </p>
    </div>
  )
}

function Container71() {
  return (
    <div
      className="bg-[#fffbeb] border-[#d97706] border-l-[3.517px] border-solid content-stretch flex items-center justify-between px-[10.5px] py-[8.75px] relative rounded-[10.5px] shrink-0 w-full"
      data-name="Container"
    >
      <Text21 />
      <Text22 />
    </div>
  )
}

function ContainerMargin13() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container71 />
    </div>
  )
}

function Paragraph33() {
  return (
    <div
      className="content-stretch flex flex-[174.966_0_0] flex-col items-start min-w-px relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[15.313px] not-italic relative shrink-0 text-[#111827] text-[12.25px] whitespace-nowrap">
        MSC Mediterranean
      </p>
    </div>
  )
}

function Text23() {
  return (
    <div
      className="bg-[#fef3c7] content-stretch flex flex-col items-start px-[5.25px] py-[1.75px] relative rounded-[39331800px] shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#e3a008] text-[10.5px] whitespace-nowrap">
        79
      </p>
    </div>
  )
}

function Container74() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-start relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Paragraph33 />
      <Text23 />
    </div>
  )
}

function Paragraph34() {
  return (
    <div
      className="content-stretch flex flex-col h-[17.5px] items-start pt-[3.5px] relative shrink-0 w-[206.011px]"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Shipping Lines · Switzerland
      </p>
    </div>
  )
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[9.982px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="9.98185"
        preserveAspectRatio="none"
        viewBox="0 0 9.98185 9.98185"
        width="9.98185"
      >
        <g id="Icon">
          <path d={svgPaths.p1c69ae00} fill="#9CA3AF" id="Vector" />
          <path
            d="M2.99414 4.99121H8.48416"
            id="Vector_2"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeWidth="0.998185"
          />
          <path
            d={svgPaths.p3a4faf40}
            id="Vector_3"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="0.998185"
          />
        </g>
      </svg>
    </div>
  )
}

function Paragraph35() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#6b7280] text-[10.5px] whitespace-nowrap">
        Antwerp → Shanghai
      </p>
    </div>
  )
}

function Container75() {
  return (
    <div
      className="content-stretch flex gap-[3.5px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Icon5 />
      <Paragraph35 />
    </div>
  )
}

function ContainerMargin14() {
  return (
    <div
      className="content-stretch flex flex-col items-center pt-[5.25px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container75 />
    </div>
  )
}

function Container73() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] pt-[12.25px] px-[12.25px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container74 />
      <Paragraph34 />
      <ContainerMargin14 />
    </div>
  )
}

function Container78() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[#315bea] text-[9px] whitespace-nowrap">
        RE
      </p>
    </div>
  )
}

function Paragraph36() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#374151] text-[10.5px] whitespace-nowrap">
        Roberto Esposito
      </p>
    </div>
  )
}

function Paragraph37() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Commercial Director
      </p>
    </div>
  )
}

function Container79() {
  return (
    <div
      className="content-stretch flex flex-[138.226_0_0] flex-col items-start min-w-px relative"
      data-name="Container"
    >
      <Paragraph36 />
      <Paragraph37 />
    </div>
  )
}

function Text24() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#059669] text-[10.5px] whitespace-nowrap">
        €124K
      </p>
    </div>
  )
}

function Container77() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Container78 />
      <Container79 />
      <Text24 />
    </div>
  )
}

function Container76() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex flex-col items-start px-[12.25px] py-[8.75px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container77 />
    </div>
  )
}

function Paragraph38() {
  return (
    <div
      className="content-stretch flex flex-[178.025_0_0] flex-col h-[13.993px] items-start min-w-px overflow-clip relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Quote delivered yesterday
      </p>
    </div>
  )
}

function Container81() {
  return (
    <div
      className="bg-[#0b1020] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">
        AH
      </p>
    </div>
  )
}

function ContainerMargin15() {
  return (
    <div
      className="content-stretch flex items-start pl-[7px] relative shrink-0"
      data-name="Container:margin"
    >
      <Container81 />
    </div>
  )
}

function Container80() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex items-center px-[12.25px] py-[8.75px] relative shrink-0 w-[230.48px]"
      data-name="Container"
    >
      <Paragraph38 />
      <ContainerMargin15 />
    </div>
  )
}

function OppCard5() {
  return (
    <div
      className="bg-white border-[#d97706] border-b-[1.172px] border-l-[2.344px] border-r-[1.172px] border-solid border-t-[1.172px] content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.04)] flex flex-col items-start relative rounded-[10.5px] shrink-0 w-full"
      data-name="OppCard"
    >
      <Container73 />
      <Container76 />
      <Container80 />
    </div>
  )
}

function Container72() {
  return (
    <div
      className="content-stretch flex flex-[716.147_0_0] flex-col items-start min-h-px overflow-clip pb-[7px] relative w-full"
      data-name="Container"
    >
      <OppCard5 />
    </div>
  )
}

function Container70() {
  return (
    <div
      className="content-stretch flex flex-col h-full items-start min-w-[234px] relative shrink-0 w-[234px]"
      data-name="Container"
    >
      <ContainerMargin13 />
      <Container72 />
    </div>
  )
}

function Text25() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#047857] text-[10.5px] whitespace-nowrap">
        WON
      </p>
    </div>
  )
}

function Text26() {
  return (
    <div
      className="bg-[#d1fae5] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[17.491px]"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#047857] text-[10.5px] whitespace-nowrap">
        1
      </p>
    </div>
  )
}

function Container83() {
  return (
    <div
      className="bg-[#f0fdf4] border-[#059669] border-l-[3.517px] border-solid content-stretch flex items-center justify-between px-[10.5px] py-[8.75px] relative rounded-[10.5px] shrink-0 w-full"
      data-name="Container"
    >
      <Text25 />
      <Text26 />
    </div>
  )
}

function ContainerMargin16() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container83 />
    </div>
  )
}

function Paragraph39() {
  return (
    <div
      className="content-stretch flex flex-[174.966_0_0] flex-col items-start min-w-px relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[15.313px] not-italic relative shrink-0 text-[#111827] text-[12.25px] whitespace-nowrap">
        Panalpina Group
      </p>
    </div>
  )
}

function Text27() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex flex-col items-start px-[5.25px] py-[1.75px] relative rounded-[39331800px] shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#315bea] text-[10.5px] whitespace-nowrap">
        83
      </p>
    </div>
  )
}

function Container86() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-start relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Paragraph39 />
      <Text27 />
    </div>
  )
}

function Paragraph40() {
  return (
    <div
      className="content-stretch flex flex-col h-[17.5px] items-start pt-[3.5px] relative shrink-0 w-[206.011px]"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Freight Forwarding · Switzerland
      </p>
    </div>
  )
}

function Icon6() {
  return (
    <div className="relative shrink-0 size-[9.982px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="9.98185"
        preserveAspectRatio="none"
        viewBox="0 0 9.98185 9.98185"
        width="9.98185"
      >
        <g id="Icon">
          <path d={svgPaths.p1c69ae00} fill="#9CA3AF" id="Vector" />
          <path
            d="M2.99414 4.99121H8.48416"
            id="Vector_2"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeWidth="0.998185"
          />
          <path
            d={svgPaths.p3a4faf40}
            id="Vector_3"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="0.998185"
          />
        </g>
      </svg>
    </div>
  )
}

function Paragraph41() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#6b7280] text-[10.5px] whitespace-nowrap">
        Antwerp → Dubai
      </p>
    </div>
  )
}

function Container87() {
  return (
    <div
      className="content-stretch flex gap-[3.5px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Icon6 />
      <Paragraph41 />
    </div>
  )
}

function ContainerMargin17() {
  return (
    <div
      className="content-stretch flex flex-col items-center pt-[5.25px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container87 />
    </div>
  )
}

function Container85() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] pt-[12.25px] px-[12.25px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container86 />
      <Paragraph40 />
      <ContainerMargin17 />
    </div>
  )
}

function Container90() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[#315bea] text-[9px] whitespace-nowrap">
        LF
      </p>
    </div>
  )
}

function Paragraph42() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#374151] text-[10.5px] whitespace-nowrap">
        Lena Fischer
      </p>
    </div>
  )
}

function Paragraph43() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        VP Operations
      </p>
    </div>
  )
}

function Container91() {
  return (
    <div
      className="content-stretch flex flex-[143.354_0_0] flex-col items-start min-w-px relative"
      data-name="Container"
    >
      <Paragraph42 />
      <Paragraph43 />
    </div>
  )
}

function Text28() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#059669] text-[10.5px] whitespace-nowrap">
        €87K
      </p>
    </div>
  )
}

function Container89() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Container90 />
      <Container91 />
      <Text28 />
    </div>
  )
}

function Container88() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex flex-col items-start px-[12.25px] py-[8.75px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container89 />
    </div>
  )
}

function Paragraph44() {
  return (
    <div
      className="content-stretch flex flex-[178.025_0_0] flex-col h-[13.993px] items-start min-w-px overflow-clip relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Won — 07 Sep 2026
      </p>
    </div>
  )
}

function Container93() {
  return (
    <div
      className="bg-[#0b1020] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">
        ML
      </p>
    </div>
  )
}

function ContainerMargin18() {
  return (
    <div
      className="content-stretch flex items-start pl-[7px] relative shrink-0"
      data-name="Container:margin"
    >
      <Container93 />
    </div>
  )
}

function Container92() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex items-center px-[12.25px] py-[8.75px] relative shrink-0 w-[230.48px]"
      data-name="Container"
    >
      <Paragraph44 />
      <ContainerMargin18 />
    </div>
  )
}

function OppCard6() {
  return (
    <div
      className="bg-white border-[#059669] border-b-[1.172px] border-l-[2.344px] border-r-[1.172px] border-solid border-t-[1.172px] content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.04)] flex flex-col items-start relative rounded-[10.5px] shrink-0 w-full"
      data-name="OppCard"
    >
      <Container85 />
      <Container88 />
      <Container92 />
    </div>
  )
}

function Container84() {
  return (
    <div
      className="content-stretch flex flex-[716.147_0_0] flex-col items-start min-h-px overflow-clip pb-[7px] relative w-full"
      data-name="Container"
    >
      <OppCard6 />
    </div>
  )
}

function Container82() {
  return (
    <div
      className="content-stretch flex flex-col h-full items-start min-w-[234px] relative shrink-0 w-[234px]"
      data-name="Container"
    >
      <ContainerMargin16 />
      <Container84 />
    </div>
  )
}

function Text29() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#6b7280] text-[10.5px] whitespace-nowrap">
        LOST
      </p>
    </div>
  )
}

function Text30() {
  return (
    <div
      className="bg-[#f3f4f6] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[17.491px]"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#6b7280] text-[10.5px] whitespace-nowrap">
        1
      </p>
    </div>
  )
}

function Container95() {
  return (
    <div
      className="bg-[#f9fafb] border-[#9ca3af] border-l-[3.517px] border-solid content-stretch flex items-center justify-between px-[10.5px] py-[8.75px] relative rounded-[10.5px] shrink-0 w-full"
      data-name="Container"
    >
      <Text29 />
      <Text30 />
    </div>
  )
}

function ContainerMargin19() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container95 />
    </div>
  )
}

function Paragraph45() {
  return (
    <div
      className="content-stretch flex flex-[174.966_0_0] flex-col items-start min-w-px relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[15.313px] not-italic relative shrink-0 text-[#111827] text-[12.25px] whitespace-nowrap">
        DB Schenker
      </p>
    </div>
  )
}

function Text31() {
  return (
    <div
      className="bg-[#fee2e2] content-stretch flex flex-col items-start px-[5.25px] py-[1.75px] relative rounded-[39331800px] shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[14px] not-italic relative shrink-0 text-[#d64545] text-[10.5px] whitespace-nowrap">
        32
      </p>
    </div>
  )
}

function Container98() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-start relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Paragraph45 />
      <Text31 />
    </div>
  )
}

function Paragraph46() {
  return (
    <div
      className="content-stretch flex flex-col h-[17.5px] items-start pt-[3.5px] relative shrink-0 w-[206.011px]"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Logistics · Germany
      </p>
    </div>
  )
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[9.982px]" data-name="Icon">
      <svg
        className="absolute block inset-0 size-full"
        fill="none"
        height="9.98185"
        preserveAspectRatio="none"
        viewBox="0 0 9.98185 9.98185"
        width="9.98185"
      >
        <g id="Icon">
          <path d={svgPaths.p1c69ae00} fill="#9CA3AF" id="Vector" />
          <path
            d="M2.99414 4.99121H8.48416"
            id="Vector_2"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeWidth="0.998185"
          />
          <path
            d={svgPaths.p3a4faf40}
            id="Vector_3"
            stroke="#9CA3AF"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="0.998185"
          />
        </g>
      </svg>
    </div>
  )
}

function Paragraph47() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Medium',sans-serif] font-medium leading-[14px] not-italic relative shrink-0 text-[#6b7280] text-[10.5px] whitespace-nowrap">
        Hamburg → Singapore
      </p>
    </div>
  )
}

function Container99() {
  return (
    <div
      className="content-stretch flex gap-[3.5px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Icon7 />
      <Paragraph47 />
    </div>
  )
}

function ContainerMargin20() {
  return (
    <div
      className="content-stretch flex flex-col items-center pt-[5.25px] relative shrink-0 w-full"
      data-name="Container:margin"
    >
      <Container99 />
    </div>
  )
}

function Container97() {
  return (
    <div
      className="content-stretch flex flex-col items-start pb-[10.5px] pt-[12.25px] px-[12.25px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container98 />
      <Paragraph46 />
      <ContainerMargin20 />
    </div>
  )
}

function Container102() {
  return (
    <div
      className="bg-[#eef2ff] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[#315bea] text-[9px] whitespace-nowrap">
        OB
      </p>
    </div>
  )
}

function Paragraph48() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[14px] not-italic relative shrink-0 text-[#374151] text-[10.5px] whitespace-nowrap">
        Oliver Braun
      </p>
    </div>
  )
}

function Paragraph49() {
  return (
    <div
      className="content-stretch flex flex-col h-[13.993px] items-start overflow-clip relative shrink-0 w-full"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic overflow-hidden relative shrink-0 text-[#9ca3af] text-[10.5px] text-ellipsis w-full whitespace-nowrap">
        Procurement Manager
      </p>
    </div>
  )
}

function Container103() {
  return (
    <div
      className="content-stretch flex flex-[100.679_0_0] flex-col items-start min-w-px relative"
      data-name="Container"
    >
      <Paragraph48 />
      <Paragraph49 />
    </div>
  )
}

function Text32() {
  return (
    <div
      className="content-stretch flex flex-col items-start relative shrink-0"
      data-name="Text"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#d64545] text-[10.5px] whitespace-nowrap">
        Not Interested
      </p>
    </div>
  )
}

function Container101() {
  return (
    <div
      className="content-stretch flex gap-[7px] items-center relative shrink-0 w-[206.011px]"
      data-name="Container"
    >
      <Container102 />
      <Container103 />
      <Text32 />
    </div>
  )
}

function Container100() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex flex-col items-start px-[12.25px] py-[8.75px] relative shrink-0 w-full"
      data-name="Container"
    >
      <Container101 />
    </div>
  )
}

function Paragraph50() {
  return (
    <div
      className="content-stretch flex flex-[178.025_0_0] flex-col h-[13.993px] items-start min-w-px overflow-clip relative"
      data-name="Paragraph"
    >
      <p className="[word-break:break-word] font-['Inter:Regular',sans-serif] font-normal leading-[14px] not-italic relative shrink-0 text-[#9ca3af] text-[10.5px] whitespace-nowrap">
        Lost — Not Interested
      </p>
    </div>
  )
}

function Container105() {
  return (
    <div
      className="bg-[#0b1020] content-stretch flex items-center justify-center relative rounded-[39331800px] shrink-0 size-[20.989px]"
      data-name="Container"
    >
      <p className="[word-break:break-word] font-['Inter:Bold',sans-serif] font-bold leading-[12px] not-italic relative shrink-0 text-[9px] text-white whitespace-nowrap">
        AH
      </p>
    </div>
  )
}

function ContainerMargin21() {
  return (
    <div
      className="content-stretch flex items-start pl-[7px] relative shrink-0"
      data-name="Container:margin"
    >
      <Container105 />
    </div>
  )
}

function Container104() {
  return (
    <div
      className="border-[#f9fafb] border-solid border-t-[1.172px] content-stretch flex items-center px-[12.25px] py-[8.75px] relative shrink-0 w-[230.48px]"
      data-name="Container"
    >
      <Paragraph50 />
      <ContainerMargin21 />
    </div>
  )
}

function OppCard7() {
  return (
    <div
      className="bg-white border-[#9ca3af] border-b-[1.172px] border-l-[2.344px] border-r-[1.172px] border-solid border-t-[1.172px] content-stretch drop-shadow-[0px_1px_1.5px_rgba(0,0,0,0.04)] flex flex-col items-start opacity-65 relative rounded-[10.5px] shrink-0 w-full"
      data-name="OppCard"
    >
      <Container97 />
      <Container100 />
      <Container104 />
    </div>
  )
}

function Container96() {
  return (
    <div
      className="content-stretch flex flex-[716.147_0_0] flex-col items-start min-h-px overflow-clip pb-[7px] relative w-full"
      data-name="Container"
    >
      <OppCard7 />
    </div>
  )
}

function Container94() {
  return (
    <div
      className="content-stretch flex flex-col h-full items-start min-w-[234px] relative shrink-0 w-[234px]"
      data-name="Container"
    >
      <ContainerMargin19 />
      <Container96 />
    </div>
  )
}

function Container15() {
  return (
    <div
      className="content-stretch flex gap-[14px] h-[761.606px] items-start min-w-[1476px] relative shrink-0 w-[1476px]"
      data-name="Container"
    >
      <Container16 />
      <Container37 />
      <Container49 />
      <Container70 />
      <Container82 />
      <Container94 />
    </div>
  )
}

function Container14() {
  return (
    <div
      className="content-stretch flex flex-[796.588_0_0] flex-col items-start min-h-px overflow-clip p-[17.5px] relative w-full"
      data-name="Container"
    >
      <Container15 />
    </div>
  )
}

function KanbanBoard() {
  return (
    <div
      className="content-stretch flex flex-col h-[836.241px] items-start overflow-clip relative shrink-0 w-full"
      data-name="KanbanBoard"
    >
      <Container9 />
      <Container14 />
    </div>
  )
}

function MainContent() {
  return (
    <div
      className="content-stretch flex flex-[836.241_0_0] flex-col items-start min-h-px overflow-clip relative w-full"
      data-name="Main Content"
    >
      <KanbanBoard />
    </div>
  )
}

function Container6() {
  return (
    <div
      className="content-stretch flex flex-[1215.441_0_0] flex-col h-full items-start min-w-px overflow-clip relative"
      data-name="Container"
    >
      <Header />
      <MainContent />
    </div>
  )
}

function Shell() {
  return (
    <div
      className="bg-[#f0f2fa] content-stretch flex h-[900px] items-start relative shrink-0 w-[1744px]"
      data-name="Shell"
    >
      <Sidebar />
      <Container6 />
    </div>
  )
}

export default function Component() {
  return (
    <div
      className="bg-white content-stretch flex flex-col items-start relative size-full"
      data-name="1"
    >
      <Shell />
    </div>
  )
}
