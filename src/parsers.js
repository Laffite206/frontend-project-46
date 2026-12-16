import fs from "node:fs";
import path from "node:path";

const getFormat = (filepath) => path.extname(filepath).slice(1).toLowerCase();

const parseData = (data, format) => {
  switch (format) {
    case "json":
      return JSON.parse(data);
    default:
      throw new Error(`Unsupported format: ${format}`);
  }
};

const readFile = (filepath) => {
  const absolutePath = path.resolve(process.cwd(), filepath);
  const content = fs.readFileSync(absolutePath, "utf-8");
  return content.replace(/^\uFEFF/, "");
};

const parseFile = (filepath) => {
  const format = getFormat(filepath);
  const data = readFile(filepath);
  return parseData(data, format);
};

export default parseFile;
