import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { useSyncExternalStore } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Datum Precision | CNC Manufacturing" },
      {
        name: "description",
        content:
          "CNC machining, sheet metal, and assembly for aerospace, medical, and energy teams. Request a written manufacturing quote within 48 hours.",
      },
      { property: "og:title", content: "Datum Precision | CNC Manufacturing" },
      {
        property: "og:description",
        content:
          "CNC machining, sheet metal, and assembly for aerospace, medical, and energy teams. Request a written manufacturing quote within 48 hours.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "className": "lenis lenis-smooth", "lang": "en" }, body: {  } } },
  component: Index,
});

function Index() {
  const isMobile = useSyncExternalStore(subscribeMobile, () => matchMedia("(max-width: 767px)").matches, () => false);
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <div id="main">
        <div className="framer-q7DOx framer-YisZ2 framer-iI9P4 framer-fyJ5e framer-afBiC framer-pD6TH framer-y0o67p items-center flex-col flex-nowrap content-center justify-start [gap:0] [overflow:visible] [min-height:100vh]" style={{ width: "auto" }} data-layout-template="true">
          <div className="framer-1i0zvqw-container flex-none [order:-1000]">
            <div className="[min-width:1px] [min-height:1px]" style={{ width: "100%", height: "100%" }} />
          </div>
          <div className="framer-ilmwul-container flex-none [order:-999]">
            <div style={{ width: "1px", height: "1px", pointerEvents: "none" }} />
          </div>
          <ImportedNavNavWrap />
          <ImportedMobileNav />
          <a className="framer-1um6z33 framer-186p5ya items-center flex-none flex-row flex-nowrap gap-[8px] place-content-center [bottom:calc(calc(100%_-_min(var(--framer-viewport-height,100%),100%))_+_20px)] [box-shadow:0_0_0_1px_#ffffff38] [order:-996] [will-change:var(--framer-will-change-effect-override,transform)] [z-index:9]" href="https://framer.link/nLSm5w8" target="_blank">
            <div className="framer-ktntd8" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text" style={{ "--font-selector": "R0Y7TW9uYSBTYW5zLTYwMA==", "--framer-font-family": "\"Mona Sans\", \"Mona Sans Placeholder\", sans-serif", "--framer-font-weight": "600", "--framer-letter-spacing": "-0.01em", "--framer-text-color": "rgb(255, 255, 255)" } as CSSProperties} dir="auto">Use this free template ↗</p>
            </div>
          </a>
          <div className="framer-EDQNd framer-v7xZp framer-6MLhg framer-afBiC framer-LCBQM framer-YjIuJ framer-fyJ5e framer-NheE7 framer-KAT6q framer-pD6TH framer-n6NnA framer-4IdxW framer-7d70M framer-IGRDJ framer-72rtr7 items-center flex-col flex-nowrap content-center justify-start [gap:0] [overflow:var(--overflow-clip-fallback,clip)] [min-height:100vh]" style={{ width: "auto", display: "contents" }}>
            <ImportedDivHero />
            <ImportedDivIntro />
            <ImportedDivCapabilities />
            <ImportedDivIndustries />
            <ImportedDivMachinePark />
            <ImportedDivQuality />
            <ImportedDivProcess />
            <ImportedDivProjects />
            <ImportedDivTestimonials />
            <ImportedDivCareersBand />
            <ImportedDivNews />
            <ImportedDivFAQ />
            <ImportedDivRFQBand />
          </div>
          <div id="overlay" />
          <div className="framer-13c1trs grow" />
          <footer className="framer-63q2c1 items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0] [order:1007] [overflow:var(--overflow-clip-fallback,clip)]">
            <div className="framer-1gxwmbs items-center flex-none flex-col flex-nowrap max-w-[1360px] content-center justify-start [gap:0]" data-border="true">
              <div className="framer-1wwkta items-start flex-none flex-col flex-nowrap gap-[28px] max-w-[1360px] [place-content:flex-start]">
                <ImportedDivTitleBlock />
                <ImportedDivBottomBar />
                <div className="framer-pacwrt items-start flex-none flex-col flex-nowrap [gap:0] [place-content:flex-start]">
                  <div className="framer-yi3pyg items-start flex-none flex-col flex-nowrap [gap:0] [overflow:visible] [place-content:flex-start]" data-border="true">
                    <div className={isMobile ? "ssr-variant hidden-aa1kfw hidden-y0o67p hidden-9mmrb5" : "ssr-variant"}>
                      <div className="framer-1wsj2br" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                        <p className="framer-text" style={{ "--font-selector": "R0Y7TW9uYSBTYW5zLXZhcmlhYmxlLXJlZ3VsYXJWRj1JbmRuYUhRaUlEVXdNQ3dnSW5ka2RHZ2lJREV5TlE9PQ==", "--framer-font-family": "\"Mona Sans Variable\", \"Mona Sans Variable Placeholder\", sans-serif", "--framer-font-size": "389px", "--framer-font-variation-axes": "\"wght\" 500, \"wdth\" 125", "--framer-letter-spacing": "-0.04em", "--framer-line-height": "0.69em", "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto" data-site-import-responsive="1095">Datum</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
        <div id="template-overlay" />
      </div>
      <div className="justify-end [bottom:0] [z-index:calc(var(--infinity,2147480000))]" id="__framer-badge-container">
        <a className="framer-6jWyo framer-n0ccwk framer-bmpgw8 gap-[10px] [overflow:visible] will-change-transform [opacity:1]" style={{ pointerEvents: "auto", transform: "none" }} href="https://www.framer.com" rel="noopener" title="Create a free website with Framer, the website builder loved by startups, designers and agencies.">
          <div className="framer-13yxzio flex-none [inset:1px] [overflow:hidden] [will-change:var(--framer-will-change-override,transform)] [box-shadow:rgba(0,_0,_0,_0.17)_0px_0.602187px_1.56569px_-1.5px,_rgba(0,_0,_0,_0.14)_0px_2.28853px_5.95019px_-3px,_rgba(0,_0,_0,_0.02)_0px_10px_26px_-4.5px] [opacity:1]" style={{ backgroundColor: "rgb(255, 255, 255)", borderRadius: "10px" }} />
          <div className="framer-19yaanm items-center flex-none flex-row flex-nowrap gap-[10px] content-center justify-start [left:50%] [overflow:visible] [top:50%] [opacity:1]" style={{ transform: "translate(-50%, -50%)" }}>
            <div className="framer-1kflzx5 flex-none [overflow:visible] [opacity:1]">
              <div className="framer-hcsc7 framer-e50co aspect-[0.6/1] flex-none top-[-2px] [left:50%] [opacity:1]" style={{ "--1bd4d3i": "rgb(0, 0, 0)", "--otdjsv": "rgb(0, 0, 0)", transform: "translateX(-50%)" } as CSSProperties} />
            </div>
            <p style={{ position: "absolute", transform: "scale(0.001)" }}>Create a free website with Framer, the website builder loved by startups, designers and agencies.</p>
            <div className="framer-g7oZR framer-1um7t9d aspect-[9.7/1] flex-none [opacity:1]" style={{ "--1bd4d3i": "rgb(0, 0, 0)", "--otdjsv": "rgb(0, 0, 0)" } as CSSProperties} />
          </div>
          <div className="framer-j4ugry flex-none [inset:0px] [overflow:visible] [mask:linear-gradient(rgba(0,_0,_0,_0)_65%,_rgb(0,_0,_0)_100%)] [box-shadow:rgb(0,_0,_0)_0px_0px_0px_1px_inset] [opacity:0.06]" style={{ borderRadius: "11px" }} />
          <div className="framer-jnuwbw flex-none [inset:0px] [overflow:visible] [box-shadow:rgb(0,_0,_0)_0px_0px_0px_1px_inset] [opacity:0.04]" style={{ borderRadius: "11px" }} />
        </a>
      </div>
      <div className="[overflow:hidden] [bottom:0px] [left:0px] [z-index:0] [contain:strict]" style={{ position: "absolute", width: "0px", height: "0px" }} id="svg-templates" aria-hidden="true" />
      <div className="[left:0px] [top:0px] [z-index:20] [overflow:hidden] [border:1px_solid_rgba(238,_235,_228,_0.2)] [box-shadow:rgba(0,_0,_0,_0.45)_0px_24px_60px] [opacity:0]" style={{ position: "fixed", width: "380px", height: "255px", pointerEvents: "none", background: "rgb(21, 25, 27)", transformOrigin: "50% 50%", transform: "scale(0.9)" } as CSSProperties} aria-hidden="true">
        <img className="object-cover" style={{ width: "100%", height: "100%", display: "block" }} src="/site-assets/16390405956d40cb.webp" srcSet="/site-assets/1b72b05196ba2a7d.avif 512w, /site-assets/b079d5e0f2b1dbcb.avif 1024w, /site-assets/16390405956d40cb.webp 2016w" sizes="380px" alt="" />
      </div>
      <div className="[left:0px] [top:0px] [z-index:20] [overflow:hidden] [border:1px_solid_rgba(238,_235,_228,_0.2)] [box-shadow:rgba(0,_0,_0,_0.45)_0px_24px_60px] [opacity:0]" style={{ position: "fixed", width: "380px", height: "255px", pointerEvents: "none", background: "rgb(21, 25, 27)", transformOrigin: "50% 50%", transform: "scale(0.9)" } as CSSProperties} aria-hidden="true">
        <img className="object-cover" style={{ width: "100%", height: "100%", display: "block" }} src="/site-assets/59012a5152a367bb.webp" srcSet="/site-assets/ebc61901abee1fb7.avif 512w, /site-assets/fb7896eb866c42c9.avif 1024w, /site-assets/59012a5152a367bb.webp 2016w" sizes="380px" alt="" />
      </div>
      <div className="[left:0px] [top:0px] [z-index:20] [overflow:hidden] [border:1px_solid_rgba(238,_235,_228,_0.2)] [box-shadow:rgba(0,_0,_0,_0.45)_0px_24px_60px] [opacity:0]" style={{ position: "fixed", width: "380px", height: "255px", pointerEvents: "none", background: "rgb(21, 25, 27)", transformOrigin: "50% 50%", transform: "scale(0.9)" } as CSSProperties} aria-hidden="true">
        <img className="object-cover" style={{ width: "100%", height: "100%", display: "block" }} src="/site-assets/de012b10b8329dc7.webp" srcSet="/site-assets/2c3d441cf34aa2ca.avif 512w, /site-assets/a39400a6b02842e8.avif 1024w, /site-assets/de012b10b8329dc7.webp 2016w" sizes="380px" alt="" />
      </div>
      <div className="[left:0px] [top:0px] [z-index:20] [overflow:hidden] [border:1px_solid_rgba(238,_235,_228,_0.2)] [box-shadow:rgba(0,_0,_0,_0.45)_0px_24px_60px] [opacity:0]" style={{ position: "fixed", width: "380px", height: "255px", pointerEvents: "none", background: "rgb(21, 25, 27)", transformOrigin: "50% 50%", transform: "scale(0.9)" } as CSSProperties} aria-hidden="true">
        <img className="object-cover" style={{ width: "100%", height: "100%", display: "block" }} src="/site-assets/34c21328cb93167f.webp" srcSet="/site-assets/d2591d01f6da1235.avif 512w, /site-assets/c79ea8babe016cbc.avif 1024w, /site-assets/34c21328cb93167f.webp 2016w" sizes="380px" alt="" />
      </div>
      <div className="[left:0px] [top:0px] [z-index:20] [overflow:hidden] [border:1px_solid_rgba(238,_235,_228,_0.2)] [box-shadow:rgba(0,_0,_0,_0.45)_0px_24px_60px] [opacity:0]" style={{ position: "fixed", width: "380px", height: "255px", pointerEvents: "none", background: "rgb(21, 25, 27)", transformOrigin: "50% 50%", transform: "scale(0.9)" } as CSSProperties} aria-hidden="true">
        <img className="object-cover" style={{ width: "100%", height: "100%", display: "block" }} src="/site-assets/2218c0bd67d27af5.webp" srcSet="/site-assets/8f043ac1932ffef8.avif 512w, /site-assets/c65007aea4f4fc8e.avif 1024w, /site-assets/2218c0bd67d27af5.webp 2016w" sizes="380px" alt="" />
      </div>
      <div className="[left:0px] [top:0px] [z-index:20] [overflow:hidden] [border:1px_solid_rgba(238,_235,_228,_0.2)] [box-shadow:rgba(0,_0,_0,_0.45)_0px_24px_60px] [opacity:0]" style={{ position: "fixed", width: "380px", height: "255px", pointerEvents: "none", background: "rgb(21, 25, 27)", transformOrigin: "50% 50%", transform: "scale(0.9)" } as CSSProperties} aria-hidden="true">
        <img className="object-cover" style={{ width: "100%", height: "100%", display: "block" }} src="/site-assets/f3cdb903d0737597.avif" srcSet="/site-assets/950c5658657066bb.avif 512w, /site-assets/dd03d24d1ab22856.avif 1024w, /site-assets/f3cdb903d0737597.avif 2016w" sizes="380px" alt="" />
      </div>
    </>
  );
}

function ImportedNavNavWrap() {
  return (
    <nav className="framer-moda7u items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [order:-998] [right:0] [z-index:10]" data-border="true">
      <div className="framer-efn5em items-center flex-none flex-row flex-nowrap max-w-[1300px] content-center justify-between">
        <a className="framer-kwx2k framer-186p5ya items-center flex-none flex-row flex-nowrap gap-[10px] content-center justify-start" data-framer-page-link-current="true" href="/">
          <div className="framer-6l3wez flex-none">
            <div className="framer-ygwrxc flex-none" data-framer-name="Bar Mark" />
            <div className="framer-9qff9q flex-none" />
          </div>
          <div className="framer-kk81sy" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-1isv9sg" dir="auto">Datum</p>
          </div>
        </a>
        <div className="framer-etbbhe items-center flex-none flex-row flex-nowrap place-content-center">
          <a className="framer-biqn31 framer-186p5ya items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/capabilities">
            <div className="framer-1bv2ldl" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-hq4xj4" dir="auto">Capabilities</p>
            </div>
          </a>
          <a className="framer-1ga3y5t framer-186p5ya items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/industries">
            <div className="framer-bfk60e" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-hq4xj4" dir="auto">Industries</p>
            </div>
          </a>
          <a className="framer-14vd0m5 framer-186p5ya items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/equipment">
            <div className="framer-azzwr3" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-hq4xj4" dir="auto">Equipment</p>
            </div>
          </a>
          <a className="framer-1j28mge framer-186p5ya items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/quality">
            <div className="framer-1u83ouf" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-hq4xj4" dir="auto">Quality</p>
            </div>
          </a>
          <a className="framer-1hb8lz6 framer-186p5ya items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/projects">
            <div className="framer-i2a8wu" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-hq4xj4" dir="auto">Projects</p>
            </div>
          </a>
          <a className="framer-16io0iq framer-186p5ya items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/about">
            <div className="framer-1q30d8v" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-hq4xj4" dir="auto">About</p>
            </div>
          </a>
          <a className="framer-1rtx116 framer-186p5ya items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/careers">
            <div className="framer-1u8p82v" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-hq4xj4" dir="auto">Careers</p>
            </div>
          </a>
        </div>
        <div className="framer-6l1qga items-center flex-none flex-row flex-nowrap content-center justify-end">
          <div className="framer-1eb4ovp items-center flex-none flex-row flex-nowrap gap-[6px] content-center justify-start" data-framer-name="Language">
            <div className="framer-1jfr270 flex-none" data-framer-name="Globe" />
            <div className="framer-kon51g-container" {...({ name: "Locale Selector" } as any)}>
              <div className="framer-locale-picker">
                <label className="[clip:rect(0_0_0_0)] [clip-path:inset(50%)] [margin:-1px] [overflow:hidden]" htmlFor=":r5n:" id="bb-customSelect-IvPTW-label">Select Language</label>
                <div>
                  <span role="combobox" aria-autocomplete="list" aria-expanded="false" aria-owns="bb-customSelect-IvPTW-panel" aria-activedescendant="bb-customSelect-IvPTW-selectedOption" aria-labelledby="bb-customSelect-IvPTW-label" tabIndex={0}>
                    <span>English</span>
                  </span>
                  <select className="appearance-none [opacity:0]" id=":r5n:" autoComplete="off" tabIndex={-1} defaultValue="default">
                    <option value="default">English</option>
                    <option value="En2lDSYwQ">Español</option>
                  </select>
                  <div id="bb-customSelect-IvPTW-panel" role="listbox">
                    <div role="option" id="bb-customSelect-IvPTW-selectedOption">English</div>
                  </div>
                </div>
                <div className="input items-center justify-center [overflow:hidden] [gap:5px]" style={{ fontFamily: "\"Mona Sans Variable\", \"Mona Sans Variable Placeholder\", sans-serif", fontSize: "15px", fontStyle: "normal", fontWeight: "400", letterSpacing: "0em", lineHeight: "1.5em", "--framer-background-color": "rgba(0, 0, 0, 0)", "--framer-color": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", padding: "0px", borderRadius: "0px", borderWidth: "medium", borderStyle: "none", borderColor: "currentcolor", borderImage: "none", "--framer-focus-outline": "1px solid rgb(0, 153, 255)", "--framer-focus-outline-offset": "0px" } as CSSProperties}>
                  <div className="title flex-auto text-ellipsis [overflow:hidden]">English</div>
                  <div className="caret">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 12 12" width="12" height="12">
                      <path d="M 2 4.5 L 6 8.5 L 10 4.5" fill="none" stroke="rgb(153, 153, 153)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="framer-10yxunu-container flex-none">
            <button className="items-center justify-center [padding:0px] [margin:0px] [outline:none]" style={{ height: "40px", width: "40px", borderRadius: "0px", background: "rgba(0, 0, 0, 0)", border: "1px solid var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", display: "flex", cursor: "pointer", transition: "background 0.35s" } as CSSProperties} type="button" aria-label="Switch to dark mode">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              </svg>
            </button>
          </div>
          <div className="framer-uhxdb-container">
            <a className="framer-88byc framer-Emiik framer-1c9ggc7 framer-v-1c9ggc7 framer-1tyya8n items-center flex-row flex-nowrap gap-[14px] place-content-center [overflow:var(--overflow-clip-fallback,clip)] [box-shadow:none] [opacity:1]" style={{ "--border-bottom-width": "0px", "--border-color": "rgba(0, 0, 0, 0)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backdropFilter: "none", backgroundColor: "var(--token-c4292030-9fd4-42c4-ba03-e80ef7cad808)" } as CSSProperties} data-framer-name="Primary" href="/quote">
              <div className="framer-zkrehv flex-none [z-index:1] [opacity:0]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
              <div className="framer-c90kcw select-none [z-index:2] [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-19duuqa" dir="auto">Request a quote</p>
              </div>
              <div className="framer-zulm5s items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [z-index:2] [opacity:1]">
                <div className="framer-9f3ecb flex-none [opacity:1]" style={{ backgroundColor: "var(--token-4f569948-1841-4708-8bbf-ac3b1b0627aa)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
              </div>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}

function ImportedMobileNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-mobile-nav">
      <div className="site-mobile-nav__bar">
        <a className="site-mobile-nav__brand" href="/" aria-label="Datum home">
          <span className="site-mobile-nav__mark" aria-hidden="true" />
          <span>Datum</span>
        </a>
        <Button
          ref={menuButtonRef}
          type="button"
          variant="outline"
          size="sm"
          className="site-mobile-nav__toggle"
          aria-expanded={menuOpen}
          aria-controls="site-mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </Button>
      </div>
      {menuOpen && (
        <nav
          id="site-mobile-navigation"
          className="site-mobile-nav__drawer"
          aria-label="Main navigation"
        >
          <div className="site-mobile-nav__links">
            {[
              ["Capabilities", "/capabilities"],
              ["Industries", "/industries"],
              ["Equipment", "/equipment"],
              ["Quality", "/quality"],
              ["Projects", "/projects"],
              ["About", "/about"],
              ["Careers", "/careers"],
              ["News", "/news"],
              ["Contact", "/contact"],
            ].map(([label, href]) => (
              <a className="site-mobile-nav__link" href={href} key={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </div>
          <a className="site-mobile-nav__quote" href="/quote" onClick={closeMenu}>
            Request a quote <span aria-hidden="true">→</span>
          </a>
          <a className="site-mobile-nav__phone" href="tel:+18155550187">
            (815) 555-0187
          </a>
        </nav>
      )}
    </div>
  );
}

function ImportedDivHero() {
  return (
    <div className="framer-2g4n8j items-center flex-none flex-col flex-nowrap content-center justify-end [gap:0] [overflow:var(--overflow-clip-fallback,clip)]">
      <div className="framer-1kl4esn flex-none [opacity:1]" style={{ transform: "none", willChange: "transform" }}>
        <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
          <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1946" height="1096" sizes="(min-width: 1440px) 100vw, (min-width: 1200px) and (max-width: 1439.98px) 100vw, (min-width: 810px) and (max-width: 1199.98px) 100vw, (max-width: 809.98px) 100vw" srcSet="/site-assets/6b24064b66a7cecb.avif 512w, /site-assets/c8dbded47d6889c6.avif 1024w, /site-assets/4d7c112756067cc1.avif 1946w" src="/site-assets/4d7c112756067cc1.avif" alt="A long aisle of CNC machining centers in morning light at Datum Precision" />
        </div>
      </div>
      <div className="framer-13jb2jy-container flex-none [opacity:1]" style={{ transform: "none", willChange: "transform" }} {...({ name: "Hero Video" } as any)}>
        <video className="object-cover [object-position:50%_50%]" style={{ cursor: "auto", width: "100%", height: "100%", borderRadius: "0px", display: "block", backgroundColor: "rgba(0, 0, 0, 0)" }} src="/site-assets/58e379947e9a9f9e.mp4" loop preload="auto" poster="/site-assets/4d7c112756067cc1.avif" muted playsInline autoPlay />
      </div>
      <div className="framer-1kleiqs flex-none [z-index:1]" />
      <div className="framer-6ktsba flex-none [z-index:1]" />
      <div className="framer-3ib6wq flex-none [z-index:2]" data-border="true" />
      <div className="framer-al4dhl flex-none right-[28px] [z-index:2]" data-border="true" />
      <div className="framer-1rm9n3k bottom-[28px] flex-none [z-index:2]" data-border="true" />
      <div className="framer-1u1i9ba bottom-[28px] flex-none right-[28px] [z-index:2]" data-border="true" />
      <div className="framer-wdmif items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0] [z-index:2]">
        <div className="framer-1breia5 items-start flex-none flex-col flex-nowrap max-w-[1300px] [place-content:flex-start]">
          <div className="framer-1gfeqqp items-start flex-none flex-col flex-nowrap gap-[24px] [place-content:flex-start]">
            <div className="framer-utx8ll max-w-[1080px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <h1 className="framer-text framer-styles-preset-9yej0m" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto"><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>Machined</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>parts</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>that</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>fit</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>the</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>first</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>time.</span></h1>
            </div>
          </div>
          <div className="framer-p6o14n items-start flex-none flex-col flex-nowrap [place-content:flex-start] [opacity:1]" style={{ transform: "none", willChange: "transform" }}>
            <div className="ssr-variant">
              <div className="framer-103zkmr max-w-[560px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-10phdwi" style={{ "--framer-text-color": "rgba(238, 235, 228, 0.82)" } as CSSProperties} dir="auto" data-site-import-responsive="89">CNC machining, sheet metal and assembly for aerospace, medical and energy teams. Send a drawing and get a written quote within 48 hours.</p>
              </div>
            </div>
            <div className="framer-frsd2o items-center content-center justify-start">
              <div className="framer-szoc58-container flex-none">
                <a className="framer-88byc framer-Emiik framer-1c9ggc7 framer-v-1pu85rd framer-1tyya8n items-center flex-row flex-nowrap gap-[14px] place-content-center [overflow:var(--overflow-clip-fallback,clip)] [box-shadow:none] [opacity:1]" style={{ "--border-bottom-width": "0px", "--border-color": "rgba(0, 0, 0, 0)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backdropFilter: "none", backgroundColor: "rgb(238, 235, 228)" } as CSSProperties} href="/quote">
                  <div className="framer-zkrehv flex-none [z-index:1] [opacity:0]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
                  <div className="framer-c90kcw select-none [z-index:2] [opacity:1]" style={{ "--extracted-r6o4lv": "rgb(21, 25, 27)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-19duuqa" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, rgb(21, 25, 27))" } as CSSProperties} dir="auto">Request a quote</p>
                  </div>
                  <div className="framer-zulm5s items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [z-index:2] [opacity:1]">
                    <div className="framer-9f3ecb flex-none [opacity:1]" style={{ backgroundColor: "rgb(21, 25, 27)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                  </div>
                </a>
              </div>
              <div className="framer-1iitca1-container flex-none">
                <a className="framer-88byc framer-Emiik framer-1c9ggc7 framer-v-1bwsvsr framer-1tyya8n items-center flex-row flex-nowrap gap-[14px] place-content-center [overflow:var(--overflow-clip-fallback,clip)] [box-shadow:none] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "rgba(238, 235, 228, 0.4)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backdropFilter: "blur(10px)", backgroundColor: "rgba(238, 235, 228, 0.12)" } as CSSProperties} data-border="true" href="/capabilities">
                  <div className="framer-zkrehv flex-none [z-index:1] [opacity:0]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
                  <div className="framer-c90kcw select-none [z-index:2] [opacity:1]" style={{ "--extracted-r6o4lv": "rgb(238, 235, 228)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-19duuqa" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, rgb(238, 235, 228))" } as CSSProperties} dir="auto">See capabilities</p>
                  </div>
                  <div className="framer-zulm5s items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [z-index:2] [opacity:1]">
                    <div className="framer-9f3ecb flex-none [opacity:1]" style={{ backgroundColor: "rgb(238, 235, 228)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div className="framer-nk223z items-start [place-content:flex-start] [opacity:1]" style={{ transform: "none", willChange: "transform" }} data-border="true">
            <div className="framer-17cklm0 items-start flex-[1_0_0] flex-col flex-nowrap gap-[6px] [place-content:flex-start]">
              <div className="framer-nl2ijs" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Rockford, Illinois</p>
              </div>
              <div className="framer-19jwwv8" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Since 1987</p>
              </div>
            </div>
            <div className="framer-1j0r3w4 items-start flex-[1_0_0] flex-col flex-nowrap gap-[6px] [place-content:flex-start]" data-border="true">
              <div className="framer-1t4p2px" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Machines</p>
              </div>
              <div className="framer-whcjd" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">31 on the floor</p>
              </div>
            </div>
            <div className="framer-1neo6gj items-start flex-[1_0_0] flex-col flex-nowrap gap-[6px] [place-content:flex-start]" data-border="true">
              <div className="framer-lnvr9i" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Tolerance</p>
              </div>
              <div className="framer-1a42ia7" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">±0.0002 in</p>
              </div>
            </div>
            <div className="framer-1lzbb0h items-start flex-[1_0_0] flex-col flex-nowrap gap-[6px] [place-content:flex-start]" data-border="true">
              <div className="framer-qgka53" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Certified</p>
              </div>
              <div className="framer-x2hzz8" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">AS9100D · ISO 9001</p>
              </div>
            </div>
            <div className="framer-2cv1cb items-start flex-[1_0_0] flex-col flex-nowrap gap-[6px] [place-content:flex-start]" data-border="true">
              <div className="framer-giexrf" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Quotes</p>
              </div>
              <div className="framer-z6mlwk" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Within 48 h</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivIntro() {
  return (
    <div className="framer-12a6f48 items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0]">
      <div className="framer-1qa0nro items-center flex-none flex-col flex-nowrap max-w-[1360px] content-center justify-start [gap:0]" data-border="true">
        <div className="framer-1spvna7 items-start flex-none flex-col flex-nowrap gap-[80px] max-w-[1300px] [place-content:flex-start]">
          <div className="framer-nzdx5u items-start [place-content:flex-start]">
            <div className="framer-1v5pjwv items-start flex-none flex-col flex-nowrap gap-[14px] [place-content:flex-start]">
              <div className="ssr-variant">
                <div className="framer-9xg8ii flex-none [overflow:var(--overflow-clip-fallback,clip)] [will-change:var(--framer-will-change-filter-override,filter)]">
                  <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                    <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1460" height="1946" sizes="360px" srcSet="/site-assets/560fd5d01df11076.avif 768w, /site-assets/6e748ee0391c9461.avif 1460w" src="/site-assets/6e748ee0391c9461.avif" alt="A 1980s manual knee mill standing in a corner of the sunlit shop" />
                  </div>
                </div>
              </div>
              <div className="framer-1e7pwct" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Walt’s first manual mill, bought in 1987. It still runs.</p>
              </div>
            </div>
            <div className="framer-1cey755 items-start gap-[28px] [place-content:flex-start]">
              <div className="framer-e71bg7 max-w-[940px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto"><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>A</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>second-generation</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>machine</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>shop</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>with</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>31</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>machines,</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>two</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>shifts</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>and</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>one</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>rule:</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>the</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>part</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>matches</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>the</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>drawing.</span></h2>
              </div>
              <div className="framer-npqhik max-w-[640px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-bem8xy" dir="auto">Walt Brenner opened Datum in a rented bay in 1987 with two manual mills. Today his daughter Karen runs a 52,000 sq ft shop that makes flight hardware, surgical instrument parts and hydrogen valve bodies, still measured on a granite table before they ship.</p>
              </div>
              <a className="framer-1n82y6b framer-lux5qc items-center flex-none flex-row flex-nowrap gap-[10px] content-center justify-start [will-change:var(--framer-will-change-effect-override,transform)]" href="/about">
                <div className="framer-14xpi0e select-none" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-1tzmh1v" style={{ "--framer-text-color": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)" } as CSSProperties} dir="auto">About the shop</p>
                </div>
                <div className="framer-1hbd32s flex-none" data-framer-name="Glyph" />
              </a>
            </div>
          </div>
          <div className="framer-iumb5k flex-none justify-center [gap:0] will-change-transform opacity-[0.999117]" style={{ transform: "none" }} data-border="true">
            <div className="ssr-variant">
              <div className="framer-1w7gde4 items-start flex-none flex-col flex-nowrap gap-[14px] [place-content:flex-start] [place-self:start]">
                <div className="framer-8e9ak9" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-8pigm5" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto">
                    <span style={{ whiteSpace: "nowrap" }}>
                      <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>3</span>
                      <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>1</span>
                    </span>
                  </p>
                </div>
                <div className="framer-wtl9cr" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-djmrnw" dir="auto">machines on the floor, 3 to 5-axis</p>
                </div>
              </div>
            </div>
            <div className="framer-t6gi3i items-start flex-none flex-col flex-nowrap gap-[14px] [place-content:flex-start] [place-self:start]" data-border="true">
              <div className="framer-1oz0nkw" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-8pigm5" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto">
                  <span style={{ whiteSpace: "nowrap" }}>
                    <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>±</span>
                    <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>0</span>
                    <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>.</span>
                    <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>0</span>
                    <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>0</span>
                    <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>0</span>
                    <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>2</span>
                  </span>
                </p>
              </div>
              <div className="framer-e9bcxg" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" dir="auto">inch, the tightest tolerance we hold</p>
              </div>
            </div>
            <div className="framer-1rz763m items-start flex-none flex-col flex-nowrap gap-[14px] [place-content:flex-start] [place-self:start]" data-border="true">
              <div className="framer-87esuo" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-8pigm5" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto"><span style={{ whiteSpace: "nowrap" }}><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>4</span><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>8</span></span> <span style={{ whiteSpace: "nowrap" }}><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>h</span></span></p>
              </div>
              <div className="framer-1seay3z" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" dir="auto">from drawing to written quote</p>
              </div>
            </div>
            <div className="framer-1j32lj9 items-start flex-none flex-col flex-nowrap gap-[14px] [place-content:flex-start] [place-self:start]" data-border="true">
              <div className="framer-fsbnv9" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-8pigm5" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto">
                  <span style={{ whiteSpace: "nowrap" }}>
                    <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>9</span>
                    <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>8</span>
                    <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>.</span>
                    <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>7</span>
                    <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>%</span>
                  </span>
                </p>
              </div>
              <div className="framer-eizt9h" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" dir="auto">on-time delivery, last 12 months</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivCapabilities() {
  return (
    <div className="framer-sjuwna items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0]">
      <div className="framer-1xls9b0 items-center flex-none flex-col flex-nowrap max-w-[1360px] content-center justify-start [gap:0]" data-border="true">
        <div className="framer-1fpvevi items-start flex-none flex-col flex-nowrap gap-[56px] max-w-[1300px] [place-content:flex-start]">
          <div className="framer-1ftxbso">
            <div className="framer-1wwcgyr items-start gap-[22px] [place-content:flex-start]">
              <div className="framer-1utwmxq max-w-[900px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto"><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>Six</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>ways</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>we</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>turn</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>a</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>drawing</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>into</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>a</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>part</span></h2>
              </div>
            </div>
            <div className="framer-13jr49k-container flex-none">
              <a className="framer-88byc framer-Emiik framer-1c9ggc7 framer-v-1krexx8 framer-1tyya8n items-center flex-row flex-nowrap gap-[14px] place-content-center [overflow:var(--overflow-clip-fallback,clip)] [box-shadow:none] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backdropFilter: "none", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties} data-border="true" href="/capabilities">
                <div className="framer-zkrehv flex-none [z-index:1] [opacity:0]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
                <div className="framer-c90kcw select-none [z-index:2] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-19duuqa" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4))" } as CSSProperties} dir="auto">All capabilities</p>
                </div>
                <div className="framer-zulm5s items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [z-index:2] [opacity:1]">
                  <div className="framer-9f3ecb flex-none [opacity:1]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                </div>
              </a>
            </div>
          </div>
          <div className="framer-12zhhg5-container flex-none will-change-transform [opacity:0]" style={{ transform: "translateY(22px)" }} {...({ name: "Explorer" } as any)}>
            <div className="framer-JO1NU framer-LCBQM framer-4IdxW framer-fyJ5e framer-afBiC framer-7d70M framer-79xp5n items-start flex-row flex-nowrap gap-[72px] [place-content:flex-start] [opacity:1]" style={{ backgroundColor: "rgba(0, 0, 0, 0)", width: "100%" }} {...({ name: "Explorer" } as any)}>
              <div className="framer-mesgba items-start flex-[1_0_0] flex-col flex-nowrap [gap:0] [place-content:flex-start] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5b0a3aea-f48c-4a98-87fd-fcc9ae7fb4e8)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px" } as CSSProperties} data-border="true">
                <a className="framer-ji4ojq framer-dee5ni items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start [opacity:1]" style={{ "--border-bottom-width": "0px", "--border-color": "var(--token-5b0a3aea-f48c-4a98-87fd-fcc9ae7fb4e8)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "1px" } as CSSProperties} data-border="true" href="/capabilities/cnc-milling">
                  <div className="framer-fcicir [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-36c24a1b-14a2-49f6-941b-aa570d186f17)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-36c24a1b-14a2-49f6-941b-aa570d186f17))" } as CSSProperties} dir="auto">01</p>
                  </div>
                  <div className="framer-1aqzes0 [opacity:1]" style={{ "--extracted-a0htzi": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <h3 className="framer-text framer-styles-preset-kk9x46" style={{ "--framer-text-color": "var(--extracted-a0htzi, var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4))" } as CSSProperties} dir="auto">CNC milling</h3>
                  </div>
                  <div className="framer-95w1uk flex-none [opacity:1]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                </a>
                <a className="framer-ppcjzt framer-dee5ni items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start [opacity:1]" style={{ "--border-bottom-width": "0px", "--border-color": "var(--token-5b0a3aea-f48c-4a98-87fd-fcc9ae7fb4e8)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "1px" } as CSSProperties} data-border="true" href="/capabilities/cnc-turning">
                  <div className="framer-toacdg [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">02</p>
                  </div>
                  <div className="framer-s67m4c [opacity:1]" style={{ "--extracted-a0htzi": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <h3 className="framer-text framer-styles-preset-kk9x46" style={{ "--framer-text-color": "var(--extracted-a0htzi, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">CNC turning</h3>
                  </div>
                  <div className="framer-b4ts5o flex-none [opacity:0]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                </a>
                <a className="framer-ae8vys framer-dee5ni items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start [opacity:1]" style={{ "--border-bottom-width": "0px", "--border-color": "var(--token-5b0a3aea-f48c-4a98-87fd-fcc9ae7fb4e8)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "1px" } as CSSProperties} data-border="true" href="/capabilities/sheet-metal">
                  <div className="framer-1to6j7v [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">03</p>
                  </div>
                  <div className="framer-maxgxy [opacity:1]" style={{ "--extracted-a0htzi": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <h3 className="framer-text framer-styles-preset-kk9x46" style={{ "--framer-text-color": "var(--extracted-a0htzi, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">Sheet metal</h3>
                  </div>
                  <div className="framer-vyp9ji flex-none [opacity:0]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                </a>
                <a className="framer-jv41im framer-dee5ni items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start [opacity:1]" style={{ "--border-bottom-width": "0px", "--border-color": "var(--token-5b0a3aea-f48c-4a98-87fd-fcc9ae7fb4e8)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "1px" } as CSSProperties} data-border="true" href="/capabilities/welding-fabrication">
                  <div className="framer-19vxvee [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">04</p>
                  </div>
                  <div className="framer-vzg5af [opacity:1]" style={{ "--extracted-a0htzi": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <h3 className="framer-text framer-styles-preset-kk9x46" style={{ "--framer-text-color": "var(--extracted-a0htzi, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">Welding and fabrication</h3>
                  </div>
                  <div className="framer-15t6cnh flex-none [opacity:0]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                </a>
                <a className="framer-1om6ojx framer-dee5ni items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start [opacity:1]" style={{ "--border-bottom-width": "0px", "--border-color": "var(--token-5b0a3aea-f48c-4a98-87fd-fcc9ae7fb4e8)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "1px" } as CSSProperties} data-border="true" href="/capabilities/assembly">
                  <div className="framer-l5lzqj [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">05</p>
                  </div>
                  <div className="framer-1e86zob [opacity:1]" style={{ "--extracted-a0htzi": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <h3 className="framer-text framer-styles-preset-kk9x46" style={{ "--framer-text-color": "var(--extracted-a0htzi, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">Assembly</h3>
                  </div>
                  <div className="framer-ky1ha7 flex-none [opacity:0]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                </a>
                <a className="framer-yd1wmi framer-dee5ni items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start [opacity:1]" style={{ "--border-bottom-width": "0px", "--border-color": "var(--token-5b0a3aea-f48c-4a98-87fd-fcc9ae7fb4e8)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "1px" } as CSSProperties} data-border="true" href="/capabilities/finishing">
                  <div className="framer-xig75q [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">06</p>
                  </div>
                  <div className="framer-ah0a33 [opacity:1]" style={{ "--extracted-a0htzi": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <h3 className="framer-text framer-styles-preset-kk9x46" style={{ "--framer-text-color": "var(--extracted-a0htzi, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">Finishing</h3>
                  </div>
                  <div className="framer-1azl90z flex-none [opacity:0]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                </a>
              </div>
              <div className="framer-1vsj422 items-start flex-none flex-col flex-nowrap gap-[28px] [place-content:flex-start] [opacity:1]">
                <div className="framer-iz63tn flex-none [overflow:var(--overflow-clip-fallback,clip)] [opacity:1]" style={{ backgroundColor: "var(--token-e6a7570d-afef-4b04-928e-a58eba3b9828)" }}>
                  <div className="framer-omfgam flex-none [opacity:1]">
                    <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                      <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="600px" srcSet="/site-assets/44c903ccfd2ae4ba.avif 512w, /site-assets/328d451a504ebe46.avif 1024w, /site-assets/9e0b02639f71ba53.avif 1916w" src="/site-assets/9e0b02639f71ba53.avif" alt="A 5-axis machining center milling an aluminum part" />
                    </div>
                  </div>
                  <div className="framer-v99qpe flex-none [opacity:0]">
                    <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                      <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="600px" srcSet="/site-assets/ce1fd47ef29f6307.avif 512w, /site-assets/52cfcea33eb5230d.avif 1024w, /site-assets/cd7e19f41f48c939.avif 1916w" src="/site-assets/cd7e19f41f48c939.avif" alt="A CNC lathe with a freshly turned stainless steel shaft" />
                    </div>
                  </div>
                  <div className="framer-1wdqkcs flex-none [opacity:0]">
                    <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                      <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="600px" srcSet="/site-assets/dd2af3abdfcd552d.avif 512w, /site-assets/d9430d463ccf854f.avif 1024w, /site-assets/410742c36cee687b.avif 1916w" src="/site-assets/410742c36cee687b.avif" alt="Laser-cut and bent sheet metal parts" />
                    </div>
                  </div>
                  <div className="framer-1l6pitx flex-none [opacity:0]">
                    <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                      <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="600px" srcSet="/site-assets/22f1bf8e93334365.avif 512w, /site-assets/3280cc2a06b36058.avif 1024w, /site-assets/2eb96f7b67cc68d9.avif 1916w" src="/site-assets/2eb96f7b67cc68d9.avif" alt="A welded stainless steel frame on a welding table" />
                    </div>
                  </div>
                  <div className="framer-1wx1qox flex-none [opacity:0]">
                    <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                      <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="600px" srcSet="/site-assets/9754c3bdccb5a25f.webp 512w, /site-assets/b5cdda7db7b74c02.avif 1024w, /site-assets/a03c243c1f4551b4.avif 1916w" src="/site-assets/a03c243c1f4551b4.avif" alt="Machined assemblies in the sunlit assembly area" />
                    </div>
                  </div>
                  <div className="framer-1s87y4z flex-none [opacity:0]">
                    <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                      <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="600px" srcSet="/site-assets/cb6aee5e6581d10a.avif 512w, /site-assets/62919dd90c8c4652.avif 1024w, /site-assets/62159dc3024559c6.avif 1916w" src="/site-assets/62159dc3024559c6.avif" alt="Anodized aluminum parts on racks in the finishing room" />
                    </div>
                  </div>
                </div>
                <div className="framer-j5e4pl [opacity:1]">
                  <div className="framer-14o2d58 [opacity:1]">
                    <div className="framer-1h05sge [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                      <p className="framer-text framer-styles-preset-bem8xy" dir="auto">3, 4 and 5-axis milling for housings, brackets and manifolds, from one prototype to production runs.</p>
                    </div>
                    <div className="framer-1rgcjyd [opacity:1]" style={{ "--border-bottom-width": "0px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "1px" } as CSSProperties} data-border="true">
                      <div className="framer-1psz573 [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px" } as CSSProperties} data-border="true">
                        <div className="framer-am41we [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Tolerance</p>
                        </div>
                        <div className="framer-1w0exdi [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-alignment": "right" } as CSSProperties} dir="auto">±0.0002 in (0.005 mm)</p>
                        </div>
                      </div>
                      <div className="framer-1uv6us5 [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px" } as CSSProperties} data-border="true">
                        <div className="framer-10g7qc2 [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Materials</p>
                        </div>
                        <div className="framer-qvxqtq [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-alignment": "right" } as CSSProperties} dir="auto">Aluminum, stainless, titanium, Inconel, plastics</p>
                        </div>
                      </div>
                      <div className="framer-bxrf0c [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px" } as CSSProperties} data-border="true">
                        <div className="framer-1y88wc3 [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Quantities</p>
                        </div>
                        <div className="framer-of0yis [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-alignment": "right" } as CSSProperties} dir="auto">1 to 5,000 pcs</p>
                        </div>
                      </div>
                      <div className="framer-nxtf67 [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px" } as CSSProperties} data-border="true">
                        <div className="framer-14151gq [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Lead time</p>
                        </div>
                        <div className="framer-vfwib0 [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-alignment": "right" } as CSSProperties} dir="auto">2 to 4 weeks</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivIndustries() {
  return (
    <div className="framer-1jm36iz items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0]">
      <div className="framer-q0vlii items-center flex-none flex-col flex-nowrap max-w-[1360px] content-center justify-start [gap:0]" data-border="true">
        <div className="framer-fb6uvj items-start flex-none flex-col flex-nowrap gap-[56px] max-w-[1300px] [place-content:flex-start]">
          <div className="framer-1mbmex6">
            <div className="framer-lz5e2k items-start gap-[22px] [place-content:flex-start]">
              <div className="framer-jf0g40 max-w-[900px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto"><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>Parts</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>for</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>industries</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>where</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>a</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>bad</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>part</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>costs</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>more</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>than</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>a</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>good</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>one</span></h2>
              </div>
            </div>
            <div className="framer-bsxubx-container flex-none">
              <a className="framer-88byc framer-Emiik framer-1c9ggc7 framer-v-1krexx8 framer-1tyya8n items-center flex-row flex-nowrap gap-[14px] place-content-center [overflow:var(--overflow-clip-fallback,clip)] [box-shadow:none] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backdropFilter: "none", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties} data-border="true" href="/industries">
                <div className="framer-zkrehv flex-none [z-index:1] [opacity:0]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
                <div className="framer-c90kcw select-none [z-index:2] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-19duuqa" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4))" } as CSSProperties} dir="auto">All industries</p>
                </div>
                <div className="framer-zulm5s items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [z-index:2] [opacity:1]">
                  <div className="framer-9f3ecb flex-none [opacity:1]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                </div>
              </a>
            </div>
          </div>
          <div className="framer-1ar04sa flex-none justify-center">
            <div className="ssr-variant">
              <a className="framer-t60fwu framer-lux5qc items-start flex-none flex-col flex-nowrap gap-[8px] content-start justify-end [overflow:var(--overflow-clip-fallback,clip)] [place-self:start] [opacity:1]" style={{ willChange: "transform", transform: "none" }} href="/industries/aerospace" {...({ as: "a" } as any)}>
                <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                  <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max((min(min(100vw - 80px, 1360px) - 60px, 1300px) - 32px) / 3, 260px)" srcSet="/site-assets/8e01bf3d2adca862.avif 512w, /site-assets/52d74e9d0163d736.avif 1024w, /site-assets/1b3c503dd4e58652.avif 1916w" src="/site-assets/1b3c503dd4e58652.avif" alt="Aerospace parts" />
                </div>
                <div className="framer-1yqig0v flex-none [z-index:1]" />
                <div className="framer-i6n73e flex-none [opacity:0] [will-change:var(--framer-will-change-effect-override,transform)] [z-index:1]" />
                <div className="framer-16jpxtp items-start flex-none flex-col flex-nowrap gap-[8px] [place-content:flex-start] [z-index:2]">
                  <div className="framer-hudyy8" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <h3 className="framer-text framer-styles-preset-kk9x46" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Aerospace</h3>
                  </div>
                  <div className="framer-z4eryo [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "rgba(238, 235, 228, 0.78)" } as CSSProperties} dir="auto">Structural and system parts for aircraft, engines and ground support, built under AS9100D.</p>
                  </div>
                </div>
              </a>
            </div>
            <div className="ssr-variant">
              <a className="framer-t60fwu framer-lux5qc items-start flex-none flex-col flex-nowrap gap-[8px] content-start justify-end [overflow:var(--overflow-clip-fallback,clip)] [place-self:start] [opacity:1]" style={{ willChange: "transform", transform: "none" }} href="/industries/medical" {...({ as: "a" } as any)}>
                <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                  <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max((min(min(100vw - 80px, 1360px) - 60px, 1300px) - 32px) / 3, 260px)" srcSet="/site-assets/fd38b8c73d05cd0d.avif 512w, /site-assets/5c7b5fe002be23d3.avif 1024w, /site-assets/3890334b3b15a3d2.avif 1916w" src="/site-assets/3890334b3b15a3d2.avif" alt="Medical devices parts" />
                </div>
                <div className="framer-1yqig0v flex-none [z-index:1]" />
                <div className="framer-i6n73e flex-none [opacity:0] [will-change:var(--framer-will-change-effect-override,transform)] [z-index:1]" />
                <div className="framer-16jpxtp items-start flex-none flex-col flex-nowrap gap-[8px] [place-content:flex-start] [z-index:2]">
                  <div className="framer-hudyy8" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <h3 className="framer-text framer-styles-preset-kk9x46" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Medical devices</h3>
                  </div>
                  <div className="framer-z4eryo [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "rgba(238, 235, 228, 0.78)" } as CSSProperties} dir="auto">Small, precise parts in titanium, stainless and PEEK for instrument and device makers.</p>
                  </div>
                </div>
              </a>
            </div>
            <div className="ssr-variant">
              <a className="framer-t60fwu framer-lux5qc items-start flex-none flex-col flex-nowrap gap-[8px] content-start justify-end [overflow:var(--overflow-clip-fallback,clip)] [place-self:start] [opacity:1]" style={{ willChange: "transform", transform: "none" }} href="/industries/energy" {...({ as: "a" } as any)}>
                <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                  <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max((min(min(100vw - 80px, 1360px) - 60px, 1300px) - 32px) / 3, 260px)" srcSet="/site-assets/1051898fe0a4fbf4.avif 512w, /site-assets/5b2296977f6c5eee.avif 1024w, /site-assets/d9e6c5e8bdcacf7c.avif 1916w" src="/site-assets/d9e6c5e8bdcacf7c.avif" alt="Energy parts" />
                </div>
                <div className="framer-1yqig0v flex-none [z-index:1]" />
                <div className="framer-i6n73e flex-none [opacity:0] [will-change:var(--framer-will-change-effect-override,transform)] [z-index:1]" />
                <div className="framer-16jpxtp items-start flex-none flex-col flex-nowrap gap-[8px] [place-content:flex-start] [z-index:2]">
                  <div className="framer-hudyy8" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <h3 className="framer-text framer-styles-preset-kk9x46" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Energy</h3>
                  </div>
                  <div className="framer-z4eryo [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "rgba(238, 235, 228, 0.78)" } as CSSProperties} dir="auto">Valve bodies, flanges and pump parts for hydrogen, oil and gas and power generation.</p>
                  </div>
                </div>
              </a>
            </div>
            <div className="ssr-variant">
              <a className="framer-t60fwu framer-lux5qc items-start flex-none flex-col flex-nowrap gap-[8px] content-start justify-end [overflow:var(--overflow-clip-fallback,clip)] [place-self:start] [opacity:1]" style={{ willChange: "transform", transform: "none" }} href="/industries/robotics" {...({ as: "a" } as any)}>
                <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                  <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max((min(min(100vw - 80px, 1360px) - 60px, 1300px) - 32px) / 3, 260px)" srcSet="/site-assets/a7d622c4e9bb0ef8.avif 512w, /site-assets/06bfc4ed61171f1d.avif 1024w, /site-assets/3d9d53e5c1fd7a53.avif 1916w" src="/site-assets/3d9d53e5c1fd7a53.avif" alt="Robotics and automation parts" />
                </div>
                <div className="framer-1yqig0v flex-none [z-index:1]" />
                <div className="framer-i6n73e flex-none [opacity:0] [will-change:var(--framer-will-change-effect-override,transform)] [z-index:1]" />
                <div className="framer-16jpxtp items-start flex-none flex-col flex-nowrap gap-[8px] [place-content:flex-start] [z-index:2]">
                  <div className="framer-hudyy8" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <h3 className="framer-text framer-styles-preset-kk9x46" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Robotics and automation</h3>
                  </div>
                  <div className="framer-z4eryo [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "rgba(238, 235, 228, 0.78)" } as CSSProperties} dir="auto">Joint housings, end effectors and frames for robot and automation builders, from prototype to volume.</p>
                  </div>
                </div>
              </a>
            </div>
            <div className="ssr-variant">
              <a className="framer-t60fwu framer-lux5qc items-start flex-none flex-col flex-nowrap gap-[8px] content-start justify-end [overflow:var(--overflow-clip-fallback,clip)] [place-self:start] [opacity:1]" style={{ willChange: "transform", transform: "none" }} href="/industries/semiconductor" {...({ as: "a" } as any)}>
                <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                  <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max((min(min(100vw - 80px, 1360px) - 60px, 1300px) - 32px) / 3, 260px)" srcSet="/site-assets/06835bab8a085003.avif 512w, /site-assets/332a624e4ae321c7.avif 1024w, /site-assets/c389b2067f875ce6.avif 1916w" src="/site-assets/c389b2067f875ce6.avif" alt="Semiconductor equipment parts" />
                </div>
                <div className="framer-1yqig0v flex-none [z-index:1]" />
                <div className="framer-i6n73e flex-none [opacity:0] [will-change:var(--framer-will-change-effect-override,transform)] [z-index:1]" />
                <div className="framer-16jpxtp items-start flex-none flex-col flex-nowrap gap-[8px] [place-content:flex-start] [z-index:2]">
                  <div className="framer-hudyy8" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <h3 className="framer-text framer-styles-preset-kk9x46" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Semiconductor equipment</h3>
                  </div>
                  <div className="framer-z4eryo [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "rgba(238, 235, 228, 0.78)" } as CSSProperties} dir="auto">Chamber components, lids and fittings with fine surface finishes and clean packaging.</p>
                  </div>
                </div>
              </a>
            </div>
            <div className="ssr-variant">
              <a className="framer-t60fwu framer-lux5qc items-start flex-none flex-col flex-nowrap gap-[8px] content-start justify-end [overflow:var(--overflow-clip-fallback,clip)] [place-self:start] [opacity:1]" style={{ willChange: "transform", transform: "none" }} href="/industries/industrial-equipment" {...({ as: "a" } as any)}>
                <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                  <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max((min(min(100vw - 80px, 1360px) - 60px, 1300px) - 32px) / 3, 260px)" srcSet="/site-assets/81a072d60356879c.avif 512w, /site-assets/206df434a520cbd3.avif 1024w, /site-assets/e5df4a0cb7a00b8a.avif 1916w" src="/site-assets/e5df4a0cb7a00b8a.avif" alt="Industrial equipment parts" />
                </div>
                <div className="framer-1yqig0v flex-none [z-index:1]" />
                <div className="framer-i6n73e flex-none [opacity:0] [will-change:var(--framer-will-change-effect-override,transform)] [z-index:1]" />
                <div className="framer-16jpxtp items-start flex-none flex-col flex-nowrap gap-[8px] [place-content:flex-start] [z-index:2]">
                  <div className="framer-hudyy8" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <h3 className="framer-text framer-styles-preset-kk9x46" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Industrial equipment</h3>
                  </div>
                  <div className="framer-z4eryo [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "rgba(238, 235, 228, 0.78)" } as CSSProperties} dir="auto">Manifolds, gearbox housings and machine bases for OEMs that build the machines other factories run on.</p>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivMachinePark() {
  return (
    <div className="framer-mqdg9l items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0]">
      <div className="framer-1bsj5a6 items-center flex-none flex-col flex-nowrap max-w-[1360px] content-center justify-start [gap:0]" data-border="true">
        <div className="framer-1idawt items-start flex-none flex-col flex-nowrap gap-[64px] max-w-[1300px] [place-content:flex-start]">
          <div className="framer-1h5lh4z">
            <div className="framer-5p3pqo items-start gap-[32px] [place-content:flex-start]">
              <div className="framer-o8ulk9 items-start flex-none flex-col flex-nowrap gap-[22px] [place-content:flex-start]">
                <div className="framer-f76y5d max-w-[900px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto"><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>31</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>machines,</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>listed</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>with</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>their</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>real</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>work</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>envelopes</span></h2>
                </div>
                <div className="framer-1y0txt0 max-w-[640px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-10phdwi" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Buyers ask what we run before they ask what we charge. Here is the list, updated when a machine comes in or goes out.</p>
                </div>
              </div>
              <div className="framer-16jbpen-container flex-none">
                <a className="framer-88byc framer-Emiik framer-1c9ggc7 framer-v-1pu85rd framer-1tyya8n items-center flex-row flex-nowrap gap-[14px] place-content-center [overflow:var(--overflow-clip-fallback,clip)] [box-shadow:none] [opacity:1]" style={{ "--border-bottom-width": "0px", "--border-color": "rgba(0, 0, 0, 0)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backdropFilter: "none", backgroundColor: "rgb(238, 235, 228)" } as CSSProperties} href="/equipment">
                  <div className="framer-zkrehv flex-none [z-index:1] [opacity:0]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
                  <div className="framer-c90kcw select-none [z-index:2] [opacity:1]" style={{ "--extracted-r6o4lv": "rgb(21, 25, 27)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-19duuqa" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, rgb(21, 25, 27))" } as CSSProperties} dir="auto">Full equipment list</p>
                  </div>
                  <div className="framer-zulm5s items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [z-index:2] [opacity:1]">
                    <div className="framer-9f3ecb flex-none [opacity:1]" style={{ backgroundColor: "rgb(21, 25, 27)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                  </div>
                </a>
              </div>
            </div>
            <div className="ssr-variant">
              <div className="framer-j7s059 items-start flex-none flex-col flex-nowrap content-start justify-end [gap:0] [overflow:var(--overflow-clip-fallback,clip)] [opacity:1]" style={{ willChange: "transform", transform: "none" }}>
                <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                  <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1946" height="1096" sizes="560px" srcSet="/site-assets/ca91ad4f8e963d49.avif 512w, /site-assets/800540273ca5e95c.avif 1024w, /site-assets/9f89a5f54aeba46b.avif 1946w" src="/site-assets/9f89a5f54aeba46b.avif" alt="A 5-axis machining center at Datum" />
                </div>
              </div>
            </div>
          </div>
          <div className="framer-vsk2gz items-start flex-none flex-col flex-nowrap [gap:0] [place-content:flex-start] will-change-transform [opacity:1]" style={{ transform: "none" }}>
            <div className="framer-tltd5i items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start">
              <div className="ssr-variant">
                <div className="framer-1868o7y [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto" data-site-import-responsive="405">Machine</p>
                </div>
              </div>
              <div className="framer-dbwkrz" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Type</p>
              </div>
              <div className="framer-jtcnib [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Work envelope</p>
              </div>
              <div className="framer-l97iw5 [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-alignment": "right", "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Units</p>
              </div>
            </div>
            <div className="framer-1li4sjm items-start flex-none flex-col flex-nowrap [gap:0] [place-content:flex-start]">
              <div className="framer-h7cmvn items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start will-change-transform opacity-[0.993226]" style={{ transform: "none" }} data-border="true" data-framer-name="Machine Row">
                <div className="ssr-variant">
                  <div className="framer-1ntjeso [word-break:break-word]" style={{ transform: "none" }} data-framer-name="Machine Name" data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto" data-site-import-responsive="415">5-axis VMC 750</p>
                  </div>
                </div>
                <div className="framer-1w2buy0" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">5-axis milling</p>
                </div>
                <div className="framer-di23xo [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">29.5 × 25.6 × 19.7 in</p>
                </div>
                <div className="framer-zg3v0g [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-alignment": "right", "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">3</p>
                </div>
                <div className="framer-1l4325y-container flex-none" {...({ name: "Hover Preview" } as any)}>
                  <div style={{ width: "1px", height: "1px", pointerEvents: "none" }} />
                </div>
              </div>
              <div className="framer-h7cmvn items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start will-change-transform opacity-[0.992961]" style={{ transform: "none" }} data-border="true" data-framer-name="Machine Row">
                <div className="ssr-variant">
                  <div className="framer-1ntjeso [word-break:break-word]" style={{ transform: "none" }} data-framer-name="Machine Name" data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto" data-site-import-responsive="426">Horizontal HMC 630</p>
                  </div>
                </div>
                <div className="framer-1w2buy0" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">4-axis horizontal milling</p>
                </div>
                <div className="framer-di23xo [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">41.3 × 35.4 × 38.6 in</p>
                </div>
                <div className="framer-zg3v0g [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-alignment": "right", "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">2</p>
                </div>
                <div className="framer-1l4325y-container flex-none" {...({ name: "Hover Preview" } as any)}>
                  <div style={{ width: "1px", height: "1px", pointerEvents: "none" }} />
                </div>
              </div>
              <div className="framer-h7cmvn items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start will-change-transform opacity-[0.993226]" style={{ transform: "none" }} data-border="true" data-framer-name="Machine Row">
                <div className="ssr-variant">
                  <div className="framer-1ntjeso [word-break:break-word]" style={{ transform: "none" }} data-framer-name="Machine Name" data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto" data-site-import-responsive="437">Vertical VMC 1600</p>
                  </div>
                </div>
                <div className="framer-1w2buy0" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">3-axis milling</p>
                </div>
                <div className="framer-di23xo [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">63 × 32 × 30 in</p>
                </div>
                <div className="framer-zg3v0g [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-alignment": "right", "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">4</p>
                </div>
                <div className="framer-1l4325y-container flex-none" {...({ name: "Hover Preview" } as any)}>
                  <div style={{ width: "1px", height: "1px", pointerEvents: "none" }} />
                </div>
              </div>
              <div className="framer-h7cmvn items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start will-change-transform opacity-[0.993226]" style={{ transform: "none" }} data-border="true" data-framer-name="Machine Row">
                <div className="ssr-variant">
                  <div className="framer-1ntjeso [word-break:break-word]" style={{ transform: "none" }} data-framer-name="Machine Name" data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto" data-site-import-responsive="448">Mill-turn MT 2500</p>
                  </div>
                </div>
                <div className="framer-1w2buy0" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Multi-axis mill-turn</p>
                </div>
                <div className="framer-di23xo [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Ø 26 × 59 in</p>
                </div>
                <div className="framer-zg3v0g [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-alignment": "right", "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">2</p>
                </div>
                <div className="framer-1l4325y-container flex-none" {...({ name: "Hover Preview" } as any)}>
                  <div style={{ width: "1px", height: "1px", pointerEvents: "none" }} />
                </div>
              </div>
              <div className="framer-h7cmvn items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start will-change-transform [opacity:1]" style={{ transform: "none" }} data-border="true" data-framer-name="Machine Row">
                <div className="ssr-variant">
                  <div className="framer-1ntjeso [word-break:break-word]" style={{ transform: "none" }} data-framer-name="Machine Name" data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto" data-site-import-responsive="459">Turning center TC 400</p>
                  </div>
                </div>
                <div className="framer-1w2buy0" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Turning with live tools</p>
                </div>
                <div className="framer-di23xo [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Ø 16 × 24 in</p>
                </div>
                <div className="framer-zg3v0g [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-alignment": "right", "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">4</p>
                </div>
                <div className="framer-1l4325y-container flex-none" {...({ name: "Hover Preview" } as any)}>
                  <div style={{ width: "1px", height: "1px", pointerEvents: "none" }} />
                </div>
              </div>
              <div className="framer-h7cmvn items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start will-change-transform [opacity:1]" style={{ transform: "none" }} data-border="true" data-framer-name="Machine Row">
                <div className="ssr-variant">
                  <div className="framer-1ntjeso [word-break:break-word]" style={{ transform: "none" }} data-framer-name="Machine Name" data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto" data-site-import-responsive="470">Swiss lathe SL 32</p>
                  </div>
                </div>
                <div className="framer-1w2buy0" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Swiss-type turning</p>
                </div>
                <div className="framer-di23xo [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Ø 1.25 in bar</p>
                </div>
                <div className="framer-zg3v0g [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-alignment": "right", "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">4</p>
                </div>
                <div className="framer-1l4325y-container flex-none" {...({ name: "Hover Preview" } as any)}>
                  <div style={{ width: "1px", height: "1px", pointerEvents: "none" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivQuality() {
  return (
    <div className="framer-v7oftb items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0]">
      <div className="framer-skjflw items-center flex-none flex-col flex-nowrap max-w-[1360px] content-center justify-start [gap:0]" data-border="true">
        <div className="framer-b1s9r4 items-start flex-none flex-col flex-nowrap max-w-[1300px] [gap:0] [place-content:flex-start]">
          <div className="framer-1xbvh3n">
            <div className="framer-1w7g4jh items-start gap-[16px] [place-content:flex-start] will-change-transform [opacity:1]" style={{ transform: "none" }}>
              <div className="ssr-variant">
                <div className="framer-18l3ooe items-start flex-none flex-col flex-nowrap content-start justify-end [gap:0] [overflow:var(--overflow-clip-fallback,clip)] [will-change:var(--framer-will-change-filter-override,filter)]">
                  <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                    <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max(min(min(100vw - 80px, 1360px) - 60px, 1300px) - 612px, 1px)" srcSet="/site-assets/90609cdf99f60940.avif 512w, /site-assets/8517dbcb02bb71f0.avif 1024w, /site-assets/6103e20a65b6dd62.avif 1916w" src="/site-assets/6103e20a65b6dd62.avif" alt="An inspector measuring a part with a height gauge" />
                  </div>
                </div>
              </div>
              <div className="framer-86avt4" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto">Final inspection on granite plate 3.</p>
              </div>
            </div>
            <div className="framer-1hyw3ps items-start flex-none flex-col flex-nowrap gap-[36px] [place-content:flex-start]">
              <div className="framer-1swi1n3 items-start flex-none flex-col flex-nowrap gap-[22px] [place-content:flex-start]">
                <div className="framer-cvi4re max-w-[900px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto"><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>Every</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>first</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>article</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>is</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>measured</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>and</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>signed</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>before</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>the</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>run</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>starts.</span></h2>
                </div>
                <div className="framer-12pfcfy max-w-[640px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-10phdwi" dir="auto">Two CMMs, a temperature-controlled lab and an inspector who can stop any job. You get the report, not just a promise.</p>
                </div>
              </div>
              <div className="framer-1aoncit flex-none justify-center [gap:0] will-change-transform [opacity:1]" style={{ transform: "none" }} data-border="true">
                <div className="framer-gkiku7 items-start flex-none flex-col flex-nowrap gap-[8px] [place-content:flex-start] [place-self:start]" data-border="true">
                  <div className="framer-r6cerz" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">ISO 9001:2015</h4>
                  </div>
                  <div className="framer-2t8hhs" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-djmrnw" dir="auto">Quality management</p>
                  </div>
                  <div className="framer-1y91i1l" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Certified since 2004</p>
                  </div>
                </div>
                <div className="framer-1kzj2sv items-start flex-none flex-col flex-nowrap gap-[8px] [place-content:flex-start] [place-self:start]" data-border="true">
                  <div className="framer-fysape" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">AS9100D</h4>
                  </div>
                  <div className="framer-1q686k9" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-djmrnw" dir="auto">Aerospace quality</p>
                  </div>
                  <div className="framer-86ma8p" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Certified since 2016</p>
                  </div>
                </div>
                <div className="framer-p9jdqw items-start flex-none flex-col flex-nowrap gap-[8px] [place-content:flex-start] [place-self:start]" data-border="true">
                  <div className="framer-1076zhk" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">ITAR</h4>
                  </div>
                  <div className="framer-12h42j8" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-djmrnw" dir="auto">Registered with DDTC</p>
                  </div>
                  <div className="framer-1iy75f7" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Registration current</p>
                  </div>
                </div>
                <div className="framer-3zgx0x items-start flex-none flex-col flex-nowrap gap-[8px] [place-content:flex-start] [place-self:start]" data-border="true">
                  <div className="framer-wvk4ds" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">NIST 800-171</h4>
                  </div>
                  <div className="framer-jtnn7b" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-djmrnw" dir="auto">Controlled data</p>
                  </div>
                  <div className="framer-vfrnxw" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Self-assessed, score on file</p>
                  </div>
                </div>
              </div>
              <a className="framer-187ki4p framer-lux5qc items-center flex-none flex-row flex-nowrap gap-[10px] content-center justify-start [will-change:var(--framer-will-change-effect-override,transform)]" href="/quality">
                <div className="framer-1y2wfwr select-none" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-1tzmh1v" style={{ "--framer-text-color": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)" } as CSSProperties} dir="auto">How we inspect</p>
                </div>
                <div className="framer-1re76tg flex-none" data-framer-name="Glyph" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivProcess() {
  return (
    <div className="framer-1sj4uso items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0]">
      <div className="framer-1bgyltn items-center flex-none flex-col flex-nowrap max-w-[1360px] content-center justify-start [gap:0]" data-border="true">
        <div className="framer-1jlc2zg items-start flex-none flex-col flex-nowrap gap-[64px] max-w-[1300px] [place-content:flex-start]">
          <div className="framer-skjphu items-start flex-none flex-col flex-nowrap gap-[22px] [place-content:flex-start]">
            <div className="framer-zhbxms max-w-[900px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto"><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>From</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>drawing</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>to</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>dock</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>in</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>five</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>stations</span></h2>
            </div>
            <div className="framer-1dx49rh max-w-[640px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-10phdwi" dir="auto">Every order follows the same line. You always know which station your parts are at, and who is responsible for them.</p>
            </div>
          </div>
          <div className="framer-1kunfkq items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0]">
            <div className="framer-1l1xz4t items-center flex-none flex-col flex-nowrap place-content-center [gap:0] [z-index:2]">
              <div className="framer-1j07o8p-container flex-none" {...({ name: "Process Panel" } as any)}>
                <div className="framer-WiAbu framer-4xWvA framer-YjIuJ framer-6MLhg framer-LCBQM framer-7d70M framer-gq2ban items-center flex-row flex-nowrap gap-[80px] content-center justify-start [opacity:1]" style={{ backgroundColor: "rgba(0, 0, 0, 0)", height: "100%", width: "100%" }} {...({ name: "Process Panel" } as any)}>
                  <div className="framer-1lxnlsq flex-[1_0_0] [overflow:var(--overflow-clip-fallback,clip)] [opacity:1]" style={{ backgroundColor: "var(--token-e6a7570d-afef-4b04-928e-a58eba3b9828)" }}>
                    <div className="framer-bgi3b9 flex-none [opacity:1]">
                      <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                        <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max(min(min(100vw - 80px, 1360px) - 60px, 1300px) - 540px, 1px)" srcSet="/site-assets/84c4fec938052d69.avif 512w, /site-assets/4b8585094b193d31.avif 1024w, /site-assets/da401f51d64b8e0c.avif 1916w" src="/site-assets/da401f51d64b8e0c.avif" alt="An engineering drawing on a workbench beside the finished aluminum part" />
                      </div>
                    </div>
                    <div className="framer-1qxy241 flex-none [opacity:0]">
                      <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                        <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max(min(min(100vw - 80px, 1360px) - 60px, 1300px) - 540px, 1px)" srcSet="/site-assets/1891af1741f90401.avif 512w, /site-assets/097b48b9a4c3862c.avif 1024w, /site-assets/d4c09ed80617f0f6.avif 1916w" src="/site-assets/d4c09ed80617f0f6.avif" alt="Loading a tool holder into a CNC machine spindle" />
                      </div>
                    </div>
                    <div className="framer-1fswepd flex-none [opacity:0]">
                      <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                        <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max(min(min(100vw - 80px, 1360px) - 60px, 1300px) - 540px, 1px)" srcSet="/site-assets/550fa13c95d8ab1e.avif 512w, /site-assets/9bb6e4ddedd550e2.avif 1024w, /site-assets/68ee0c487f8aca46.avif 1916w" src="/site-assets/68ee0c487f8aca46.avif" alt="A micrometer, calipers and gauge blocks on a granite surface plate" />
                      </div>
                    </div>
                    <div className="framer-axty4b flex-none [opacity:0]">
                      <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                        <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max(min(min(100vw - 80px, 1360px) - 60px, 1300px) - 540px, 1px)" srcSet="/site-assets/8193bed4c6d6714f.avif 512w, /site-assets/5361a00f5f65fe4d.avif 1024w, /site-assets/3c462f9e3daaa76b.avif 1916w" src="/site-assets/3c462f9e3daaa76b.avif" alt="A CNC machining center running production parts" />
                      </div>
                    </div>
                    <div className="framer-qqzaq8 flex-none [opacity:0]">
                      <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                        <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max(min(min(100vw - 80px, 1360px) - 60px, 1300px) - 540px, 1px)" srcSet="/site-assets/f9b3f6e9bf4b4e40.avif 512w, /site-assets/b240e80f79403e7c.avif 1024w, /site-assets/7d60862ca8a5de40.avif 1916w" src="/site-assets/7d60862ca8a5de40.avif" alt="Crated and wrapped pallets on the loading dock, ready to ship" />
                      </div>
                    </div>
                  </div>
                  <div className="framer-106g3if items-start flex-none flex-col flex-nowrap gap-[36px] [place-content:flex-start] [opacity:1]">
                    <div className="framer-1wufx5i items-center flex-none flex-row flex-nowrap gap-[12px] content-center justify-start [opacity:1]">
                      <div className="framer-nywv6o [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                        <p className="framer-text framer-styles-preset-2kt1x3" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto">Station 1 of 5</p>
                      </div>
                    </div>
                    <div className="framer-1yufyr7 items-start flex-none flex-col flex-nowrap [gap:0] [place-content:flex-start] [opacity:1]">
                      <div className="framer-yvduhn [opacity:1]">
                        <div className="framer-1mgcsb6 [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                          <h2 className="framer-text framer-styles-preset-1vseiqq" dir="auto">Quote</h2>
                        </div>
                        <div className="framer-18ngmsw [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-10phdwi" dir="auto">An engineer reads your drawing, flags anything that will cost you money and sends a written quote.</p>
                        </div>
                        <div className="framer-mcifqc [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-69n424" dir="auto">Day 0 to 2</p>
                        </div>
                      </div>
                    </div>
                    <div className="framer-13mb9i8 items-start flex-none flex-col flex-nowrap [gap:0] [place-content:flex-start] [opacity:1]" style={{ "--border-bottom-width": "0px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "1px" } as CSSProperties} data-border="true">
                      <div className="framer-18by4hx items-center flex-none flex-row flex-nowrap gap-[16px] content-center justify-start [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px" } as CSSProperties} data-border="true">
                        <div className="framer-1tobvm6 [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-36c24a1b-14a2-49f6-941b-aa570d186f17)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-36c24a1b-14a2-49f6-941b-aa570d186f17))" } as CSSProperties} dir="auto">01</p>
                        </div>
                        <div className="framer-bl68re [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4))" } as CSSProperties} dir="auto">Quote</p>
                        </div>
                      </div>
                      <div className="framer-1nd30x6 items-center flex-none flex-row flex-nowrap gap-[16px] content-center justify-start [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px" } as CSSProperties} data-border="true">
                        <div className="framer-b747u1 [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">02</p>
                        </div>
                        <div className="framer-16ljld9 [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">Program and fixture</p>
                        </div>
                      </div>
                      <div className="framer-ikwgwy items-center flex-none flex-row flex-nowrap gap-[16px] content-center justify-start [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px" } as CSSProperties} data-border="true">
                        <div className="framer-mgo5wy [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">03</p>
                        </div>
                        <div className="framer-9c3m5k [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">First article</p>
                        </div>
                      </div>
                      <div className="framer-1crkjbh items-center flex-none flex-row flex-nowrap gap-[16px] content-center justify-start [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px" } as CSSProperties} data-border="true">
                        <div className="framer-136b9yc [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">04</p>
                        </div>
                        <div className="framer-lwsyxn [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">Production</p>
                        </div>
                      </div>
                      <div className="framer-6taqnp items-center flex-none flex-row flex-nowrap gap-[16px] content-center justify-start [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px" } as CSSProperties} data-border="true">
                        <div className="framer-s7uqvl [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-69n424" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">05</p>
                        </div>
                        <div className="framer-b93ji5 [word-break:break-word] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                          <p className="framer-text framer-styles-preset-tyn5e" style={{ "--framer-text-color": "var(--extracted-r6o4lv, var(--token-c858111e-4e65-4a88-8458-5a8f2fb1956b))" } as CSSProperties} dir="auto">Finish and ship</p>
                        </div>
                      </div>
                    </div>
                    <div className="framer-7d0p58 items-center flex-none flex-row flex-nowrap gap-[6px] content-center justify-start [opacity:1]">
                      <div className="framer-10gxcrs flex-[1_0_0] [opacity:1]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)" }} />
                      <div className="framer-1fl9ihe flex-[1_0_0] [opacity:1]" style={{ backgroundColor: "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)" }} />
                      <div className="framer-8pgv7u flex-[1_0_0] [opacity:1]" style={{ backgroundColor: "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)" }} />
                      <div className="framer-qkloyi flex-[1_0_0] [opacity:1]" style={{ backgroundColor: "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)" }} />
                      <div className="framer-naru56 flex-[1_0_0] [opacity:1]" style={{ backgroundColor: "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)" }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-1porbum flex-none" />
            <div className="framer-6pjkbi flex-none" id="station-1" />
            <div className="framer-1p4xy0f flex-none" id="station-2" />
            <div className="framer-75ahov flex-none" id="station-3" />
            <div className="framer-snzcu8 flex-none" id="station-4" />
            <div className="framer-bqxqxb flex-none" id="station-5" />
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivProjects() {
  return (
    <div className="framer-11x3bv4 items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0]">
      <div className="framer-1ab7sfd items-center flex-none flex-col flex-nowrap max-w-[1360px] content-center justify-start [gap:0]" data-border="true">
        <div className="framer-1orzs4m items-start flex-none flex-col flex-nowrap gap-[56px] max-w-[1300px] [place-content:flex-start]">
          <div className="framer-5ybmao">
            <div className="framer-11s3pkl items-start gap-[22px] [place-content:flex-start]">
              <div className="framer-4oqtnf max-w-[900px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto"><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>Parts</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>we</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>are</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>proud</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>of,</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>and</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>what</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>they</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>took</span></h2>
              </div>
            </div>
            <div className="framer-8mcf2s-container flex-none">
              <a className="framer-88byc framer-Emiik framer-1c9ggc7 framer-v-1krexx8 framer-1tyya8n items-center flex-row flex-nowrap gap-[14px] place-content-center [overflow:var(--overflow-clip-fallback,clip)] [box-shadow:none] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backdropFilter: "none", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties} data-border="true" href="/projects">
                <div className="framer-zkrehv flex-none [z-index:1] [opacity:0]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
                <div className="framer-c90kcw select-none [z-index:2] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-19duuqa" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4))" } as CSSProperties} dir="auto">All projects</p>
                </div>
                <div className="framer-zulm5s items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [z-index:2] [opacity:1]">
                  <div className="framer-9f3ecb flex-none [opacity:1]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                </div>
              </a>
            </div>
          </div>
          <div className="framer-1tz1l3q flex-none justify-center">
            <a className="framer-jxdl37 framer-lux5qc items-start flex-none flex-col flex-nowrap gap-[18px] [place-content:flex-start] [place-self:start] will-change-transform [opacity:1]" style={{ transform: "none" }} href="/projects/wing-rib-brackets">
              <div className="ssr-variant">
                <div className="framer-18j6u21 items-start flex-none flex-col flex-nowrap content-start justify-end [gap:0] [overflow:var(--overflow-clip-fallback,clip)] [will-change:var(--framer-will-change-filter-override,filter)]">
                  <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                    <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1460" height="1946" sizes="max((min(min(100vw - 80px, 1360px) - 60px, 1300px) - 48px) / 3, 260px)" srcSet="/site-assets/2bd8ef71cb9df162.avif 768w, /site-assets/fd6ec765d5ace3d3.avif 1460w" src="/site-assets/fd6ec765d5ace3d3.avif" alt="Wing rib bracket" />
                  </div>
                  <div className="framer-k7lbvh" />
                  <div className="framer-18n3a9h items-center flex-none flex-row flex-nowrap gap-[8px] content-center justify-start [z-index:2]">
                    <div className="framer-131qhsp" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                      <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">0 rejects</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="framer-hamoju items-center flex-none flex-row flex-nowrap gap-[8px] content-center justify-start">
                <div className="framer-1qh0fkg" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Aerospace</p>
                </div>
                <div className="framer-1ruxhvd" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">·</p>
                </div>
                <div className="framer-1py06uy" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">4,200 pcs</p>
                </div>
              </div>
              <div className="framer-9pxy7k" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">4,200 wing rib brackets with zero rejects</h4>
              </div>
            </a>
            <a className="framer-jxdl37 framer-lux5qc items-start flex-none flex-col flex-nowrap gap-[18px] [place-content:flex-start] [place-self:start] will-change-transform [opacity:1]" style={{ transform: "none" }} href="/projects/surgical-robot-housings">
              <div className="ssr-variant">
                <div className="framer-18j6u21 items-start flex-none flex-col flex-nowrap content-start justify-end [gap:0] [overflow:var(--overflow-clip-fallback,clip)] [will-change:var(--framer-will-change-filter-override,filter)]">
                  <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                    <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1460" height="1946" sizes="max((min(min(100vw - 80px, 1360px) - 60px, 1300px) - 48px) / 3, 260px)" srcSet="/site-assets/2b120fe26dac83ef.avif 768w, /site-assets/198dd46e00ce89f9.avif 1460w" src="/site-assets/198dd46e00ce89f9.avif" alt="Instrument housing" />
                  </div>
                  <div className="framer-k7lbvh" />
                  <div className="framer-18n3a9h items-center flex-none flex-row flex-nowrap gap-[8px] content-center justify-start [z-index:2]">
                    <div className="framer-131qhsp" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                      <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Cpk 1.67 on bore</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="framer-hamoju items-center flex-none flex-row flex-nowrap gap-[8px] content-center justify-start">
                <div className="framer-1qh0fkg" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Medical devices</p>
                </div>
                <div className="framer-1ruxhvd" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">·</p>
                </div>
                <div className="framer-1py06uy" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">1,600 pcs</p>
                </div>
              </div>
              <div className="framer-9pxy7k" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">Titanium housings for a surgical robot</h4>
              </div>
            </a>
            <a className="framer-jxdl37 framer-lux5qc items-start flex-none flex-col flex-nowrap gap-[18px] [place-content:flex-start] [place-self:start] will-change-transform [opacity:1]" style={{ transform: "none" }} href="/projects/hydrogen-valve-bodies">
              <div className="ssr-variant">
                <div className="framer-18j6u21 items-start flex-none flex-col flex-nowrap content-start justify-end [gap:0] [overflow:var(--overflow-clip-fallback,clip)] [will-change:var(--framer-will-change-filter-override,filter)]">
                  <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                    <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1460" height="1946" sizes="max((min(min(100vw - 80px, 1360px) - 60px, 1300px) - 48px) / 3, 260px)" srcSet="/site-assets/cb506d010d0973bb.avif 768w, /site-assets/b4ff9cc462861222.avif 1460w" src="/site-assets/b4ff9cc462861222.avif" alt="Valve body" />
                  </div>
                  <div className="framer-k7lbvh" />
                  <div className="framer-18n3a9h items-center flex-none flex-row flex-nowrap gap-[8px] content-center justify-start [z-index:2]">
                    <div className="framer-131qhsp" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                      <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">100% pressure tested</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="framer-hamoju items-center flex-none flex-row flex-nowrap gap-[8px] content-center justify-start">
                <div className="framer-1qh0fkg" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Energy</p>
                </div>
                <div className="framer-1ruxhvd" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">·</p>
                </div>
                <div className="framer-1py06uy" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">320 pcs</p>
                </div>
              </div>
              <div className="framer-9pxy7k" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">Stainless valve bodies for a hydrogen compressor</h4>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivTestimonials() {
  return (
    <div className="framer-1cobvt8 items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0]">
      <div className="framer-13258t1 items-center flex-none flex-col flex-nowrap max-w-[1360px] content-center justify-start [gap:0]" data-border="true">
        <div className="framer-101awwd items-start flex-none flex-col flex-nowrap gap-[56px] max-w-[1300px] [place-content:flex-start]">
          <div className="framer-dlq256 items-start flex-none flex-col flex-nowrap gap-[22px] [place-content:flex-start]">
            <div className="framer-12y5x65 max-w-[900px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto"><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>What</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>buyers</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>say</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>after</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>the</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>second</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>order</span></h2>
            </div>
          </div>
          <div className="framer-x6ur2r flex-none justify-center">
            <div className="framer-ohn5mz items-start flex-none flex-col flex-nowrap gap-[28px] [place-content:flex-start] [place-self:start] will-change-transform [opacity:1]" style={{ transform: "none" }} data-border="true">
              <div className="framer-jd4q1d" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-color": "var(--token-36c24a1b-14a2-49f6-941b-aa570d186f17)" } as CSSProperties} dir="auto">“</h2>
              </div>
              <div className="framer-e0h0tw [-webkit-box-orient:vertical] [-webkit-line-clamp:6] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-1arkin5" dir="auto">They caught a tolerance stack on our drawing before quoting. That one phone call saved us a failed first article.</p>
              </div>
              <div className="framer-ar9u5t items-center flex-none flex-row flex-nowrap gap-[14px] content-center justify-start">
                <div className="framer-m9akgg flex-none [overflow:var(--overflow-clip-fallback,clip)] [will-change:var(--framer-will-change-filter-override,filter)]">
                  <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                    <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="3840" height="5760" sizes="(min-width: 1440px) 48px, (min-width: 1200px) and (max-width: 1439.98px) 48px, (min-width: 810px) and (max-width: 1199.98px) 48px, (max-width: 809.98px) 48px" srcSet="/site-assets/eda6188e0b25f2d7.avif 682w, /site-assets/b3016f4e58d07675.avif 1365w, /site-assets/d49a93d7958407e1.avif 2730w, /site-assets/f5768b058363b98c.avif 3840w" src="/site-assets/f5768b058363b98c.avif" alt="Rachel Moreno" />
                  </div>
                </div>
                <div className="framer-18p2hmm items-start flex-[1_0_0] flex-col flex-nowrap gap-[2px] [place-content:flex-start]">
                  <div className="framer-1gi6u18" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-tyn5e" dir="auto">Rachel Moreno</p>
                  </div>
                  <div className="framer-1yd539j" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Supply chain manager</p>
                  </div>
                  <div className="framer-lzvx3p" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-djmrnw" dir="auto">Regional aircraft supplier</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-ohn5mz items-start flex-none flex-col flex-nowrap gap-[28px] [place-content:flex-start] [place-self:start] will-change-transform [opacity:1]" style={{ transform: "none" }} data-border="true">
              <div className="framer-jd4q1d" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-color": "var(--token-36c24a1b-14a2-49f6-941b-aa570d186f17)" } as CSSProperties} dir="auto">“</h2>
              </div>
              <div className="framer-e0h0tw [-webkit-box-orient:vertical] [-webkit-line-clamp:6] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-1arkin5" dir="auto">We send a model on Monday and have parts on the bench two weeks later. The CMM reports come with every lot.</p>
              </div>
              <div className="framer-ar9u5t items-center flex-none flex-row flex-nowrap gap-[14px] content-center justify-start">
                <div className="framer-m9akgg flex-none [overflow:var(--overflow-clip-fallback,clip)] [will-change:var(--framer-will-change-filter-override,filter)]">
                  <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                    <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="4160" height="6240" sizes="(min-width: 1440px) 48px, (min-width: 1200px) and (max-width: 1439.98px) 48px, (min-width: 810px) and (max-width: 1199.98px) 48px, (max-width: 809.98px) 48px" srcSet="/site-assets/662f1bc0880798ef.avif 682w, /site-assets/769ed2105e57f712.avif 1365w, /site-assets/ba4253b071ee9947.avif 2730w, /site-assets/701786285169c38b.avif 4160w" src="/site-assets/701786285169c38b.avif" alt="James Whitaker" />
                  </div>
                </div>
                <div className="framer-18p2hmm items-start flex-[1_0_0] flex-col flex-nowrap gap-[2px] [place-content:flex-start]">
                  <div className="framer-1gi6u18" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-tyn5e" dir="auto">James Whitaker</p>
                  </div>
                  <div className="framer-1yd539j" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Mechanical engineer</p>
                  </div>
                  <div className="framer-lzvx3p" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-djmrnw" dir="auto">Surgical robotics company</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="framer-ohn5mz items-start flex-none flex-col flex-nowrap gap-[28px] [place-content:flex-start] [place-self:start] will-change-transform [opacity:1]" style={{ transform: "none" }} data-border="true">
              <div className="framer-jd4q1d" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-color": "var(--token-36c24a1b-14a2-49f6-941b-aa570d186f17)" } as CSSProperties} dir="auto">“</h2>
              </div>
              <div className="framer-e0h0tw [-webkit-box-orient:vertical] [-webkit-line-clamp:6] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-1arkin5" dir="auto">Datum built production fixtures for our prototypes. When we scaled to 500 a month, nothing had to change.</p>
              </div>
              <div className="framer-ar9u5t items-center flex-none flex-row flex-nowrap gap-[14px] content-center justify-start">
                <div className="framer-m9akgg flex-none [overflow:var(--overflow-clip-fallback,clip)] [will-change:var(--framer-will-change-filter-override,filter)]">
                  <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                    <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="4000" height="6000" sizes="(min-width: 1440px) 48px, (min-width: 1200px) and (max-width: 1439.98px) 48px, (min-width: 810px) and (max-width: 1199.98px) 48px, (max-width: 809.98px) 48px" srcSet="/site-assets/f77c9490ae3b4d19.avif 682w, /site-assets/71a97b84db904341.webp 1365w, /site-assets/c45ae5c9e003303e.webp 2730w, /site-assets/4c6092aaabe9885b.avif 4000w" src="/site-assets/4c6092aaabe9885b.avif" alt="Priya Natarajan" />
                  </div>
                </div>
                <div className="framer-18p2hmm items-start flex-[1_0_0] flex-col flex-nowrap gap-[2px] [place-content:flex-start]">
                  <div className="framer-1gi6u18" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-tyn5e" dir="auto">Priya Natarajan</p>
                  </div>
                  <div className="framer-1yd539j" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Head of hardware</p>
                  </div>
                  <div className="framer-lzvx3p" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-djmrnw" dir="auto">Warehouse robotics startup</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivCareersBand() {
  return (
    <div className="framer-ca841h items-center flex-none flex-col flex-nowrap place-content-center [gap:0] [overflow:var(--overflow-clip-fallback,clip)]">
      <div className="framer-1624tmk items-center flex-none flex-col flex-nowrap max-w-[1360px] place-content-center [gap:0] [overflow:var(--overflow-clip-fallback,clip)]" data-border="true">
        <div className="ssr-variant">
          <div className="framer-1gdpi3z flex-none">
            <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
              <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1946" height="1096" sizes="min(100vw - 80px, 1360px)" srcSet="/site-assets/7de0d269326d130f.avif 512w, /site-assets/ba220dcd08b4a220.avif 1024w, /site-assets/bfa006eed92b03c7.avif 1946w" src="/site-assets/bfa006eed92b03c7.avif" alt="A machinist standing at a 5-axis machine in a bright shop" />
            </div>
          </div>
        </div>
        <div className="framer-1jjassp flex-none [z-index:1]" />
        <div className="framer-12a09o2 items-start flex-none flex-col flex-nowrap gap-[32px] max-w-[1300px] [place-content:flex-start] [z-index:2]">
          <div className="framer-1gnvrxw items-start flex-none flex-col flex-nowrap gap-[32px] [place-content:flex-start]">
            <div className="framer-1g759wv items-start flex-none flex-col flex-nowrap gap-[22px] [place-content:flex-start]">
              <div className="framer-dsdnc1 max-w-[900px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto"><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>We</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>are</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>hiring</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>machinists</span></h2>
              </div>
              <div className="framer-1j72sog max-w-[640px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-10phdwi" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Two shifts, paid training on our 5-axis machines, health cover from day one and a 401(k) with a 4% match. Apprentices get a raise every six months.</p>
              </div>
            </div>
            <div className="framer-wjj3bh items-center content-center justify-start">
              <div className="framer-ev6iyc-container flex-none">
                <a className="framer-88byc framer-Emiik framer-1c9ggc7 framer-v-1pu85rd framer-1tyya8n items-center flex-row flex-nowrap gap-[14px] place-content-center [overflow:var(--overflow-clip-fallback,clip)] [box-shadow:none] [opacity:1]" style={{ "--border-bottom-width": "0px", "--border-color": "rgba(0, 0, 0, 0)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backdropFilter: "none", backgroundColor: "rgb(238, 235, 228)" } as CSSProperties} href="/careers">
                  <div className="framer-zkrehv flex-none [z-index:1] [opacity:0]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
                  <div className="framer-c90kcw select-none [z-index:2] [opacity:1]" style={{ "--extracted-r6o4lv": "rgb(21, 25, 27)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-19duuqa" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, rgb(21, 25, 27))" } as CSSProperties} dir="auto">See open roles</p>
                  </div>
                  <div className="framer-zulm5s items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [z-index:2] [opacity:1]">
                    <div className="framer-9f3ecb flex-none [opacity:1]" style={{ backgroundColor: "rgb(21, 25, 27)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                  </div>
                </a>
              </div>
              <div className="framer-ybsp8e-container flex-none">
                <a className="framer-88byc framer-Emiik framer-1c9ggc7 framer-v-1bwsvsr framer-1tyya8n items-center flex-row flex-nowrap gap-[14px] place-content-center [overflow:var(--overflow-clip-fallback,clip)] [box-shadow:none] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "rgba(238, 235, 228, 0.4)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backdropFilter: "blur(10px)", backgroundColor: "rgba(238, 235, 228, 0.12)" } as CSSProperties} data-border="true" href="/careers/machinist-apprentice">
                  <div className="framer-zkrehv flex-none [z-index:1] [opacity:0]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
                  <div className="framer-c90kcw select-none [z-index:2] [opacity:1]" style={{ "--extracted-r6o4lv": "rgb(238, 235, 228)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-19duuqa" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, rgb(238, 235, 228))" } as CSSProperties} dir="auto">Apprenticeships</p>
                  </div>
                  <div className="framer-zulm5s items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [z-index:2] [opacity:1]">
                    <div className="framer-9f3ecb flex-none [opacity:1]" style={{ backgroundColor: "rgb(238, 235, 228)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivNews() {
  return (
    <div className="framer-ht6ttc items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0]">
      <div className="framer-gckdvb items-center flex-none flex-col flex-nowrap max-w-[1360px] content-center justify-start [gap:0]" data-border="true">
        <div className="framer-rym48r items-start flex-none flex-col flex-nowrap gap-[56px] max-w-[1300px] [place-content:flex-start]">
          <div className="framer-1epjp2b">
            <div className="framer-ir2y9a items-start gap-[22px] [place-content:flex-start]">
              <div className="framer-1s7nn7u max-w-[900px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto"><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>From</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>the</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>shop</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>floor</span></h2>
              </div>
            </div>
            <div className="framer-1lksp3m-container flex-none">
              <a className="framer-88byc framer-Emiik framer-1c9ggc7 framer-v-1krexx8 framer-1tyya8n items-center flex-row flex-nowrap gap-[14px] place-content-center [overflow:var(--overflow-clip-fallback,clip)] [box-shadow:none] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backdropFilter: "none", backgroundColor: "rgba(255, 255, 255, 0)" } as CSSProperties} data-border="true" href="/news">
                <div className="framer-zkrehv flex-none [z-index:1] [opacity:0]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
                <div className="framer-c90kcw select-none [z-index:2] [opacity:1]" style={{ "--extracted-r6o4lv": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-19duuqa" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4))" } as CSSProperties} dir="auto">All news</p>
                </div>
                <div className="framer-zulm5s items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [z-index:2] [opacity:1]">
                  <div className="framer-9f3ecb flex-none [opacity:1]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                </div>
              </a>
            </div>
          </div>
          <div className="framer-iz9dll flex-none justify-center">
            <a className="framer-1a09vkw framer-lux5qc will-change-transform [opacity:1]" style={{ transform: "none" }} href="/news/new-5-axis-machines">
              <div className="ssr-variant">
                <div className="framer-6mh1x9">
                  <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                    <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max((min(min(100vw - 80px, 1360px) - 60px, 1300px) - 48px) / 3, 260px)" srcSet="/site-assets/2b18d7c219c8cb9b.avif 512w, /site-assets/90d2423684d64947.avif 1024w, /site-assets/a8f5c36deab15a85.avif 1916w" src="/site-assets/a8f5c36deab15a85.avif" alt="Two new 5-axis machines are on the floor" />
                  </div>
                  <div className="framer-1gh943n" />
                </div>
              </div>
              <div className="framer-akunrp items-center flex-none flex-row flex-nowrap gap-[8px] content-center justify-start">
                <div className="framer-jb3c2x" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">
                    <time dateTime="2026-09-10T00:00:00.000Z">Sep 10, 2026</time>
                  </p>
                </div>
                <div className="framer-9kz2n0" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">·</p>
                </div>
                <div className="framer-g30zsw" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Shop news</p>
                </div>
              </div>
              <div className="framer-5nnijf" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">Two new 5-axis machines are on the floor</h4>
              </div>
              <div className="framer-ctmynv [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" dir="auto">We added two 5-axis machining centers this summer. Here is what they change for lead times.</p>
              </div>
            </a>
            <a className="framer-1a09vkw framer-lux5qc will-change-transform [opacity:1]" style={{ transform: "none" }} href="/news/how-we-quote-in-48-hours">
              <div className="ssr-variant">
                <div className="framer-6mh1x9">
                  <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                    <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max((min(min(100vw - 80px, 1360px) - 60px, 1300px) - 48px) / 3, 260px)" srcSet="/site-assets/84c4fec938052d69.avif 512w, /site-assets/4b8585094b193d31.avif 1024w, /site-assets/da401f51d64b8e0c.avif 1916w" src="/site-assets/da401f51d64b8e0c.avif" alt="How we quote in 48 hours" />
                  </div>
                  <div className="framer-1gh943n" />
                </div>
              </div>
              <div className="framer-akunrp items-center flex-none flex-row flex-nowrap gap-[8px] content-center justify-start">
                <div className="framer-jb3c2x" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">
                    <time dateTime="2026-08-21T00:00:00.000Z">Aug 21, 2026</time>
                  </p>
                </div>
                <div className="framer-9kz2n0" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">·</p>
                </div>
                <div className="framer-g30zsw" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Engineering</p>
                </div>
              </div>
              <div className="framer-5nnijf" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">How we quote in 48 hours</h4>
              </div>
              <div className="framer-ctmynv [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" dir="auto">What happens between the moment your drawing lands and the moment a quote comes back.</p>
              </div>
            </a>
            <a className="framer-1a09vkw framer-lux5qc will-change-transform [opacity:1]" style={{ transform: "none" }} href="/news/as9100d-audit">
              <div className="ssr-variant">
                <div className="framer-6mh1x9">
                  <div className="[corner-shape:inherit]" style={{ position: "absolute", borderRadius: "inherit", inset: "0px" } as CSSProperties}>
                    <img className="[corner-shape:inherit] [object-position:center_center] object-cover" style={{ display: "block", width: "100%", height: "100%", borderRadius: "inherit" } as CSSProperties} decoding="auto" width="1916" height="1278" sizes="max((min(min(100vw - 80px, 1360px) - 60px, 1300px) - 48px) / 3, 260px)" srcSet="/site-assets/38a3036eff088e3a.avif 512w, /site-assets/2448d2ee2f489b04.avif 1024w, /site-assets/3da7020a6294a348.avif 1916w" src="/site-assets/3da7020a6294a348.avif" alt="We passed our AS9100D surveillance audit" />
                  </div>
                  <div className="framer-1gh943n" />
                </div>
              </div>
              <div className="framer-akunrp items-center flex-none flex-row flex-nowrap gap-[8px] content-center justify-start">
                <div className="framer-jb3c2x" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">
                    <time dateTime="2026-07-30T00:00:00.000Z">Jul 30, 2026</time>
                  </p>
                </div>
                <div className="framer-9kz2n0" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">·</p>
                </div>
                <div className="framer-g30zsw" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Quality</p>
                </div>
              </div>
              <div className="framer-5nnijf" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">We passed our AS9100D surveillance audit</h4>
              </div>
              <div className="framer-ctmynv [-webkit-box-orient:vertical] [-webkit-line-clamp:2] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" dir="auto">Zero major findings and one minor on calibration records, closed the same week.</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivFAQ() {
  return (
    <div className="framer-g8rbhd items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0]">
      <div className="framer-5f8dme items-center flex-none flex-col flex-nowrap max-w-[1360px] content-center justify-start [gap:0]" data-border="true">
        <div className="framer-svxgm items-start flex-none flex-col flex-nowrap max-w-[1300px] [gap:0] [place-content:flex-start]">
          <div className="framer-f1qpkr items-start [place-content:flex-start]">
            <div className="framer-120eyke items-start flex-none flex-col flex-nowrap gap-[32px] [place-content:flex-start]">
              <div className="framer-5tnu1e items-start flex-none flex-col flex-nowrap gap-[22px] [place-content:flex-start]">
                <div className="framer-16656ti max-w-[900px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-alignment": "start" } as CSSProperties} dir="auto"><span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>Before</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>the</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>first</span> <span className="[opacity:1] will-change-transform" style={{ display: "inline-block", transform: "none" }}>order</span></h2>
                </div>
              </div>
              <div className="framer-1tb6kwx items-start flex-none flex-col flex-nowrap gap-[14px] [place-content:flex-start] will-change-transform [opacity:1]" style={{ transform: "none" }}>
                <div className="framer-4rgds4" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-oo1dpc" dir="auto">Talk to an engineer</p>
                </div>
                <a className="framer-b7y3y9 framer-lux5qc items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="tel:+18155550187" target="_blank">
                  <div className="framer-129yqmc" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <h3 className="framer-text framer-styles-preset-kk9x46" dir="auto">(815) 555-0187</h3>
                  </div>
                </a>
                <div className="framer-yeaffg" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-djmrnw" dir="auto">Mon to Fri, 7:30am to 5pm Central. You reach a person who can read a drawing.</p>
                </div>
                <div className="framer-1n40myf-container flex-none">
                  <a className="framer-88byc framer-Emiik framer-1c9ggc7 framer-v-1c9ggc7 framer-1tyya8n items-center flex-row flex-nowrap gap-[14px] place-content-center [overflow:var(--overflow-clip-fallback,clip)] [box-shadow:none] [opacity:1]" style={{ "--border-bottom-width": "0px", "--border-color": "rgba(0, 0, 0, 0)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backdropFilter: "none", backgroundColor: "var(--token-c4292030-9fd4-42c4-ba03-e80ef7cad808)" } as CSSProperties} data-framer-name="Primary" href="/quote">
                    <div className="framer-zkrehv flex-none [z-index:1] [opacity:0]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
                    <div className="framer-c90kcw select-none [z-index:2] [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                      <p className="framer-text framer-styles-preset-19duuqa" dir="auto">Request a quote</p>
                    </div>
                    <div className="framer-zulm5s items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [z-index:2] [opacity:1]">
                      <div className="framer-9f3ecb flex-none [opacity:1]" style={{ backgroundColor: "var(--token-4f569948-1841-4708-8bbf-ac3b1b0627aa)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="framer-1a3aqay items-start [gap:0] [place-content:flex-start] will-change-transform [opacity:1]" style={{ transform: "none" }} data-border="true">
              <div className="ssr-variant">
                <div className="framer-9ajl54-container flex-none">
                  <div className="framer-2QOht framer-n6NnA framer-fyJ5e framer-1rig5qs items-start flex-col flex-nowrap gap-[14px] [overflow:var(--overflow-clip-fallback,clip)] [place-content:flex-start] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5b0a3aea-f48c-4a98-87fd-fcc9ae7fb4e8)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backgroundColor: "rgba(255, 255, 255, 0)", width: "100%" } as CSSProperties} data-border="true" data-framer-name="Closed" tabIndex={0} role="button" aria-expanded="{open}" onClick={(event) => toggleImportedFaq(event.currentTarget)} onKeyDown={(event) => handleImportedFaqKeyDown(event, toggleImportedFaq)}>
                    <div className="framer-3oa0l9 items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start [opacity:1]">
                      <div className="framer-18kxl6r [word-break:break-word] [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                        <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">What files do you need for a quote?</h4>
                      </div>
                      <div className="framer-ko7v4r items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", transform: "none" } as CSSProperties} data-border="true">
                        <div className="framer-1lt9837 flex-none [opacity:1]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/83e766ebeef878b3-bf188044e06c3fb25c5e6af77c0740c4.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                      </div>
                    </div>
                    <div className="framer-zdqu8q" data-framer-name="Answer" hidden>
                      <p className="framer-text framer-styles-preset-bem8xy" dir="auto">A 3D model (STEP or IGES) and a PDF drawing with tolerances, material and finish. If you only have a drawing, that works too.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant">
                <div className="framer-1lgk18b-container flex-none">
                  <div className="framer-2QOht framer-n6NnA framer-fyJ5e framer-1rig5qs items-start flex-col flex-nowrap gap-[14px] [overflow:var(--overflow-clip-fallback,clip)] [place-content:flex-start] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5b0a3aea-f48c-4a98-87fd-fcc9ae7fb4e8)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backgroundColor: "rgba(255, 255, 255, 0)", width: "100%" } as CSSProperties} data-border="true" data-framer-name="Closed" tabIndex={0} role="button" aria-expanded="{open}" onClick={(event) => toggleImportedFaq(event.currentTarget)} onKeyDown={(event) => handleImportedFaqKeyDown(event, toggleImportedFaq)}>
                    <div className="framer-3oa0l9 items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start [opacity:1]">
                      <div className="framer-18kxl6r [word-break:break-word] [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                        <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">Is there a minimum order?</h4>
                      </div>
                      <div className="framer-ko7v4r items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", transform: "none" } as CSSProperties} data-border="true">
                        <div className="framer-1lt9837 flex-none [opacity:1]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/83e766ebeef878b3-bf188044e06c3fb25c5e6af77c0740c4.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                      </div>
                    </div>
                    <div className="framer-zdqu8q" data-framer-name="Answer" hidden>
                      <p className="framer-text framer-styles-preset-bem8xy" dir="auto">No. We make single prototypes and runs of 20,000. Very small orders carry a setup charge, and we will tell you what it is up front.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant">
                <div className="framer-1ewrzol-container flex-none">
                  <div className="framer-2QOht framer-n6NnA framer-fyJ5e framer-1rig5qs items-start flex-col flex-nowrap gap-[14px] [overflow:var(--overflow-clip-fallback,clip)] [place-content:flex-start] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5b0a3aea-f48c-4a98-87fd-fcc9ae7fb4e8)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backgroundColor: "rgba(255, 255, 255, 0)", width: "100%" } as CSSProperties} data-border="true" data-framer-name="Closed" tabIndex={0} role="button" aria-expanded="{open}" onClick={(event) => toggleImportedFaq(event.currentTarget)} onKeyDown={(event) => handleImportedFaqKeyDown(event, toggleImportedFaq)}>
                    <div className="framer-3oa0l9 items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start [opacity:1]">
                      <div className="framer-18kxl6r [word-break:break-word] [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                        <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">How long does a quote take?</h4>
                      </div>
                      <div className="framer-ko7v4r items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", transform: "none" } as CSSProperties} data-border="true">
                        <div className="framer-1lt9837 flex-none [opacity:1]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/83e766ebeef878b3-bf188044e06c3fb25c5e6af77c0740c4.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                      </div>
                    </div>
                    <div className="framer-zdqu8q" data-framer-name="Answer" hidden>
                      <p className="framer-text framer-styles-preset-bem8xy" dir="auto">Most quotes go out within 48 hours. Complex assemblies or exotic materials can take three to four days.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant">
                <div className="framer-11yox23-container flex-none">
                  <div className="framer-2QOht framer-n6NnA framer-fyJ5e framer-1rig5qs items-start flex-col flex-nowrap gap-[14px] [overflow:var(--overflow-clip-fallback,clip)] [place-content:flex-start] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5b0a3aea-f48c-4a98-87fd-fcc9ae7fb4e8)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backgroundColor: "rgba(255, 255, 255, 0)", width: "100%" } as CSSProperties} data-border="true" data-framer-name="Closed" tabIndex={0} role="button" aria-expanded="{open}" onClick={(event) => toggleImportedFaq(event.currentTarget)} onKeyDown={(event) => handleImportedFaqKeyDown(event, toggleImportedFaq)}>
                    <div className="framer-3oa0l9 items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start [opacity:1]">
                      <div className="framer-18kxl6r [word-break:break-word] [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                        <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">Can you sign an NDA?</h4>
                      </div>
                      <div className="framer-ko7v4r items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", transform: "none" } as CSSProperties} data-border="true">
                        <div className="framer-1lt9837 flex-none [opacity:1]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/83e766ebeef878b3-bf188044e06c3fb25c5e6af77c0740c4.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                      </div>
                    </div>
                    <div className="framer-zdqu8q" data-framer-name="Answer" hidden>
                      <p className="framer-text framer-styles-preset-bem8xy" dir="auto">Yes, before you send anything. We also handle ITAR-controlled drawings and data under our NIST 800-171 controls.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant">
                <div className="framer-16m5cau-container flex-none">
                  <div className="framer-2QOht framer-n6NnA framer-fyJ5e framer-1rig5qs items-start flex-col flex-nowrap gap-[14px] [overflow:var(--overflow-clip-fallback,clip)] [place-content:flex-start] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5b0a3aea-f48c-4a98-87fd-fcc9ae7fb4e8)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backgroundColor: "rgba(255, 255, 255, 0)", width: "100%" } as CSSProperties} data-border="true" data-framer-name="Closed" tabIndex={0} role="button" aria-expanded="{open}" onClick={(event) => toggleImportedFaq(event.currentTarget)} onKeyDown={(event) => handleImportedFaqKeyDown(event, toggleImportedFaq)}>
                    <div className="framer-3oa0l9 items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start [opacity:1]">
                      <div className="framer-18kxl6r [word-break:break-word] [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                        <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">What inspection comes with my parts?</h4>
                      </div>
                      <div className="framer-ko7v4r items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", transform: "none" } as CSSProperties} data-border="true">
                        <div className="framer-1lt9837 flex-none [opacity:1]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/83e766ebeef878b3-bf188044e06c3fb25c5e6af77c0740c4.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                      </div>
                    </div>
                    <div className="framer-zdqu8q" data-framer-name="Answer" hidden>
                      <p className="framer-text framer-styles-preset-bem8xy" dir="auto">Every order ships with a certificate of conformance and material certs. First article reports and CMM data are available on request and standard for aerospace.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="ssr-variant">
                <div className="framer-1gpd75y-container flex-none">
                  <div className="framer-2QOht framer-n6NnA framer-fyJ5e framer-1rig5qs items-start flex-col flex-nowrap gap-[14px] [overflow:var(--overflow-clip-fallback,clip)] [place-content:flex-start] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5b0a3aea-f48c-4a98-87fd-fcc9ae7fb4e8)", "--border-left-width": "0px", "--border-right-width": "0px", "--border-style": "solid", "--border-top-width": "0px", backgroundColor: "rgba(255, 255, 255, 0)", width: "100%" } as CSSProperties} data-border="true" data-framer-name="Closed" tabIndex={0} role="button" aria-expanded="{open}" onClick={(event) => toggleImportedFaq(event.currentTarget)} onKeyDown={(event) => handleImportedFaqKeyDown(event, toggleImportedFaq)}>
                    <div className="framer-3oa0l9 items-center flex-none flex-row flex-nowrap gap-[24px] content-center justify-start [opacity:1]">
                      <div className="framer-18kxl6r [word-break:break-word] [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                        <h4 className="framer-text framer-styles-preset-o717sz" dir="auto">Do you ship outside the US?</h4>
                      </div>
                      <div className="framer-ko7v4r items-center flex-none flex-row flex-nowrap place-content-center [gap:0] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "var(--token-5939b6e8-c7b7-4183-b364-1cb96b31a577)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", transform: "none" } as CSSProperties} data-border="true">
                        <div className="framer-1lt9837 flex-none [opacity:1]" style={{ backgroundColor: "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)", mask: "url(\"/site-assets/83e766ebeef878b3-bf188044e06c3fb25c5e6af77c0740c4.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                      </div>
                    </div>
                    <div className="framer-zdqu8q" data-framer-name="Answer" hidden>
                      <p className="framer-text framer-styles-preset-bem8xy" dir="auto">Yes, to Canada and Mexico every week and further on request. Parts under ITAR stay in the US.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivRFQBand() {
  return (
    <div className="framer-1na71vo items-center flex-none flex-col flex-nowrap content-center justify-start [gap:0]">
      <div className="framer-can7f3 items-center flex-none flex-col flex-nowrap max-w-[1360px] content-center justify-start [gap:0]" data-border="true">
        <div className="framer-ipm0mc items-start flex-none flex-col flex-nowrap max-w-[1300px] [gap:0] [place-content:flex-start]">
          <div className="framer-98nt8g">
            <div className="framer-19k1yb6 items-start gap-[36px] [place-content:flex-start]">
              <div className="framer-2e5qir max-w-[720px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <h2 className="framer-text framer-styles-preset-1vseiqq" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Send a drawing. Get a quote in 48 hours.</h2>
              </div>
              <div className="framer-6n7czj max-w-[560px] [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-10phdwi" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">STEP, IGES, PDF or DXF. We sign your NDA before you send anything, and an engineer reads every request.</p>
              </div>
              <div className="framer-yjiwt2 items-center content-center justify-start">
                <div className="framer-1gjsxih-container flex-none">
                  <a className="framer-88byc framer-Emiik framer-1c9ggc7 framer-v-1bwsvsr framer-1tyya8n items-center flex-row flex-nowrap gap-[14px] place-content-center [overflow:var(--overflow-clip-fallback,clip)] [box-shadow:none] [opacity:1]" style={{ "--border-bottom-width": "1px", "--border-color": "rgba(238, 235, 228, 0.4)", "--border-left-width": "1px", "--border-right-width": "1px", "--border-style": "solid", "--border-top-width": "1px", backdropFilter: "blur(10px)", backgroundColor: "rgba(238, 235, 228, 0.12)" } as CSSProperties} data-border="true" href="tel:+18155550187" target="_blank">
                    <div className="framer-zkrehv flex-none [z-index:1] [opacity:0]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
                    <div className="framer-c90kcw select-none [z-index:2] [opacity:1]" style={{ "--extracted-r6o4lv": "rgb(238, 235, 228)", transform: "none" } as CSSProperties} data-framer-component-type="RichTextContainer">
                      <p className="framer-text framer-styles-preset-19duuqa" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--extracted-r6o4lv, rgb(238, 235, 228))" } as CSSProperties} dir="auto">Call (815) 555-0187</p>
                    </div>
                    <div className="framer-zulm5s items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [z-index:2] [opacity:1]">
                      <div className="framer-9f3ecb flex-none [opacity:1]" style={{ backgroundColor: "rgb(238, 235, 228)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                    </div>
                  </a>
                </div>
              </div>
            </div>
            <div className="framer-156tb7y items-start flex-none flex-col flex-nowrap gap-[24px] [place-content:flex-start]">
              <form className="framer-1gt8hqs items-start flex-none flex-col flex-nowrap gap-[16px] [padding:0] [place-content:flex-start]">
                <div className="framer-irun25 items-start gap-[16px] [place-content:flex-start]">
                  <div className="framer-c1iaud items-start gap-[8px] [place-content:flex-start]">
                    <div className="framer-1qawi6q" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                      <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)" } as CSSProperties} dir="auto">Full name</p>
                    </div>
                    <div className="framer-form-text-input framer-form-input-wrapper framer-1j7pjpi framer-form-text-input-type items-center [overflow:hidden]">
                      <input className="framer-form-input framer-form-input-empty flex-1 text-ellipsis [letter-spacing:var(--framer-input-font-letter-spacing)] [line-height:var(--framer-input-font-line-height)] [min-width:0]" type="text" required name="Name" placeholder="Rachel Moreno" defaultValue="" />
                    </div>
                  </div>
                  <div className="framer-1vcekce items-start gap-[8px] [place-content:flex-start]">
                    <div className="framer-10rcrqh" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                      <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)" } as CSSProperties} dir="auto">Company</p>
                    </div>
                    <div className="framer-form-text-input framer-form-input-wrapper framer-6xs591 framer-form-text-input-type items-center [overflow:hidden]">
                      <input className="framer-form-input framer-form-input-empty flex-1 text-ellipsis [letter-spacing:var(--framer-input-font-letter-spacing)] [line-height:var(--framer-input-font-line-height)] [min-width:0]" type="text" required name="Company" placeholder="Company name" defaultValue="" />
                    </div>
                  </div>
                </div>
                <div className="framer-kc28pu items-start gap-[16px] [place-content:flex-start]">
                  <div className="framer-hn59pn items-start gap-[8px] [place-content:flex-start]">
                    <div className="framer-qnsym4" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                      <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)" } as CSSProperties} dir="auto">Email</p>
                    </div>
                    <div className="framer-form-text-input framer-form-input-wrapper framer-aopm5r items-center [overflow:hidden]">
                      <input className="framer-form-input framer-form-input-empty flex-1 text-ellipsis [letter-spacing:var(--framer-input-font-letter-spacing)] [line-height:var(--framer-input-font-line-height)] [min-width:0]" type="email" required name="Email" placeholder="you@company.com" defaultValue="" />
                    </div>
                  </div>
                  <div className="framer-1hnh1xz items-start gap-[8px] [place-content:flex-start]">
                    <div className="framer-1lh0cjr" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                      <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)" } as CSSProperties} dir="auto">Phone</p>
                    </div>
                    <div className="framer-form-text-input framer-form-input-wrapper framer-jnipgw items-center [overflow:hidden]">
                      <input className="framer-form-input framer-form-input-empty flex-1 text-ellipsis [letter-spacing:var(--framer-input-font-letter-spacing)] [line-height:var(--framer-input-font-line-height)] [min-width:0]" type="tel" name="Phone" placeholder="(815) 555-0100" defaultValue="" />
                    </div>
                  </div>
                </div>
                <div className="framer-9uqsyh items-start flex-none flex-col flex-nowrap gap-[8px] [place-content:flex-start]">
                  <div className="framer-rv17ga" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)" } as CSSProperties} dir="auto">Link to your drawing</p>
                  </div>
                  <div className="framer-form-text-input framer-form-input-wrapper framer-1j7e8l2 items-center [overflow:hidden]">
                    <input className="framer-form-input framer-form-input-empty flex-1 text-ellipsis [letter-spacing:var(--framer-input-font-letter-spacing)] [line-height:var(--framer-input-font-line-height)] [min-width:0]" type="url" required name="Drawing link" placeholder="Dropbox, Google Drive or WeTransfer link" defaultValue="" />
                  </div>
                </div>
                <div className="framer-nfcndz items-start flex-none flex-col flex-nowrap gap-[8px] [place-content:flex-start]">
                  <div className="framer-1yxrrwt" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)" } as CSSProperties} dir="auto">Notes</p>
                  </div>
                  <div className="framer-form-text-input framer-form-input-wrapper framer-10zfgjy framer-form-textarea-input-type items-center flex-none [overflow:hidden]">
                    <textarea className="framer-form-input flex-1 text-ellipsis [letter-spacing:var(--framer-input-font-letter-spacing)] [line-height:var(--framer-input-font-line-height)] [max-height:inherit] [min-height:inherit] [min-width:0] [resize:var(--framer-textarea-resize)]" name="Notes" placeholder="Material, quantity, the tolerances that matter" />
                  </div>
                </div>
                <div className="ssr-variant">
                  <div className="framer-i90tbf-container flex-none">
                    <button className="framer-3OdY7 framer-Emiik framer-fllpt5 items-center flex-row flex-nowrap gap-[14px] place-content-center [overflow:var(--overflow-clip-fallback,clip)] [padding:0_22px] [box-shadow:none] [opacity:1]" style={{ backgroundColor: "var(--token-c4292030-9fd4-42c4-ba03-e80ef7cad808)", width: "100%" }} type="submit" data-reset="button">
                      <div className="framer-mpqebw flex-none [z-index:1] [opacity:0]" style={{ backgroundColor: "rgb(255, 255, 255)" }} />
                      <div className="framer-6ikwcp select-none [z-index:2] [opacity:1]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                        <p className="framer-text framer-styles-preset-19duuqa" dir="auto">Send request</p>
                      </div>
                      <div className="framer-2fglna flex-none [z-index:2] [opacity:1]" style={{ backgroundColor: "var(--token-4f569948-1841-4708-8bbf-ac3b1b0627aa)", mask: "url(\"/site-assets/71c43eae7a81f5f1-73a3cec02732adb6adff1e6ff48d8b9b.png\") center center / cover no-repeat alpha" } as CSSProperties} data-framer-name="Glyph" />
                    </button>
                  </div>
                </div>
                <input style={{ position: "absolute", transform: "scale(0)" }} type="text" name="website" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" defaultValue="" />
                <input style={{ position: "absolute", transform: "scale(0)" }} type="text" name="company" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" defaultValue="" />
                <input style={{ position: "absolute", transform: "scale(0)" }} type="text" name="message" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" defaultValue="" />
                <input style={{ position: "absolute", transform: "scale(0)" }} type="text" name="subject" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" defaultValue="" />
                <input style={{ position: "absolute", transform: "scale(0)" }} type="text" name="title" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" defaultValue="" />
                <input style={{ position: "absolute", transform: "scale(0)" }} type="text" name="description" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" defaultValue="" />
                <input style={{ position: "absolute", transform: "scale(0)" }} type="text" name="feedback" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" defaultValue="" />
                <input style={{ position: "absolute", transform: "scale(0)" }} type="text" name="notes" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" defaultValue="" />
                <input style={{ position: "absolute", transform: "scale(0)" }} type="text" name="details" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" defaultValue="" />
                <input style={{ position: "absolute", transform: "scale(0)" }} type="text" name="remarks" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" defaultValue="" />
                <input style={{ position: "absolute", transform: "scale(0)" }} type="text" name="comments" tabIndex={-1} autoComplete="one-time-code" aria-hidden="true" defaultValue="" />
              </form>
              <div className="framer-11pelzv [@media(max-width:809.98px)]:gap-[8px]">
                <div className="framer-fj17np" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                  <p className="framer-text framer-styles-preset-djmrnw" dir="auto">Reply within 48 hours. NDA on request.</p>
                </div>
                <a className="framer-f0jnic framer-lux5qc items-center flex-none flex-row flex-nowrap gap-[10px] content-center justify-start [will-change:var(--framer-will-change-effect-override,transform)]" href="/quote">
                  <div className="framer-481ojq select-none" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                    <p className="framer-text framer-styles-preset-1tzmh1v" style={{ "--framer-text-color": "var(--token-ab9822d0-6a79-4eff-a76c-5dce717d8ba4)" } as CSSProperties} dir="auto">Full quote form</p>
                  </div>
                  <div className="framer-p1jvv2 flex-none" data-framer-name="Glyph" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivTitleBlock() {
  return (
    <div className="framer-1uy3350 items-start flex-none flex-col flex-nowrap [gap:0] [place-content:flex-start]" data-border="true">
      <div className="framer-1mrf2y6 items-start [gap:0] [place-content:flex-start]" data-border="true">
        <div className="framer-1phey8i items-start flex-none flex-col flex-nowrap gap-[28px] [place-content:flex-start]" data-border="true">
          <a className="framer-y47i0j framer-186p5ya items-center flex-none flex-row flex-nowrap gap-[10px] content-center justify-start" data-framer-page-link-current="true" href="/">
            <div className="framer-izkaq9 flex-none">
              <div className="framer-2p5alh flex-none" data-framer-name="Bar Mark" />
              <div className="framer-1e5vvtg flex-none" />
            </div>
            <div className="framer-1d4l04g" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-1isv9sg" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Datum</p>
            </div>
          </a>
          <div className="framer-13o2vb9 [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-bem8xy" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Precision machining, fabrication and assembly for teams that build hard things. Since 1987.</p>
          </div>
          <div className="framer-xylcfr items-start flex-none flex-col flex-nowrap gap-[4px] [place-content:flex-start]">
            <div className="framer-i04gtz [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-bem8xy" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Datum Precision Manufacturing</p>
            </div>
            <div className="framer-s10gzr [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-bem8xy" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">2210 Harrison Avenue</p>
            </div>
            <div className="framer-1bdnu3x [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-bem8xy" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Rockford, IL 61104</p>
            </div>
          </div>
          <div className="framer-18n47su [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">42.2553° N, 89.0734° W</p>
          </div>
        </div>
        <div className="framer-10mvb7q justify-center [gap:0]">
          <div className="framer-a3e0qw items-start flex-none flex-col flex-nowrap gap-[12px] [place-content:flex-start] [place-self:start]">
            <div className="framer-xkpyh0 [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Capabilities</p>
            </div>
            <a className="framer-mpnu9i framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/capabilities/cnc-milling">
              <div className="framer-y8bu3x" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">CNC milling</p>
              </div>
            </a>
            <a className="framer-1jdsuno framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/capabilities/cnc-turning">
              <div className="framer-1gwhq3h" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">CNC turning</p>
              </div>
            </a>
            <a className="framer-c1bbt9 framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/capabilities/sheet-metal">
              <div className="framer-f0wnn3" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Sheet metal</p>
              </div>
            </a>
            <a className="framer-14tzdpm framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/capabilities/welding-fabrication">
              <div className="framer-14zu3nr" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Welding</p>
              </div>
            </a>
            <a className="framer-1v6jdi3 framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/capabilities/assembly">
              <div className="framer-8rpg5d" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Assembly</p>
              </div>
            </a>
            <a className="framer-1vm39oc framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/capabilities/finishing">
              <div className="framer-kzp1kk" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Finishing</p>
              </div>
            </a>
          </div>
          <div className="framer-1xuxb3y items-start flex-none flex-col flex-nowrap gap-[12px] [place-content:flex-start] [place-self:start]">
            <div className="framer-th8lkv [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Company</p>
            </div>
            <a className="framer-1vqzbka framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/about">
              <div className="framer-114m4in" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">About</p>
              </div>
            </a>
            <a className="framer-146wxoz framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/quality">
              <div className="framer-ytouip" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Quality</p>
              </div>
            </a>
            <a className="framer-fgeuq9 framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/equipment">
              <div className="framer-vwj6pl" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Equipment</p>
              </div>
            </a>
            <a className="framer-1i4ouw4 framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/projects">
              <div className="framer-1ao8g9m" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Projects</p>
              </div>
            </a>
            <a className="framer-1tpu7w2 framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/careers">
              <div className="framer-10oeunl" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Careers</p>
              </div>
            </a>
            <a className="framer-nudo8b framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/news">
              <div className="framer-1u66qpt" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">News</p>
              </div>
            </a>
          </div>
          <div className="framer-144qoj3 items-start flex-none flex-col flex-nowrap gap-[12px] [place-content:flex-start] [place-self:start]">
            <div className="framer-grs0je [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Contact</p>
            </div>
            <a className="framer-573uxw framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="tel:+18155550187" target="_blank">
              <div className="framer-pxozil" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">(815) 555-0187</p>
              </div>
            </a>
            <a className="framer-w72kr2 framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="mailto:quotes@datumprecision.com" target="_blank">
              <div className="framer-3065re" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Email the shop</p>
              </div>
            </a>
            <a className="framer-1vayp05 framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/quote">
              <div className="framer-1t7slmd" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Request a quote</p>
              </div>
            </a>
            <a className="framer-149ahov framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/contact">
              <div className="framer-1ctnfav" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
                <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Visit the shop</p>
              </div>
            </a>
            <div className="framer-1arz1gy [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">Mon to Fri, 6am to 11pm</p>
            </div>
          </div>
          <div className="framer-1quf0g0 items-start flex-none flex-col flex-nowrap gap-[12px] [place-content:flex-start] [place-self:start]">
            <div className="framer-lr6ona [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-oo1dpc" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Certified</p>
            </div>
            <div className="framer-x2c7rh [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">ISO 9001:2015</p>
            </div>
            <div className="framer-12eujj2 [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">AS9100D</p>
            </div>
            <div className="framer-o85v1k [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">ITAR</p>
            </div>
            <div className="framer-1oex9a5 [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
              <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-ebeceee8-6957-463a-9808-d06460c5b28f)" } as CSSProperties} dir="auto">NIST 800-171</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ImportedDivBottomBar() {
  return (
    <div className="framer-1pdyxz0">
      <div className="framer-1o0yd7q [word-break:break-word]" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
        <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-alignment": "start", "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">© 2026 Datum Precision. Built to the drawing, checked twice, shipped on time.</p>
      </div>
      <div className="framer-prttd8 items-center flex-none flex-row flex-nowrap gap-[20px] content-center justify-start">
        <a className="framer-fy5vrq framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/privacy">
          <div className="framer-1it3mrj" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Privacy</p>
          </div>
        </a>
        <a className="framer-o4q50e framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/terms">
          <div className="framer-b05kho" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Terms</p>
          </div>
        </a>
        <a className="framer-1jmt65r framer-186p5ya items-center flex-none flex-row flex-nowrap content-center justify-start [gap:0] [will-change:var(--framer-will-change-effect-override,transform)]" href="/style-guide">
          <div className="framer-1ce6lwm" style={{ transform: "none" }} data-framer-component-type="RichTextContainer">
            <p className="framer-text framer-styles-preset-djmrnw" style={{ "--framer-text-color": "var(--token-9aec72f7-f3f6-4244-a731-909dcb002db1)" } as CSSProperties} dir="auto">Style guide</p>
          </div>
        </a>
      </div>
    </div>
  );
}


function useImportedLayout() {
  useEffect(() => {
    const loopingVideos = Array.from(
      document.querySelectorAll<HTMLVideoElement>("video[loop]:not([autoplay]):not([controls])"),
    )
      .filter((video) => video.muted && !video.closest("[data-site-import-carousel-store]"))
      .slice(0, 32);
    const videoObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      }
    });
    loopingVideos.forEach((video) => videoObserver.observe(video));
    return () => {
      videoObserver.disconnect();
      loopingVideos.forEach((video) => video.pause());
    };
  }, []);
}

function subscribeMobile(onChange: () => void) {
  const query = matchMedia("(max-width: 767px)");
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
