import Image from "next/image";

const ASSETS = "/assets/it-solutions/trust";

const STATS = [
  "Years of experience",
  "Projects delivered",
  "Developers, designers and testers",
  "Industries served",
];

const LOGO_COUNT = 6;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-[10px]">
      <span className="relative block size-[12px] shrink-0" aria-hidden>
        <Image
          src={`${ASSETS}/eyebrow-star.svg`}
          alt=""
          width={11.4127}
          height={10.8541}
          className="absolute left-[0.29px] top-0 h-[10.8541px] w-[11.4127px] max-w-none"
        />
      </span>
      <p className="font-inter text-[13px] font-semibold uppercase leading-[1.5] tracking-[1.56px] text-[#8e6339]">
        {children}
      </p>
    </div>
  );
}

export default function TrustStatsSection() {
  return (
    <section className="w-full bg-[#faf6f0]">
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-[120px]">
        <div className="flex flex-col gap-12 pb-16 md:gap-14 md:pb-20 xl:gap-[72px] xl:pb-[100px]">
          {/* Stats band */}
          <div className="flex flex-col gap-8 border-b border-[#e9e0d5] py-[36px] xl:flex-row xl:items-start xl:gap-0">
            <div className="flex shrink-0 flex-col items-start gap-[8px] xl:w-[220px]">
              <Eyebrow>Track record</Eyebrow>
              <h2 className="font-jakarta text-[22px] font-bold leading-[1.5] tracking-[-0.48px] text-[#1c1714] md:text-[24px] xl:w-[200px]">
                Mediovate in numbers
              </h2>
            </div>
            <ul className="grid grid-cols-2 gap-y-8 md:grid-cols-4 xl:flex xl:min-w-0 xl:flex-1 xl:items-stretch">
              {STATS.map((label) => (
                <li
                  key={label}
                  className="flex min-w-0 flex-col items-start gap-[6px] border-l border-[#e9e0d5] px-4 sm:px-5 xl:flex-1 xl:px-[28px]"
                >
                  <p className="font-jakarta text-[40px] font-bold leading-[1.12] tracking-[-1.56px] text-[#1c1714] md:text-[46px] xl:text-[52px]">
                    [X]<span className="text-[#a97c50]">+</span>
                  </p>
                  <p className="max-w-[180px] font-inter text-[15px] font-normal leading-[1.5] text-[#5e544c]">
                    {label}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Logo wall */}
          <div className="flex w-full flex-col items-center gap-7 md:gap-[36px]">
            <div className="flex flex-col items-center gap-[10px] text-center leading-[1.5]">
              <h3 className="font-jakarta text-[22px] font-bold tracking-[-0.56px] text-[#1c1714] md:text-[26px] xl:text-[28px]">
                Trusted by startups and established businesses
              </h3>
              <p className="w-full max-w-[640px] font-inter text-[15px] font-normal text-[#5e544c] md:text-[16px]">
                Companies across healthcare, retail, real estate and finance
                rely on Mediovate for their digital products.
              </p>
            </div>
            <ul className="grid w-full grid-cols-2 gap-[16px] sm:grid-cols-3 xl:grid-cols-6">
              {Array.from({ length: LOGO_COUNT }, (_, i) => (
                <li
                  key={i}
                  className="flex h-[84px] min-w-0 items-center justify-center gap-[8px] rounded-[14px] border border-[#e9e0d5] bg-white px-2"
                >
                  <span
                    className="relative block size-[14px] shrink-0"
                    aria-hidden
                  >
                    <Image
                      src={`${ASSETS}/logo-star-motif.svg`}
                      alt=""
                      width={11.6627}
                      height={11.1469}
                      className="absolute left-[1.17px] top-[0.9px] h-[11.1469px] w-[11.6627px] max-w-none"
                    />
                  </span>
                  <p className="font-jakarta text-[15px] font-semibold leading-[1.5] text-[#b3a69a]">
                    [Client logo]
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
