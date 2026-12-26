import { svg } from "../svg";

/**
 * Futa wordmark. Kept under the historical export name so existing consumers
 * continue to compile without churn.
 */
export const BitwardenLogoBeta = svg`
<svg viewBox="0 0 190 44" fill="none" xmlns="http://www.w3.org/2000/svg">
  <title>Futa</title>
  <rect x="2.5" y="4.5" width="35" height="35" rx="9.5" class="tw-stroke-marketing-logo" stroke-width="2.5"/>
  <path d="M20 11.5 30 16v8.4c0 5.7-3.8 10-10 12.1-6.2-2.1-10-6.4-10-12.1V16l10-4.5Z" class="tw-stroke-marketing-logo" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="m14.5 19 5.5 3 5.5-3M20 22v9.3" class="tw-stroke-marketing-logo" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="20" cy="22" r="1.9" class="tw-fill-marketing-logo"/>
  <text x="47" y="30" class="tw-fill-marketing-logo" font-family="'Space Grotesk', 'Segoe UI', sans-serif" font-size="28" font-weight="700" letter-spacing="-0.8">Futa</text>
  <rect x="112" y="11" width="1.5" height="22" rx="0.75" class="tw-fill-marketing-logo" fill-opacity="0.35"/>
  <text x="121" y="21" class="tw-fill-marketing-logo" font-family="'JetBrains Mono', 'Consolas', monospace" font-size="9.5" font-weight="600" letter-spacing="1.6">2FA</text>
  <text x="121" y="32.5" class="tw-fill-marketing-logo" font-family="'JetBrains Mono', 'Consolas', monospace" font-size="9.5" font-weight="500" letter-spacing="1.2" fill-opacity="0.75">VAULT</text>
</svg>
`;
