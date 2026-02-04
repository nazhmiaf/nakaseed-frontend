export const formatRupiah = (value = 0, options = {}) => {
  const {
    withSymbol = true,
    fraction = 0,
  } = options;

  const formatted = new Intl.NumberFormat("id-ID", {
    style: withSymbol ? "currency" : "decimal",
    currency: "IDR",
    minimumFractionDigits: fraction,
    maximumFractionDigits: fraction,
  }).format(value);

  return formatted;
};
