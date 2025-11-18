const csv = require("fast-csv");
const fs = require("fs");
const { Product, Category } = require("../models");

async function processCSV(filePath) {
  return new Promise((resolve, reject) => {
    fs.createReadStream(filePath)
      .pipe(csv.parse({ headers: true }))
      .on("error", (error) => reject(error))
      .on("data", async (row) => {
        try {
          const category = await Category.findOne({
            where: { name: row.category },
          });
          if (category) {
            await Product.create({
              name: row.name,
              price: parseFloat(row.price),
              image: row.image || "",
              categoryId: category.id,
            });
          }
        } catch (err) {
          console.error(err);
        }
      })
      .on("end", (rowCount) => resolve(rowCount));
  });
}

module.exports = { processCSV };
