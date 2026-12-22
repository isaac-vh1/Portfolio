import { useEffect } from "react";

const SITE_NAME = "Isaac Van Horn";

/** Sets the browser tab title, e.g. "Privacy Policy | Isaac Van Horn". */
export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
  }, [title]);
}
