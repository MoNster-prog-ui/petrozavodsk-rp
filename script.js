const SUPABASE_URL = "https://monster-prog-ui.github.io/petrozavodsk-rp/#forum";
const SUPABASE_KEY = "sb_publishable_wjPCFVaekKvVy4km1Ju0zw_lsVWx_2p";

const supabase = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);

const loginBtn = document.getElementById("loginBtn");
const loginNotice = document.getElementById("loginNotice");

loginBtn.addEventListener("click", async () => {
  loginBtn.disabled = true;
  loginNotice.textContent = "Переходим в Discord...";

  const { error } = await supabase.auth.signInWithOAuth({
    provider: "discord",
    options: {
      redirectTo: window.location.origin + window.location.pathname
    }
  });

  if (error) {
    loginNotice.textContent = "Ошибка входа: " + error.message;
    loginBtn.disabled = false;
  }
});

async function checkLogin() {
  const { data, error } = await supabase.auth.getSession();

  if (error) {
    loginNotice.textContent = "Не удалось проверить авторизацию.";
    return;
  }

  if (data.session) {
    loginNotice.textContent =
      "Вы вошли через Discord: " +
      (data.session.user.user_metadata.full_name ||
       data.session.user.email ||
       "Игрок");
    loginBtn.textContent = "Вы авторизованы";
    loginBtn.disabled = true;
  }
}

checkLogin();
