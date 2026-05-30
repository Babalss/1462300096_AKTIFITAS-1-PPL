const { login } = require("../src/login");

describe("Validasi Login", () => {
  test("username dan password benar menghasilkan Login Berhasil", () => {
    expect(login("muhammad iqbal alghozi", "1462300096")).toBe("Login Berhasil");
  });

  test("username salah menghasilkan Username Salah", () => {
    expect(login("iqbal", "1462300096")).toBe("Username Salah");
  });

  test("password salah menghasilkan Password Salah", () => {
    expect(login("muhammad iqbal alghozi", "12345")).toBe("Password Salah");
  });
});
