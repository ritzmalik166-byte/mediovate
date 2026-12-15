import Image from "next/image";
import type { CSSProperties } from "react";

const ASSETS = "/assets/it-solutions/hero";

/** Renders a design SVG at its own intrinsic size, centred in a fixed icon box. */
function Icon({
  name,
  box,
  w,
  h,
}: {
  name: string;
  box: number;
  w: number;
  h: number;
}) {
  return (
    <span
      className="flex shrink-0 items-center justify-center"
      style={{ width: box, height: box }}
      aria-hidden
    >
      <Image
        src={`${ASSETS}/${name}.svg`}
        alt=""
        width={w}
        height={h}
        style={{ width: w, height: h }}
      />
    </span>
  );
}

const PROOF_BADGES = ["[Clutch rating]", "[GoodFirms rating]", "[Partner badge]"];

const SIDEBAR_ICONS = [
  { name: "layout-dashboard", w: 13.3333, h: 13.3333, active: true },
  { name: "users", w: 14.6667, h: 13.3333 },
  { name: "shopping-bag", w: 13.3333, h: 14.6667 },
  { name: "bar-chart", w: 16, h: 16 },
  { name: "settings", w: 13.2751, h: 14.6428 },
];

const KPIS = [
  { label: "Active users", value: "24.8k", delta: "+12%" },
  { label: "Orders today", value: "1,284", delta: "+8%" },
  { label: "Uptime", value: "99.98%", delta: "30 days" },
];

const PHONE_ROWS = [
  { icon: "calendar-check", w: 11.6667, h: 12.25, title: "New booking", time: "2 min ago" },
  { icon: "wallet", w: 12.25, h: 11.6667, title: "Payment received", time: "14 min ago" },
  { icon: "bot", w: 12.8333, h: 10.5, title: "Chatbot resolved", time: "1 hr ago" },
];

const BAR_HEIGHTS = [14, 22, 18, 30, 24, 34, 28];

function BrowserWindow() {
  return (
    <div
      className="its-hero-pop its-float absolute top-[20px] left-[60px] flex w-[540px] flex-col overflow-clip rounded-[20px] border border-[#ffffff1f] bg-[#201913] shadow-[0px_40px_80px_-10px_#0000008c]"
      style={{ "--i": 0, "--float-t": "8s", "--float-y": "-6px" } as CSSProperties}
    >
      <div className="flex w-full items-center gap-[8px] px-[18px] py-[14px]">
        {["dot-1", "dot-2", "dot-3"].map((dot) => (
          <Icon key={dot} name={dot} box={10} w={10} h={10} />
        ))}
        <div className="flex items-center gap-[8px] rounded-full bg-[#ffffff0f] px-[14px] py-[6px]">
          <Icon name="lock" box={12} w={10} h={11} />
          <p className="font-inter text-[12px] leading-[1.5] font-medium whitespace-nowrap text-[#a8998b]">
            app.yourproduct.com/dashboard
          </p>
        </div>
      </div>

      <div className="flex h-[330px] w-full items-start bg-[#1a1410]">
        <div className="flex h-full flex-col items-center gap-[18px] bg-[#ffffff08] px-[16px] py-[20px]">
          <Icon name="star-motif-small" box={18} w={14.9949} h={14.3318} />
          {SIDEBAR_ICONS.map((icon) => (
            <div
              key={icon.name}
              className={`rounded-[8px] p-[7px] ${icon.active ? "bg-[#c49a6c2e]" : ""}`}
            >
              <Icon name={icon.name} box={16} w={icon.w} h={icon.h} />
            </div>
          ))}
        </div>

        <div className="flex h-full min-w-px flex-1 flex-col gap-[14px] px-[22px] py-[20px]">
          <div className="flex w-full items-center justify-between">
            <div className="flex flex-col gap-[2px] leading-[1.5] whitespace-nowrap">
              <p className="font-jakarta text-[14px] font-semibold text-white">
                Revenue overview
              </p>
              <p className="font-inter text-[11px] text-[#8a7e73]">Last 30 days</p>
            </div>
            <div className="flex items-start gap-[2px] rounded-[8px] bg-[#ffffff0d] p-[3px] font-inter text-[10px] leading-[1.5] font-medium whitespace-nowrap">
              <p className="rounded-[6px] px-[9px] py-[4px] text-[#a8998b]">Week</p>
              <p className="rounded-[6px] bg-[#c49a6c] px-[9px] py-[4px] text-[#15110d]">
                Month
              </p>
              <p className="rounded-[6px] px-[9px] py-[4px] text-[#a8998b]">Year</p>
            </div>
          </div>

          <div className="relative min-h-px w-full flex-1">
            {[10, 52, 94, 136, 178].map((top) => (
              <div
                key={top}
                className="absolute left-0 h-px w-[400px] bg-[#ffffff0f]"
                style={{ top }}
              />
            ))}
            <Image
              src={`${ASSETS}/chart-area.svg`}
              alt=""
              aria-hidden
              width={400}
              height={160}
              className="its-wipe absolute top-[40px] left-0 h-[160px] w-[400px] max-w-none"
            />
            <Image
              src={`${ASSETS}/chart-line.svg`}
              alt=""
              aria-hidden
              width={401}
              height={113}
              className="its-wipe absolute top-[38.78px] left-0 h-[112.423px] w-[400.604px] max-w-none"
            />
            <Image
              src={`${ASSETS}/chart-point.svg`}
              alt=""
              aria-hidden
              width={12}
              height={12}
              className="its-ping absolute top-[82px] left-[354px] size-[12px]"
            />
            <div className="its-fade-late absolute top-[28px] left-[300px] flex flex-col gap-[2px] rounded-[8px] bg-white px-[10px] py-[6px] leading-[1.5] whitespace-nowrap">
              <p className="font-jakarta text-[12px] font-bold text-[#15110d]">₹ 18.4L</p>
              <p className="font-inter text-[9px] text-[#8a7e73]">+21% vs last month</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full items-start gap-[12px] px-[18px] pt-[16px] pb-[18px] leading-[1.5] whitespace-nowrap">
        {KPIS.map((kpi) => (
          <div
            key={kpi.label}
            className="flex min-w-px flex-1 flex-col gap-[4px] rounded-[12px] border border-[#ffffff14] bg-[#ffffff0a] px-[14px] py-[12px]"
          >
            <p className="font-inter text-[11px] text-[#a8998b]">{kpi.label}</p>
            <div className="flex items-center gap-[8px]">
              <p className="font-jakarta text-[20px] font-bold tracking-[-0.2px] text-white">
                {kpi.value}
              </p>
              <p className="font-inter text-[11px] font-medium text-[#c49a6c]">
                {kpi.delta}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PhoneMockup() {
  return (
    <div
      className="its-hero-pop its-float absolute top-[230px] left-0 flex h-[410px] w-[200px] flex-col rounded-[36px] border border-[#ffffff29] bg-[#0b0908] p-[8px] drop-shadow-[0px_30px_30px_#00000099]"
      style={{ "--i": 1, "--float-t": "6.5s", "--float-d": "-2s", "--float-y": "-12px" } as CSSProperties}
    >
      <div className="flex min-h-px w-full flex-1 flex-col gap-[12px] overflow-clip rounded-[29px] bg-[#faf6f0] px-[14px] pt-[30px] pb-[14px]">
        <p className="font-jakarta text-[15px] leading-[1.5] font-bold tracking-[-0.15px] whitespace-nowrap text-[#1c1714]">
          Good morning, Aisha
        </p>
        <div
          className="flex w-full flex-col gap-[6px] rounded-[16px] p-[14px]"
          style={{
            backgroundImage:
              "linear-gradient(142.30575953331083deg, rgb(142, 99, 57) 14.286%, rgb(196, 154, 108) 85.714%)",
          }}
        >
          <p className="font-inter text-[10px] leading-[1.5] whitespace-nowrap text-[#f3e9dd]">
            This week
          </p>
          <p className="font-jakarta text-[20px] leading-[1.5] font-bold tracking-[-0.2px] whitespace-nowrap text-white">
            ₹ 4,82,300
          </p>
          <div className="flex h-[34px] items-end gap-[6px]">
            {BAR_HEIGHTS.map((height, index) => (
              <div
                key={index}
                className={`its-bar-grow w-[12px] rounded-[3px] ${height === 34 ? "bg-white" : "bg-[#ffffff73]"}`}
                style={{ height, "--i": index } as CSSProperties}
              />
            ))}
          </div>
        </div>
        {PHONE_ROWS.map((row) => (
          <div
            key={row.title}
            className="flex w-full items-center gap-[10px] rounded-[12px] bg-white p-[10px]"
          >
            <div className="rounded-[8px] bg-[#f3e9dd] p-[6px]">
              <Icon name={row.icon} box={14} w={row.w} h={row.h} />
            </div>
            <div className="flex flex-col gap-px font-inter leading-[1.5] whitespace-nowrap">
              <p className="text-[11px] font-semibold text-[#1c1714]">{row.title}</p>
              <p className="text-[9px] text-[#8a7e73]">{row.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FloatPill({
  className,
  order,
  dark,
  icon,
  label,
}: {
  className: string;
  order: number;
  dark?: boolean;
  icon: { name: string; w: number; h: number };
  label: string;
}) {
  return (
    <div
      style={
        {
          "--i": order + 2,
          "--float-t": `${5 + order * 0.7}s`,
          "--float-d": `${-order * 1.3}s`,
          "--float-y": "-9px",
        } as CSSProperties
      }
      className={`its-hero-pop its-float absolute flex items-center gap-[10px] rounded-full border py-[10px] pr-[16px] pl-[10px] drop-shadow-[0px_16px_15px_#00000059] ${
        dark ? "border-[#ffffff24] bg-[#2b221a]" : "border-[#ffffff00] bg-white"
      } ${className}`}
    >
      <div className={`rounded-full p-[7px] ${dark ? "bg-[#c49a6c]" : "bg-[#f3e9dd]"}`}>
        <Icon name={icon.name} box={16} w={icon.w} h={icon.h} />
      </div>
      <p
        className={`font-inter text-[13px] leading-[1.5] font-semibold whitespace-nowrap ${
          dark ? "text-white" : "text-[#1c1714]"
        }`}
      >
        {label}
      </p>
    </div>
  );
}

/**
 * The hero illustration is a fixed 600x640 composition (plus a card that
 * overhangs 40px to the left). It keeps its design coordinates and is scaled
 * as a whole so it never overflows smaller screens.
 */
function HeroVisual() {
  return (
    <div
      className="relative mx-auto h-[calc(650px*var(--s))] w-[calc(640px*var(--s))] shrink-0 [--s:0.5] min-[26.25rem]:[--s:0.6] sm:[--s:0.85] md:[--s:1] xl:mx-0 xl:[--s:0.78] min-[90rem]:[--s:1]"
      aria-hidden
    >
      <div className="absolute top-0 left-0 h-[640px] w-[640px] origin-top-left scale-(--s)">
        <div className="absolute top-0 left-[40px] h-[640px] w-[600px]">
          <BrowserWindow />
          <PhoneMockup />
          <FloatPill
            order={0}
            className="top-0 left-[380px]"
            icon={{ name: "sparkles", w: 14.6699, h: 14.6699 }}
            label="AI chatbot live"
          />
          <FloatPill
            dark
            order={1}
            className="top-[508px] left-[420px]"
            icon={{ name: "smartphone", w: 9.33333, h: 14.6667 }}
            label="iOS + Android"
          />
          <FloatPill
            dark
            order={2}
            className="top-[590px] left-[230px]"
            icon={{ name: "cloud", w: 16, h: 16 }}
            label="Deployed on AWS"
          />
          <div
            className="its-hero-pop its-float absolute top-[110px] left-[-40px] flex w-[210px] flex-col gap-[10px] rounded-[16px] bg-white p-[16px] drop-shadow-[0px_20px_20px_#00000066]"
            style={{ "--i": 5, "--float-t": "7s", "--float-d": "-3.5s", "--float-y": "-8px" } as CSSProperties}
          >
            <div className="flex items-center gap-[8px]">
              <Icon name="circle-check" box={18} w={16.5} h={16.5} />
              <p className="font-inter text-[13px] leading-[1.5] font-semibold whitespace-nowrap text-[#1c1714]">
                Sprint 06 shipped
              </p>
            </div>
            <div className="flex h-[6px] w-full rounded-[99px] bg-[#f3e9dd]">
              <div className="its-fill-x h-[6px] w-[140px] rounded-[99px] bg-[#a97c50]" />
            </div>
            <p className="font-inter text-[11px] leading-[1.5] whitespace-nowrap text-[#8a7e73]">
              Review build shared with client
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#15110d]">
      {/* Background glows, grid texture and star motif */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <Image
          src={`${ASSETS}/glow-bronze.svg`}
          alt=""
          width={1100}
          height={1100}
          className="its-glow-pulse absolute top-[-420px] left-[calc(50%-80px)] size-[1100px] xl:right-[-300px] xl:left-auto max-w-none"
        />
        <Image
          src={`${ASSETS}/glow-deep.svg`}
          alt=""
          width={900}
          height={900}
          className="absolute top-[420px] left-[calc(50%-1100px)] size-[900px] xl:left-[-380px] max-w-none"
        />
        <div
          className="its-grid-pan absolute inset-0 opacity-7"
          style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "80px 80px",
            backgroundPosition: "calc(50% + 40px) 0",
          }}
        />
        <div className="absolute top-[120px] left-[calc(50%-65.77px)] flex xl:right-[-72.6px] xl:left-auto size-[858.375px] items-center justify-center">
          <div className="flex size-[760px] flex-none rotate-8 items-center justify-center">
            <Image
              src={`${ASSETS}/star-motif.svg`}
              alt=""
              width={634}
              height={606}
              className="its-spin-slow h-[605.118px] w-[633.117px] max-w-none -translate-y-[28.6px]"
            />
          </div>
        </div>
        <div className="its-scanline" />
      </div>

      {/* Divider under the header */}
      <div
        className="absolute inset-x-0 top-[76px] h-px bg-[#ffffff14] xl:top-[104px]"
        aria-hidden
      />

      <div className="relative mx-auto flex w-full flex-col gap-12 px-5 pt-[124px] pb-14 sm:px-8 md:pt-[140px] lg:px-12 xl:flex-row xl:items-start xl:justify-between xl:gap-5 xl:px-[120px] xl:pt-[176px] xl:pb-10 min-[90rem]:pb-[3px]">
        <div className="flex w-full min-w-0 flex-col items-start gap-6 xl:flex-1 xl:gap-[28px] xl:pt-[20px] min-[90rem]:w-[660px] min-[90rem]:flex-none">
          <div
            className="its-hero-in flex max-w-full items-center gap-[10px] rounded-full border border-[#ffffff1f] bg-[#ffffff0f] py-[8px] pr-[16px] pl-[8px]"
            style={{ "--i": 0 } as CSSProperties}
          >
            <span className="its-blink shrink-0 rounded-full bg-[#c49a6c] px-[10px] py-[4px] font-inter text-[12px] leading-[1.5] font-semibold text-[#15110d]">
              New
            </span>
            <p className="font-inter text-[13px] leading-[1.5] font-medium text-[#e9dfd4] sm:text-[14px]">
              Custom software development and IT solutions
            </p>
          </div>

          <h1
            style={{ "--i": 1 } as CSSProperties}
            className="its-hero-in w-full font-jakarta text-[40px] leading-[1.04] font-bold tracking-[-1.2px] text-white sm:text-[56px] sm:tracking-[-1.68px] xl:text-[60px] xl:tracking-[-1.8px] min-[90rem]:text-[72px] min-[90rem]:tracking-[-2.16px]">
            Custom software solutions{" "}
            <span className="its-sheen font-instrument text-[1.2222em] font-normal text-[#d9b88e] italic">
              built around
            </span>{" "}
            your business
          </h1>

          <p
            style={{ "--i": 2 } as CSSProperties}
            className="its-hero-in w-full max-w-[580px] font-inter text-[16px] leading-[1.6] text-[#a8998b] sm:text-[18px] xl:text-[19px]">
            Transform your ideas into powerful digital experiences with custom
            website development, web applications, mobile apps and enterprise
            software solutions.
          </p>

          <div
            style={{ "--i": 3 } as CSSProperties}
            className="its-hero-in flex w-full flex-col gap-[14px] sm:w-auto sm:flex-row sm:items-center"
          >
            <a
              href="#services"
              className="group/cta flex items-center justify-center gap-[10px] rounded-full bg-[#c49a6c] px-[28px] py-[17px] font-jakarta text-[16px] leading-[1.5] font-semibold whitespace-nowrap text-[#15110d] transition-colors hover:bg-[#d9b88e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore our services</span>
              <span aria-hidden className="transition-transform duration-200 group-hover/cta:translate-x-1">
                →
              </span>
            </a>
            <a
              href="#contact"
              className="flex items-center justify-center rounded-full border border-[#ffffff59] px-[28px] py-[17px] font-jakarta text-[16px] leading-[1.5] font-semibold whitespace-nowrap text-white transition-colors hover:border-white hover:bg-[#ffffff1a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c49a6c]"
            >
              Let&apos;s discuss your project
            </a>
          </div>

          <div
            style={{ "--i": 4 } as CSSProperties}
            className="its-hero-in flex items-start gap-[10px] sm:items-center"
          >
            <Icon name="shield-check" box={18} w={13.5} h={16.5025} />
            <p className="font-inter text-[14px] leading-[1.5] text-[#a8998b]">
              Every consultation is free, and we are happy to sign an NDA before
              you share your idea.
            </p>
          </div>

          <div
            style={{ "--i": 5 } as CSSProperties}
            className="its-hero-in flex flex-wrap items-center gap-x-[14px] gap-y-[10px] pt-[12px] min-[90rem]:w-[770px] min-[90rem]:flex-nowrap"
          >
            <p className="w-full font-inter text-[13px] leading-[1.5] whitespace-nowrap text-[#a8998b] sm:w-auto">
              Rated by clients on
            </p>
            {PROOF_BADGES.map((badge) => (
              <div
                key={badge}
                className="flex items-center gap-[8px] rounded-[10px] border border-[#ffffff1f] bg-[#ffffff0d] px-[14px] py-[9px]"
              >
                <Image
                  src={`${ASSETS}/stars.svg`}
                  alt=""
                  aria-hidden
                  width={63}
                  height={11}
                  className="h-[11px] w-[63px]"
                />
                <p className="font-inter text-[13px] leading-[1.5] font-medium whitespace-nowrap text-[#e9dfd4]">
                  {badge}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="min-[90rem]:-ml-[20px]">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
