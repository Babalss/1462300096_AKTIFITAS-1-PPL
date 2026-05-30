function login(username, password) {
  const validUsername = "muhammad iqbal alghozi";
  const validPassword = "1462300096";

  if (username !== validUsername) {
    return "Username Salah";
  }

  if (password !== validPassword) {
    return "Password Salah";
  }

  return "Login Berhasil";
}

module.exports = {
  login,
};
