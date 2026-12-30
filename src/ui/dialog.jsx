'use client';
import { Drawer, Modal } from '@heroui/react';

export function Dialog({ open, onClose, title, children }) {
  return (
    <Modal.Backdrop isOpen={open} onOpenChange={(next) => !next && onClose()}>
      <Modal.Container placement="auto" scroll="inside">
        <Modal.Dialog className="w-full sm:max-w-lg">
          <Modal.CloseTrigger />
          <Modal.Header>
            <Modal.Heading className="pr-8 font-display text-xl font-bold">{title}</Modal.Heading>
          </Modal.Header>
          <Modal.Body className="p-1 pt-3 text-base text-foreground">{children}</Modal.Body>
        </Modal.Dialog>
      </Modal.Container>
    </Modal.Backdrop>
  );
}

export function SidePanel({ open, onClose, title, placement = 'right', children }) {
  return (
    <Drawer.Backdrop isOpen={open} onOpenChange={(next) => !next && onClose()}>
      <Drawer.Content placement={placement}>
        <Drawer.Dialog className="flex h-full w-[min(22rem,88vw)] flex-col">
          <Drawer.CloseTrigger />
          <Drawer.Header>
            <Drawer.Heading className="font-display text-xl font-bold">{title}</Drawer.Heading>
          </Drawer.Header>
          <Drawer.Body className="overflow-y-auto pt-4 text-base text-foreground">{children}</Drawer.Body>
        </Drawer.Dialog>
      </Drawer.Content>
    </Drawer.Backdrop>
  );
}
