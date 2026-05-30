function konversiNilai(nilai) {
  if (nilai < 0 || nilai > 100) {
    return "Tidak Valid";
  }

  if (nilai >= 85) {
    return "A";
  }

  if (nilai >= 70) {
    return "B";
  }

  if (nilai >= 60) {
    return "C";
  }

  return "D";
}

module.exports = {
  konversiNilai,
};
