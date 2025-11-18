const ExcelJS = require("exceljs");
const { Product, Category } = require("../models");

async function generateReport(res) {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Products");

  sheet.columns = [
    { header: "Name", key: "name", width: 30 },
    { header: "Price", key: "price", width: 15 },
    { header: "Category", key: "category", width: 25 },
    { header: "UniqueID", key: "uniqueId", width: 36 },
  ];

  const products = await Product.findAll({ include: Category });
  products.forEach((p) => {
    sheet.addRow({
      name: p.name,
      price: p.price,
      category: p.Category.name,
      uniqueId: p.uniqueId,
    });
  });

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="product_report.xlsx"'
  );

  await workbook.xlsx.write(res);
  res.end();
}

module.exports = { generateReport };
