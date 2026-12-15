function calculation(data, name) {
  if (name === "totalPrice") {
    const discountRate = 1 - data.discountPercent / 100;
    const taxRate = 1 + data.taxPercent / 100;

    if (data.qty > 0 && discountRate > 0 && taxRate > 0) {
      data.price = data.totalPrice / (data.qty * discountRate * taxRate);
    }
  }
  const amount = data.qty * data.price;

  if (name === "discount" && amount > 0) {
    data.discountPercent = (data.discount / amount) * 100;
  }

  const discount = (amount * data.discountPercent) / 100;

  const taxableAmount = amount - discount;

  if (name === "tax" && taxableAmount > 0) {
    data.taxPercent = (data.tax / taxableAmount) * 100;
  }

  const tax = (taxableAmount * data.taxPercent) / 100;

  const totalPrice = taxableAmount + tax;

  return {
    ...data,
    price: Number(Number(data.price).toFixed(2)),
    discount: Number(discount.toFixed(2)),
    tax: Number(tax.toFixed(2)),
    totalPrice: Number(totalPrice.toFixed(2)),
  };
}

export default calculation;
