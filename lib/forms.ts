// Kill switch for the contact form. ON unless exactly "false": a missing variable must never
// silently remove the site's only action. Pages are static, so this is read at build time;
// change it and redeploy.
export const formsEnabled = process.env.HEXAEYE_FORMS_ENABLED !== "false"
