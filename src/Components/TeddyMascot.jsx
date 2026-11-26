export default function TeddyMascot({ className = "w-32 h-32" }) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Fluffy Ears */}
      <circle cx="48" cy="82" r="28" fill="#D98C45" stroke="#3B2314" strokeWidth="6" />
      <circle cx="152" cy="82" r="28" fill="#D98C45" stroke="#3B2314" strokeWidth="6" />
      <circle cx="48" cy="85" r="14" fill="#F2B880" />
      <circle cx="152" cy="85" r="14" fill="#F2B880" />

      {/* Fluffy Top Hair */}
      <circle cx="100" cy="48" r="24" fill="#E6A15C" stroke="#3B2314" strokeWidth="6" />
      <circle cx="75" cy="56" r="20" fill="#E6A15C" stroke="#3B2314" strokeWidth="6" />
      <circle cx="125" cy="56" r="20" fill="#E6A15C" stroke="#3B2314" strokeWidth="6" />

      {/* Main Face */}
      <circle cx="100" cy="108" r="56" fill="#E6A15C" stroke="#3B2314" strokeWidth="6" />

      {/* Cute Snout */}
      <ellipse cx="100" cy="126" rx="28" ry="22" fill="#FFFDF5" />

      {/* Eyes */}
      <circle cx="78" cy="98" r="8" fill="#3B2314" />
      <circle cx="122" cy="98" r="8" fill="#3B2314" />
      <circle cx="80" cy="95" r="2.8" fill="#FFFFFF" />
      <circle cx="124" cy="95" r="2.8" fill="#FFFFFF" />

      {/* Rosy Cheeks */}
      <ellipse cx="62" cy="114" rx="9" ry="5" fill="#F4978E" opacity="0.7" />
      <ellipse cx="138" cy="114" rx="9" ry="5" fill="#F4978E" opacity="0.7" />

      {/* Button Nose */}
      <ellipse cx="100" cy="118" rx="9" ry="6.5" fill="#3B2314" />

      {/* Smile & Tongue */}
      <path
        d="M90 129 Q100 138 110 129"
        stroke="#3B2314"
        strokeWidth="4.5"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M95 133 Q100 144 105 133"
        fill="#F4978E"
        stroke="#3B2314"
        strokeWidth="3"
      />

      {/* Little Paws Peeking */}
      <ellipse cx="64" cy="166" rx="16" ry="12" fill="#D98C45" stroke="#3B2314" strokeWidth="5" />
      <ellipse cx="136" cy="166" rx="16" ry="12" fill="#D98C45" stroke="#3B2314" strokeWidth="5" />
    </svg>
  );
}