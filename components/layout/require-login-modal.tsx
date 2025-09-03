"use client";

import { Button } from "@/components/ui/button";
import { useModalStore } from "@/store/modalStore";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { redirect } from "next/navigation";

export function RequireLoginModal() {
  const { loginModalOpen, closeLogin } = useModalStore();

  const onLogin = () => {
    closeLogin();
    redirect("/login");
  };
  const onSignup = () => {
    closeLogin();
    redirect("/signup");
  };

  return (
    <Dialog open={!!loginModalOpen} onOpenChange={closeLogin}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Login Required</DialogTitle>
          <DialogDescription>To continue with this action, please log in or create an account.</DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-4 mt-6">
          <Button className="w-full" onClick={onLogin}>
            Log in
          </Button>
          <Button variant="outline" className="w-full" onClick={onSignup}>
            Sign up
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
