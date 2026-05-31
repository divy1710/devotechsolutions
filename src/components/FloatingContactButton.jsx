import { MessageCircleMore } from "lucide-react";
import Button from "./Button";

export default function FloatingContactButton() {
  return (
    <div className="fixed bottom-6 right-6 z-40">
      <Button
        to="/contact"
        size="md"
        className="shadow-soft"
        ariaLabel="Contact Devotech Solutions"
      >
        <MessageCircleMore className="h-4 w-4" />
        <span className="hidden sm:inline">Contact Us</span>
      </Button>
    </div>
  );
}
