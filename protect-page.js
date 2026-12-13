
import { checkLogin } from "./auth.js";

// حماية الصفحة من الزوار غير المسجلين
checkLogin((user) => {
  if (!user) {
    window.location.replace("login.html");
  }
});
