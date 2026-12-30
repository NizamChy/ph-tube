import { useEffect } from "react";

export const useTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} | PH Tube` : "PH Tube";
  }, [title]);
};
