// src/utils/csvLoader.js
const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");

/**
 * Load CSV file and return a Promise resolving to array of SalesRecord
 */
function loadSalesData() {
  const filePath = path.join(__dirname, "..", "..", "data", "sales.csv");

  return new Promise((resolve, reject) => {
    const results = [];
    fs.createReadStream(filePath)
      .pipe(csv())
      .on("data", (row) => {
        try {
          const tagsArray =
            typeof row["Tags"] === "string"
              ? row["Tags"]
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean)
              : [];

          results.push({
            customerId: row["Customer ID"],
            customerName: row["Customer Name"],
            phoneNumber: row["Phone Number"],
            gender: row["Gender"],
            age: Number(row["Age"]) || 0,
            customerRegion: row["Customer Region"],
            customerType: row["Customer Type"],
            productId: row["Product ID"],
            productName: row["Product Name"],
            brand: row["Brand"],
            productCategory: row["Product Category"],
            tags: tagsArray,
            quantity: Number(row["Quantity"]) || 0,
            pricePerUnit: Number(row["Price per Unit"]) || 0,
            discountPercentage: Number(row["Discount Percentage"]) || 0,
            totalAmount: Number(row["Total Amount"]) || 0,
            finalAmount: Number(row["Final Amount"]) || 0,
            date: row["Date"], // assume in parsable format
            paymentMethod: row["Payment Method"],
            orderStatus: row["Order Status"],
            deliveryType: row["Delivery Type"],
            storeId: row["Store ID"],
            storeLocation: row["Store Location"],
            salespersonId: row["Salesperson ID"],
            employeeName: row["Employee Name"]
          });
        } catch (err) {
          console.error("Error parsing row:", err);
        }
      })
      .on("end", () => {
        console.log(`Loaded ${results.length} rows from sales.csv`);
        resolve(results);
      })
      .on("error", (error) => {
        reject(error);
      });
  });
}

module.exports = { loadSalesData };
