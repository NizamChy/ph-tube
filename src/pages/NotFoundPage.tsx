import { Link } from "react-router-dom";
import { Message } from "@/components/Message";
import { useTitle } from "@/lib/useTitle";

export const NotFoundPage = () => {
  useTitle("Page not found");
  return (
    <Message title="This page does not exist">
      <Link to="/" className="font-semibold text-play underline">
        See all films
      </Link>
    </Message>
  );
};
