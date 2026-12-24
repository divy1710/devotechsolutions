export default function BrandLogo({ dark = false, showTagline = false }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <svg
        width="38"
        height="38"
        viewBox="0 0 38 38"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="38"
          height="38"
          rx="10"
          fill={dark ? "#13294B" : "#0B192C"}
        />
        <rect
          x="0.75"
          y="0.75"
          width="36.5"
          height="36.5"
          rx="9.25"
          stroke={dark ? "#38BDF8" : "#1D4ED8"}
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <path
          d="M11 11H18.5C23.1944 11 27 14.8056 27 19.5C27 24.1944 23.1944 28 18.5 28H11V11Z"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M15.5 15.5H18.5C20.7091 15.5 22.5 17.2909 22.5 19.5C22.5 21.7091 20.7091 23.5 18.5 23.5H15.5V15.5Z"
          fill="#38BDF8"
        />
      </svg>
      <div className="flex flex-col">
        <span
          className={`text-lg font-bold tracking-tight leading-none ${
            dark ? "text-white" : "text-brand-navy"
          }`}
        >
          DevoTech{" "}
          <span className={dark ? "text-brand-accent" : "text-brand-primary"}>
            Solutions
          </span>
        </span>
        {showTagline ? (
          <span
            className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] ${
              dark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Manufacturing Technology
          </span>
        ) : null}
      </div>
    </div>
  );
}
