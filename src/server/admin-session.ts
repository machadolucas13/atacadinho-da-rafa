export async function isAdminAuthenticated(): Promise<boolean> {
  // The admin panel is disabled for all sessions.
  return false;
}
