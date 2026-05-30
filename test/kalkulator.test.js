const { tambah, kurang, kali, bagi } = require("../src/kalkulator");

describe("Kalkulator", () => {
  test("tambah(10, 5) menghasilkan 15", () => {
    expect(tambah(10, 5)).toBe(15);
  });

  test("kurang(10, 5) menghasilkan 5", () => {
    expect(kurang(10, 5)).toBe(5);
  });

  test("kali(10, 5) menghasilkan 50", () => {
    expect(kali(10, 5)).toBe(50);
  });

  test("bagi(10, 5) menghasilkan 2", () => {
    expect(bagi(10, 5)).toBe(2);
  });
});
