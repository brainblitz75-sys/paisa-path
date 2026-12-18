/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {ArrowUpRight, BookOpen, Check, Copy} from 'lucide-react';

const TIKTOK_HANDLE = '@paisapath';
const TIKTOK_URL = 'https://www.tiktok.com/@paisapath';
const HERO_IMAGE_PATH =
  '/src/assets/images/paisa_path_bookstore_editorial_1797563829084.jpg';

function TikTokIcon({className = 'w-4 h-4'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .595.042.88.126V9.4a6.33 6.33 0 0 0-.88-.062A6.34 6.34 0 0 0 3.15 15.7a6.34 6.34 0 0 0 10.86 4.43 6.28 6.28 0 0 0 1.81-4.44V8.81a8.26 8.26 0 0 0 4.77 1.51V6.87c-.34 0-.67-.06-1-.18Z" />
    </svg>
  );
}

export default function App() {
  const [imageFailed, setImageFailed] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(TIKTOK_HANDLE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#F6F6F3] text-[#161817]">
      <header className="w-full border-b border-[#E3E4DE]">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between gap-8">
          <span className="font-display text-2xl font-semibold tracking-tight text-[#161817] whitespace-nowrap shrink-0">
            Paisa Path
          </span>

          <a
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] rounded-lg border border-[#D4D6CE] bg-[#FFFFFF] text-sm font-medium text-[#161817] hover:border-[#1E4335] hover:text-[#1E4335] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4335]"
          >
            <TikTokIcon className="w-4 h-4 shrink-0" />
            <span>Contact Us</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </header>

      <main className="flex-1 flex items-center">
        <div className="max-w-6xl w-full mx-auto px-6 sm:px-10 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <section className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#5B605B]">
                Paisa Path Bookstore <span aria-hidden="true">·</span> Under Maintenance
              </p>

              <h1
                className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] leading-[1.08] font-semibold tracking-tight text-[#161817] mt-4"
                style={{textWrap: 'balance'}}
              >
                Our shelves are currently under maintenance.
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-[1.65] text-[#484C48] max-w-lg">
                We are organizing the Paisa Path book catalog and preparing our digital storefront.
                While the website is offline for updates, message us directly on TikTok for book
                requests, availability, and orders.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 min-h-[46px] rounded-lg bg-[#1E4335] text-sm font-medium text-[#FFFFFF] hover:bg-[#163328] active:scale-[0.99] transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4335]"
                >
                  <TikTokIcon className="w-4 h-4 shrink-0" />
                  <span>Contact Us on TikTok</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyHandle}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[46px] rounded-lg border border-[#D4D6CE] bg-transparent text-sm font-medium text-[#161817] hover:bg-[#ECECE7] active:scale-[0.99] transition-[background-color,transform] duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4335]"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#1E4335] shrink-0" aria-hidden="true" />
                      <span>Copied {TIKTOK_HANDLE}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#5B605B] shrink-0" aria-hidden="true" />
                      <span>Copy {TIKTOK_HANDLE}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-9 pt-6 border-t border-[#E3E4DE] flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-[#5B605B]">
                <span>Status: Webpage Under Maintenance</span>
                <span aria-hidden="true">·</span>
                <span>Direct Contact: TikTok ({TIKTOK_HANDLE})</span>
              </div>
            </section>

            <div className="lg:col-span-6 flex items-stretch">
              <div className="relative w-full aspect-[4/3] lg:aspect-auto lg:min-h-[460px] rounded-xl overflow-hidden bg-[#E5E6E1] border border-[#DCDDD7]">
                {!imageFailed ? (
                  <img
                    src={HERO_IMAGE_PATH}
                    alt="Curated stack of hardcover books on a dark slate table at Paisa Path bookstore"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#ECECE7] to-[#DFDFD8]">
                    <BookOpen className="w-10 h-10 text-[#1E4335] mb-3" aria-hidden="true" />
                    <p className="font-display text-xl font-semibold text-[#161817]">
                      Paisa Path
                    </p>
                    <p className="text-sm text-[#5B605B] mt-1">
                      Curated Editions · Storefront Under Maintenance
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
