"use client";

import {
  Root,
  Portal,
  Overlay,
  Content,
  Title,
  Description,
  Cancel,
  Action,
} from "@radix-ui/react-alert-dialog";
import { cn } from "@/app/lib/utils";
import { Button } from "./index";
import { modalContentClassName, modalOverlayClassName } from "./modal";

interface ConfirmModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  variant?: "danger" | "primary";
}

export function ConfirmModal({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  onConfirm,
  variant = "danger",
}: ConfirmModalProps) {
  return (
    <Root open={open} onOpenChange={onOpenChange}>
      <Portal>
        <Overlay className={modalOverlayClassName} />
        <Content className={cn(modalContentClassName, "max-w-sm")}>
          <Title className="text-lg font-bold text-text-primary">
            {title}
          </Title>
          {description && (
            <Description className="mt-2 text-base text-text-muted">
              {description}
            </Description>
          )}
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Cancel asChild>
              <Button variant="secondary" size="lg">
                {cancelLabel}
              </Button>
            </Cancel>
            <Action asChild>
              <Button
                variant={variant}
                size="lg"
                onClick={onConfirm}
              >
                {confirmLabel}
              </Button>
            </Action>
          </div>
        </Content>
      </Portal>
    </Root>
  );
}
