function isLoggedIn() {
  return !!localStorage.getItem("acrm-vip-user");
}
export default isLoggedIn;
