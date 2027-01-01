"use client";

import React from "react";
import { Info } from "lucide-react";
import { Provider, Root, Trigger, Portal, Content } from "@radix-ui/react-tooltip";

interface Props {
  text: string;
}

export function InfoTip({ text }: Props) {
  return (
    <Provider delayDuration={0}>
      <Root>
        <Trigger
          type="button"
          aria-label={text}
          className="text-text-muted transition-colors hover:text-text-primary cursor-help"
        >
          <Info size={13} />
        </Trigger>
        <Portal>
          <Content
            sideOffset={6}
            className={`z-50 max-w-60 rounded-lg bg-text-primary px-3 py-1.5 text-xs
              text-bg-primary animate-in fade-in-0 zoom-in-95`}
          >
            {text}
          </Content>
        </Portal>
      </Root>
    </Provider>
  );
}
