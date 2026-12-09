"use client";

import { useEffect, useRef, useState } from "react";

async function copyToClipboard(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const previousFocus = document.activeElement as HTMLElement | null;
    const field = document.createElement("textarea");
    field.value = value;
    field.readOnly = true;
    field.style.cssText =
      "position:fixed;left:0;top:0;opacity:0;font-size:16px";
    document.body.appendChild(field);
    field.select();
    field.setSelectionRange(0, value.length);
    try {
      return document.execCommand("copy");
    } catch {
      return false;
    } finally {
      field.remove();
      previousFocus?.focus?.({ preventScroll: true });
    }
  }
}

export function ContactsClient() {
  const [status, setStatus] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async (value: string) => {
    const copied = await copyToClipboard(value);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setStatus(copied ? "Скопировано" : "Не удалось скопировать");
    timeoutRef.current = setTimeout(() => {
      setStatus("");
    }, 2200);
  };

  const actionButtonClass =
    "box-border inline-flex h-[46px] min-h-[46px] w-[168px] items-center justify-between gap-[14px] border border-black bg-black px-[16px] text-[12px] font-normal leading-[1.25] tracking-normal text-white transition-[background-color,color] duration-200 hover:bg-white hover:text-black max-[370px]:w-[152px]";

  const directCopyButtonClass =
    "inline-block max-w-full appearance-none justify-self-start border-0 bg-transparent p-0 text-start font-[inherit] text-[clamp(24px,2.5vw,40px)] font-normal leading-[1.13] tracking-[-0.045em] text-inherit break-words select-text transition-opacity duration-200 hover:opacity-55 hover:underline hover:underline-offset-[0.15em] max-[600px]:text-[clamp(23px,6.4vw,31px)]";

  const noteCopyButtonClass =
    "self-start appearance-none border-0 bg-transparent p-0 text-start font-[inherit] text-[11px] leading-[1.4] text-[#777] break-words select-text hover:underline hover:underline-offset-[0.15em]";

  return (
    <section className="bg-white text-black">
      <div className="wrap max-w-[1320px] pt-[clamp(74px,8vw,126px)] pb-[clamp(70px,7vw,118px)] min-[851px]:pt-[clamp(37px,4vw,63px)] min-[851px]:pb-[clamp(35px,3.5vw,59px)] max-[880px]:pt-[76px] max-[880px]:pb-[80px] max-[850px]:pt-[42px] max-[600px]:pb-[58px]">
        <div className="mb-[25px] max-w-[920px] max-[600px]:mb-[20px]">
          <span className="text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em] text-[#666]">
            СВЯЗАТЬСЯ С МАСТЕРСКОЙ · МОСКВА
          </span>
          <h1 className="mt-[18px] mb-[25px] text-[clamp(70px,10vw,148px)] font-normal leading-[0.98] tracking-[-0.075em] max-[600px]:mt-[16px] max-[600px]:mb-[20px] max-[600px]:text-[clamp(56px,14vw,82px)]">
            Контакты
          </h1>
          <p className="m-0 max-w-[670px] text-[clamp(17px,1.65vw,23px)] leading-[1.4] tracking-[-0.02em] max-[600px]:text-[16px] max-[600px]:leading-[1.45]">
            Для обсуждения интерьера, художественного оформления пространства или
            авторской мебели.
          </p>
        </div>

        <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-start gap-[clamp(52px,7vw,115px)] max-[880px]:grid-cols-1 max-[880px]:gap-[66px] max-[600px]:gap-[55px]">
          <div className="grid gap-[clamp(19px,2.25vw,35px)] max-[600px]:gap-[44px]">
            <div className="flex min-w-0 flex-col items-start gap-[16px] max-[600px]:gap-[14px]">
              <span className="text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em] text-[#666]">
                ЭЛЕКТРОННАЯ ПОЧТА
              </span>
              <button
                aria-label="Скопировать dom.kozlovsky@mail.ru"
                className={directCopyButtonClass}
                onClick={() => handleCopy("dom.kozlovsky@mail.ru")}
                title="Скопировать"
                type="button"
              >
                dom.kozlovsky@mail.ru
              </button>
              <a className={actionButtonClass} href="mailto:dom.kozlovsky@mail.ru">
                Написать{" "}
                <span aria-hidden="true" className="flex-none text-[17px] leading-none">
                  ↗
                </span>
              </a>
            </div>

            <div className="flex min-w-0 flex-col items-start gap-[16px] max-[600px]:gap-[14px]">
              <span className="text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em] text-[#666]">
                ТЕЛЕФОН
              </span>
              <div className="grid w-full min-w-0 justify-items-stretch gap-[clamp(18px,2vw,24px)]">
                <div className="flex min-w-0 flex-col items-start gap-[16px] max-[600px]:gap-[14px]">
                  <button
                    aria-label="Скопировать +7 903 726-26-56"
                    className={directCopyButtonClass}
                    onClick={() => handleCopy("+79037262656")}
                    title="Скопировать"
                    type="button"
                  >
                    +7 903 726-26-56
                  </button>
                  <a
                    aria-label="Позвонить по номеру +7 903 726-26-56"
                    className={`${actionButtonClass} text-[15px]`}
                    href="tel:+79037262656"
                  >
                    Позвонить{" "}
                    <span aria-hidden="true" className="flex-none text-[17px] leading-none">
                      ↗
                    </span>
                  </a>
                </div>

                <div className="flex min-w-0 flex-col items-start gap-[16px] max-[600px]:gap-[14px]">
                  <button
                    aria-label="Скопировать +7 903 170-05-86"
                    className={directCopyButtonClass}
                    onClick={() => handleCopy("+79031700586")}
                    title="Скопировать"
                    type="button"
                  >
                    +7 903 170-05-86
                  </button>
                  <a
                    aria-label="Позвонить по номеру +7 903 170-05-86"
                    className={`${actionButtonClass} text-[15px]`}
                    href="tel:+79031700586"
                  >
                    Позвонить{" "}
                    <span aria-hidden="true" className="flex-none text-[17px] leading-none">
                      ↗
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="max-[880px]:max-w-[700px]">
            <span className="mb-[22px] block text-[10px] font-medium uppercase leading-[1.5] tracking-[0.15em] text-[#666]">
              МЕССЕНДЖЕРЫ
            </span>
            <div className="grid gap-[23px] max-[600px]:gap-[22px]">
              <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-[12px_18px] max-[600px]:grid-cols-[1fr_168px] max-[600px]:gap-[12px] max-[370px]:grid-cols-[minmax(0,1fr)_152px]">
                <div className="flex min-w-0 flex-col gap-[5px]">
                  <strong className="text-[clamp(18px,1.8vw,25px)] font-normal leading-[1.18] tracking-[-0.035em] max-[600px]:text-[20px]">
                    Telegram
                  </strong>
                  <button
                    aria-label="Скопировать @vasiliy_kozlovskiy"
                    className={noteCopyButtonClass}
                    onClick={() => handleCopy("@vasiliy_kozlovskiy")}
                    title="Скопировать"
                    type="button"
                  >
                    @vasiliy_kozlovskiy
                  </button>
                </div>
                <a
                  aria-label="Открыть профиль @vasiliy_kozlovskiy в Telegram"
                  className={actionButtonClass}
                  href="https://t.me/vasiliy_kozlovskiy"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Открыть{" "}
                  <span aria-hidden="true" className="flex-none text-[17px] leading-none">
                    ↗
                  </span>
                </a>
              </div>

              <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-[12px_18px] max-[600px]:grid-cols-[1fr_168px] max-[600px]:gap-[12px] max-[370px]:grid-cols-[minmax(0,1fr)_152px]">
                <div className="flex min-w-0 flex-col gap-[5px]">
                  <strong className="text-[clamp(18px,1.8vw,25px)] font-normal leading-[1.18] tracking-[-0.035em] max-[600px]:text-[20px]">
                    WhatsApp
                  </strong>
                  <button
                    aria-label="Скопировать +7 903 170-05-86"
                    className={noteCopyButtonClass}
                    onClick={() => handleCopy("+79031700586")}
                    title="Скопировать"
                    type="button"
                  >
                    +7 903 170-05-86
                  </button>
                </div>
                <a
                  aria-label="Связаться через WhatsApp"
                  className={actionButtonClass}
                  href="https://wa.me/79031700586?s=p"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  Открыть{" "}
                  <span aria-hidden="true" className="flex-none text-[17px] leading-none">
                    ↗
                  </span>
                </a>
              </div>

              <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-[12px_18px] max-[600px]:grid-cols-[1fr_168px] max-[600px]:gap-[12px] max-[370px]:grid-cols-[minmax(0,1fr)_152px]">
                <div className="flex min-w-0 flex-col gap-[5px]">
                  <strong className="text-[clamp(18px,1.8vw,25px)] font-normal leading-[1.18] tracking-[-0.035em] max-[600px]:text-[20px]">
                    MAX
                  </strong>
                  <button
                    aria-label="Скопировать +7 903 170-05-86"
                    className={noteCopyButtonClass}
                    onClick={() => handleCopy("+79031700586")}
                    title="Скопировать"
                    type="button"
                  >
                    +7 903 170-05-86
                  </button>
                </div>
                <button
                  className={actionButtonClass}
                  onClick={() => handleCopy("+79031700586")}
                  type="button"
                >
                  Скопировать номер
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-atomic="true"
        className={`pointer-events-none fixed right-[var(--gutter)] bottom-[calc(16px+env(safe-area-inset-bottom,0px))] z-[120] max-w-[calc(100%-var(--gutter)*2)] border border-[#555] bg-black px-[14px] py-[10px] text-[13px] text-white ${
          status ? "visible" : "invisible"
        }`}
        role="status"
      >
        {status}
      </div>
    </section>
  );
}
