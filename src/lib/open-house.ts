/*
 * Shared between the home-page invitation popup and the registration page.
 *
 * It lives in its own module rather than being exported from AdmissionPopup so
 * the registration page can read it without pulling the popup component — and
 * its logo import — into that page's bundle.
 */

/** sessionStorage flag: the visitor has seen the Open House invitation, or no
    longer needs it. Session-scoped on purpose — a new visit should see the card
    again, but not three times in one sitting. */
export const OPEN_HOUSE_POPUP_SEEN_KEY = "kws:open-house-popup-seen";
