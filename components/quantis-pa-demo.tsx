"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

type Phase = "greet" | "chat";
type AiState = "idle" | "listening" | "thinking" | "answered";

export function QuantisPaDemo() {
  const t = useTranslations("quantisPa.demo");
  const tAi = useTranslations("assistant");
  const steps = t.raw("steps") as string[];
  const stepCount = steps.length;
  const greeting = t("greeting");
  const userMsg = t("user");
  const answer = t("answer");

  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<Phase>("greet");
  const [greetText, setGreetText] = useState(greeting);
  const [userText, setUserText] = useState("");
  const [stepIdx, setStepIdx] = useState(-1);
  const [showAnswer, setShowAnswer] = useState(false);
  const [ai, setAi] = useState<AiState>("idle");
  const [typing, setTyping] = useState<"greet" | "user" | null>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || reduced) return;
    let cancelled = false;
    const timers: number[] = [];
    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timers.push(window.setTimeout(resolve, ms));
      });
    const typeInto = async (text: string, set: (v: string) => void) => {
      for (let i = 1; i <= text.length; i += 1) {
        if (cancelled) return;
        set(text.slice(0, i));
        await wait(32);
      }
    };

    const run = async () => {
      while (!cancelled) {
        setPhase("greet");
        setAi("idle");
        setGreetText("");
        setUserText("");
        setStepIdx(-1);
        setShowAnswer(false);
        await wait(600);
        setTyping("greet");
        await typeInto(greeting, setGreetText);
        setTyping(null);
        await wait(1700);
        if (cancelled) return;
        setPhase("chat");
        setAi("listening");
        await wait(1200);
        setTyping("user");
        await typeInto(userMsg, setUserText);
        setTyping(null);
        await wait(400);
        if (cancelled) return;
        setAi("thinking");
        for (let i = 0; i < stepCount; i += 1) {
          if (cancelled) return;
          setStepIdx(i);
          await wait(1000);
        }
        setStepIdx(stepCount);
        await wait(300);
        if (cancelled) return;
        setShowAnswer(true);
        setAi("answered");
        await wait(6500);
        if (cancelled) return;
        setPhase("greet");
        setAi("idle");
        await wait(1100);
      }
    };

    void run();
    return () => {
      cancelled = true;
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [visible, reduced, greeting, userMsg, stepCount]);

  const vPhase: Phase = reduced ? "chat" : phase;
  const vUser = reduced ? userMsg : userText;
  const vStepIdx = reduced ? stepCount : stepIdx;
  const vAnswer = reduced ? true : showAnswer;
  const vAi: AiState = reduced ? "answered" : ai;
  const vTyping = reduced ? null : typing;

  return (
    <>
      <div ref={rootRef} className="qd" data-phase={vPhase} aria-hidden="true">
        <div className="qd-q">
          <p className="qd-bubble">
            <span>{greetText}</span>
            {vTyping === "greet" ? <span className="qd-caret" /> : null}
          </p>
          <div
            className="quantis-float quantis-float--demo"
            data-state="idle"
            data-ai-state={vAi}
          >
            <span className="quantis-float-core">
              <span className="quantis-float-stars" />
              <span className="quantis-float-mark">
                <Image
                  src="/quantis/quantis-mark-512.webp"
                  alt=""
                  width={512}
                  height={512}
                  sizes="200px"
                  draggable={false}
                  preload
                />
              </span>
            </span>
          </div>
        </div>

        <div className="qd-card">
          <div className="qd-card-inner">
            <div className="qd-head">
              <Image
                src="/quantis/quantis-mark.webp"
                alt=""
                width={24}
                height={24}
                className="qd-avatar"
              />
              <span className="qd-title">{tAi("title")}</span>
            </div>
            <div className="qd-body">
              {reduced ? <p className="qd-msg qd-msg-bot">{greeting}</p> : null}
              {vUser ? (
                <p className="qd-msg qd-msg-user">
                  {vUser}
                  {vTyping === "user" ? <span className="qd-caret" /> : null}
                </p>
              ) : null}
              {vStepIdx >= 0 ? (
                <ul className="qd-steps">
                  {steps.map((label, i) =>
                    vStepIdx >= i ? (
                      <li
                        key={label}
                        className={vStepIdx > i ? "is-done" : "is-active"}
                      >
                        <span className="qd-step-mark" />
                        {label}
                      </li>
                    ) : null,
                  )}
                </ul>
              ) : null}
              {vAnswer ? (
                <div className="qd-msg qd-msg-bot qd-answer">
                  <p>{answer}</p>
                  <p className="qd-source">{tAi("sourceAi")}</p>
                </div>
              ) : null}
            </div>
            <p className="qd-foot">{t("example")}</p>
          </div>
        </div>
      </div>
      <p className="sr-only">
        {greeting} {t("example")}: {userMsg} {answer}
      </p>
    </>
  );
}
