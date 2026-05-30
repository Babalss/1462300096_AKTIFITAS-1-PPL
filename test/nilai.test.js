const { konversiNilai } = require("../src/nilai");

describe("Konversi Nilai", () => {
  test("nilai 90 menghasilkan A", () => {
    expect(konversiNilai(90)).toBe("A");
  });

  test("nilai 75 menghasilkan B", () => {
    expect(konversiNilai(75)).toBe("B");
  });

  test("nilai 65 menghasilkan C", () => {
    expect(konversiNilai(65)).toBe("C");
  });

  test("nilai 50 menghasilkan D", () => {
    expect(konversiNilai(50)).toBe("D");
  });

  test("nilai -1 menghasilkan Tidak Valid", () => {
    expect(konversiNilai(-1)).toBe("Tidak Valid");
  });

  test("nilai 120 menghasilkan Tidak Valid", () => {
    expect(konversiNilai(120)).toBe("Tidak Valid");
  });
});
