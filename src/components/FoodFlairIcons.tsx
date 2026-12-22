export type FoodFlairKind = 'burger' | 'pizza' | 'fries' | 'pasta';

export const FOOD_FLAIR_SEQUENCE: FoodFlairKind[] = ['burger', 'pizza', 'fries', 'pasta'];

export function FoodFlairGraphic({ kind }: { kind: FoodFlairKind }) {
  switch (kind) {
    case 'burger':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-[0_4px_7px_rgba(36,20,13,0.22)]" aria-hidden="true">
          {/* Top brioche bun */}
          <path
            d="M14 35 C14 17, 66 17, 66 35 Z"
            fill="#D98A3C"
            stroke="#24140D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M22 28 C27 21, 44 20, 52 24"
            fill="none"
            stroke="#F6C88A"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Sesame seeds */}
          <ellipse cx="29" cy="24" rx="2.4" ry="1.3" transform="rotate(-18 29 24)" fill="#FDF9F3" />
          <ellipse cx="40" cy="21" rx="2.4" ry="1.3" transform="rotate(8 40 21)" fill="#FDF9F3" />
          <ellipse cx="51" cy="25" rx="2.4" ry="1.3" transform="rotate(22 51 25)" fill="#FDF9F3" />
          <ellipse cx="35" cy="29" rx="2.2" ry="1.2" transform="rotate(-8 35 29)" fill="#FDF9F3" />
          <ellipse cx="46" cy="30" rx="2.2" ry="1.2" transform="rotate(14 46 30)" fill="#FDF9F3" />

          {/* Crisp lettuce */}
          <path
            d="M11 38 Q17 33 23 38 T35 38 T47 38 T59 38 T69 38 L67 43 Q60 40 53 43 T39 43 T25 43 T13 43 Z"
            fill="#4B7F48"
            stroke="#24140D"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Tomato slice */}
          <rect
            x="14"
            y="41"
            width="52"
            height="6.5"
            rx="3.2"
            fill="#C8462B"
            stroke="#24140D"
            strokeWidth="2"
          />

          {/* Grilled patty */}
          <rect
            x="12"
            y="47"
            width="56"
            height="10"
            rx="5"
            fill="#56281B"
            stroke="#24140D"
            strokeWidth="2.2"
          />

          {/* Melted cheddar drape */}
          <path
            d="M15 47 H65 L57 56 L47 49 L38 58 L28 49 L19 54 Z"
            fill="#F3B728"
            stroke="#24140D"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Bottom bun */}
          <path
            d="M15 57 H65 V61 C65 65, 59 67, 54 67 H26 C21 67, 15 65, 15 61 Z"
            fill="#D07E32"
            stroke="#24140D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'pizza':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-[0_4px_7px_rgba(36,20,13,0.22)]" aria-hidden="true">
          {/* Crust rim */}
          <path
            d="M14 23 C28 11, 52 11, 66 23 L40 69 Z"
            fill="#D88A3E"
            stroke="#24140D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Sauce + mozzarella triangle */}
          <path
            d="M19 26 C31 17, 49 17, 61 26 L40 64 Z"
            fill="#F4C752"
            stroke="#24140D"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M23 28 C33 21, 47 21, 57 28"
            fill="none"
            stroke="#C24328"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Crust highlight */}
          <path
            d="M20 19 C32 13, 48 13, 60 19"
            fill="none"
            stroke="#F5CE93"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Pepperoni slices */}
          <circle cx="33" cy="33" r="5.5" fill="#B53822" stroke="#24140D" strokeWidth="1.8" />
          <circle cx="48" cy="35" r="5" fill="#B53822" stroke="#24140D" strokeWidth="1.8" />
          <circle cx="40" cy="49" r="4.8" fill="#B53822" stroke="#24140D" strokeWidth="1.8" />
          {/* Basil leaves */}
          <path d="M40 27 C44 24, 48 27, 44 31 C41 32, 39 29, 40 27 Z" fill="#467A45" stroke="#24140D" strokeWidth="1.5" />
          <path d="M31 44 C28 41, 32 37, 36 41 C37 44, 33 46, 31 44 Z" fill="#467A45" stroke="#24140D" strokeWidth="1.5" />
        </svg>
      );

    case 'fries':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-[0_4px_7px_rgba(36,20,13,0.22)]" aria-hidden="true">
          {/* Golden fries */}
          <rect x="21" y="16" width="7" height="28" rx="2" transform="rotate(-11 24 30)" fill="#F3C144" stroke="#24140D" strokeWidth="2" />
          <rect x="29" y="12" width="7" height="32" rx="2" transform="rotate(-4 32 28)" fill="#F7D05C" stroke="#24140D" strokeWidth="2" />
          <rect x="37" y="10" width="7" height="34" rx="2" fill="#EBB236" stroke="#24140D" strokeWidth="2" />
          <rect x="45" y="13" width="7" height="31" rx="2" transform="rotate(5 48 28)" fill="#F7D05C" stroke="#24140D" strokeWidth="2" />
          <rect x="52" y="18" width="7" height="26" rx="2" transform="rotate(12 55 31)" fill="#F3C144" stroke="#24140D" strokeWidth="2" />

          {/* Carton body */}
          <path
            d="M17 34 C28 41, 52 41, 63 34 L57 67 C56 69, 54 70, 51 70 H29 C26 70, 24 69, 23 67 Z"
            fill="#1D4273"
            stroke="#24140D"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Editorial cream stripes on carton */}
          <path d="M27 42 L30 66" stroke="#FDF9F3" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M40 43 L40 66" stroke="#FDF9F3" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M53 42 L50 66" stroke="#FDF9F3" strokeWidth="2.6" strokeLinecap="round" />
          {/* Seal medallion */}
          <circle cx="40" cy="54" r="6" fill="#FDF9F3" stroke="#24140D" strokeWidth="1.8" />
          <circle cx="40" cy="54" r="2.2" fill="#1D4273" />
        </svg>
      );

    case 'pasta':
      return (
        <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-[0_4px_7px_rgba(36,20,13,0.22)]" aria-hidden="true">
          {/* Fork handle + tines */}
          <path
            d="M55 12 L68 25 L63 30 L50 17 Z"
            fill="#D8CFC6"
            stroke="#24140D"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M52 24 L42 34 M55 27 L45 37 M49 21 L39 31" stroke="#B7AEA4" strokeWidth="2.2" strokeLinecap="round" />

          {/* Twirled golden pasta nest */}
          <ellipse cx="40" cy="46" rx="26" ry="18" fill="#EBB445" stroke="#24140D" strokeWidth="2.2" />
          <path
            d="M19 45 C24 34, 54 33, 60 44 C62 50, 51 58, 38 58 C27 58, 17 52, 19 45 Z"
            fill="#F6CA63"
            stroke="#24140D"
            strokeWidth="1.8"
          />
          <path
            d="M24 44 C31 38, 49 38, 55 45 M26 50 C34 45, 47 45, 53 50 M29 54 C36 51, 45 51, 50 54"
            fill="none"
            stroke="#BA7C1E"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Rich tomato ragù glaze */}
          <path
            d="M28 40 C34 34, 48 35, 51 42 C53 47, 43 50, 34 48 C28 47, 25 43, 28 40 Z"
            fill="#B93C24"
            stroke="#24140D"
            strokeWidth="1.8"
          />

          {/* Cherry tomato & fresh basil garnish */}
          <circle cx="34" cy="39" r="4.5" fill="#D94B2B" stroke="#24140D" strokeWidth="1.8" />
          <circle cx="32.5" cy="37.5" r="1.2" fill="#FFD3C2" />
          <path
            d="M44 35 C49 31, 55 34, 51 39 C47 41, 43 38, 44 35 Z"
            fill="#477C46"
            stroke="#24140D"
            strokeWidth="1.7"
          />
          {/* Parmigiano flecks */}
          <circle cx="42" cy="43" r="1.4" fill="#FDF9F3" />
          <circle cx="38" cy="46" r="1.3" fill="#FDF9F3" />
          <circle cx="46" cy="45" r="1.2" fill="#FDF9F3" />
        </svg>
      );
  }
}
