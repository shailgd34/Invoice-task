import InputField from "./InputField";
import { useState } from "react";
import calculation from "../utils/calculation";
import { Edit } from "lucide-react";

function InvoiceForm() {
  const [invoices, setInvoices] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);
  const [invoiceData, setInvoiceData] = useState({
    qty: "",
    price: "",
    discountPercent: "",
    discount: "",
    taxPercent: "",
    tax: "",
    totalPrice: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setInvoiceData((prev) => {
      const updatedData = {
        ...prev,
        [name]: value === "" ? "" : Number(value),
      };

      return calculation(updatedData, name);
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Invoice:", invoiceData);
    setInvoices((prev) => [...prev, { ...invoiceData }]);

    setInvoiceData({
      qty: "",
      price: "",
      discountPercent: "",
      discount: "",
      taxPercent: "",
      tax: "",
      totalPrice: "",
    });
  };

  const handleEdit = (e, index) => {
    const { name, value } = e.target;

    setInvoices((prev) =>
      prev.map((item, i) => {
        if (i === index) {
          const updatedData = {
            ...item,
            [name]: Number(value),
          };

          return calculation(updatedData, name);
        }

        return item;
      }),
    );
  };

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6 max-w-6xl mx-auto shadow-md">
      <h2 className="text-xl font-semibold">Create Invoice</h2>

      <p className="mt-1 text-sm text-gray-500">
        Enter your invoice details below.
      </p>

      <form className="mt-6" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <InputField
            label="Qty"
            name="qty"
            value={invoiceData.qty}
            onChange={handleChange}
          />

          <InputField
            label="Price"
            name="price"
            value={invoiceData.price}
            onChange={handleChange}
          />

          <InputField
            label="Discount %"
            name="discountPercent"
            value={invoiceData.discountPercent}
            onChange={handleChange}
          />

          <InputField
            label="Discount"
            name="discount"
            value={invoiceData.discount}
            onChange={handleChange}
          />

          <InputField
            label="Tax %"
            name="taxPercent"
            value={invoiceData.taxPercent}
            onChange={handleChange}
          />

          <InputField
            label="Tax"
            name="tax"
            value={invoiceData.tax}
            onChange={handleChange}
          />

          <InputField
            label="Total Price"
            name="totalPrice"
            value={invoiceData.totalPrice}
            onChange={handleChange}
          />
        </div>

        <div className="mt-6 flex justify-end">
          <button type="submit" className="btn-primary">
            Create Invoice
          </button>
        </div>
      </form>

      <div className="mt-8 overflow-x-auto">
        <h2 className="mb-4 text-xl font-semibold">Invoice List</h2>

        <table className="w-full text-center text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Qty</th>
              <th className="p-3">Price</th>
              <th className="p-3">Discount %</th>
              <th className="p-3">Discount</th>
              <th className="p-3">Tax %</th>
              <th className="p-3">Tax</th>
              <th className="p-3">Total Price</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {invoices.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="p-2">
                  {editingIndex === index ? (
                    <input
                      type="number"
                      name="qty"
                      value={item.qty}
                      onChange={(e) => handleEdit(e, index)}
                      className="w-full border rounded p-2"
                    />
                  ) : (
                    item.qty
                  )}
                </td>

                <td className="p-2">
                  {editingIndex === index ? (
                    <input
                      type="number"
                      name="price"
                      value={item.price}
                      onChange={(e) => handleEdit(e, index)}
                      className="w-full border rounded p-2"
                    />
                  ) : (
                    item.price
                  )}
                </td>

                <td className="p-2">
                  {editingIndex === index ? (
                    <input
                      type="number"
                      name="discountPercent"
                      value={item.discountPercent}
                      onChange={(e) => handleEdit(e, index)}
                      className="w-full border rounded p-2"
                    />
                  ) : (
                    item.discountPercent
                  )}
                </td>

                <td className="p-2">
                  {editingIndex === index ? (
                    <input
                      type="number"
                      name="discount"
                      value={item.discount}
                      onChange={(e) => handleEdit(e, index)}
                      className="w-full border rounded p-2"
                    />
                  ) : (
                    item.discount
                  )}
                </td>

                <td className="p-2">
                  {editingIndex === index ? (
                    <input
                      type="number"
                      name="taxPercent"
                      value={item.taxPercent}
                      onChange={(e) => handleEdit(e, index)}
                      className="w-full border rounded p-2"
                    />
                  ) : (
                    item.taxPercent
                  )}
                </td>

                <td className="p-2">
                  {editingIndex === index ? (
                    <input
                      type="number"
                      name="tax"
                      value={item.tax}
                      onChange={(e) => handleEdit(e, index)}
                      className="w-full border rounded p-2"
                    />
                  ) : (
                    item.tax
                  )}
                </td>

                <td className="p-2">
                  {editingIndex === index ? (
                    <input
                      type="number"
                      name="totalPrice"
                      value={item.totalPrice}
                      onChange={(e) => handleEdit(e, index)}
                      className="w-full border rounded p-2"
                    />
                  ) : (
                    item.totalPrice
                  )}
                </td>

                <td className="p-2">
                  {editingIndex === index ? (
                    <button
                      type="button"
                      onClick={() => setEditingIndex(null)}
                      className="btn-primary cursor-pointer"
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setEditingIndex(index)}
                      aria-label="Edit invoice"
                      className="border rounded px-4 py-2 bg-amber-700 text-white hover:bg-amber-800 transition-colors flex items-center gap-2 cursor-pointer"
                    >
                      <Edit size={16} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default InvoiceForm;
