"use client";
import React, { useState } from "react";
import Card from "./card";
import Icon from "./msIcon";

// Reusable accordion for any { q, a } list — About, Help Center, job/plan
// pages, wherever FAQ content shows up. Single item open at a time.
export default function Faq({ items, defaultOpenIndex = 0, className = "" }) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);

  return (
    <div className={`flex flex-col gap-space-sm ${className}`}>
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <Card
            key={item.q}
            padding="lg"
            hoverLift={false}
            className={open ? "!shadow-card-hover border-primary/25" : ""}
          >
            {/* border-0/bg-transparent/p-0: preflight is off, so browser button defaults would show. */}
            <button
              type="button"
              onClick={() => setOpenIndex(open ? -1 : i)}
              aria-expanded={open}
              className="w-full flex items-center justify-between gap-space-md text-left border-0 bg-transparent p-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-sm"
            >
              <span className={`font-bold transition-colors ${open ? "text-primary" : "text-navy-surface"}`}>{item.q}</span>
              <Icon
                name="expand_more"
                className={`text-[22px] shrink-0 transition-transform duration-300 ${
                  open ? "rotate-180 text-primary" : "text-on-surface-variant"
                }`}
              />
            </button>
            {/* 0fr -> 1fr grid row animates height without measuring. */}
            <div
              className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden" inert={open ? undefined : ""}>
                <p className="text-sm text-on-surface-variant leading-relaxed pt-space-sm m-0">
                  {item.a}
                </p>
              </div>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
