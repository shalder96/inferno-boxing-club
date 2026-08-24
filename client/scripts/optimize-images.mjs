import sharp from "sharp";
import fs from "fs";
import path from "path";

const inputDir = path.resolve("src/assets/images");

const files = fs
  .readdirSync(inputDir)
  .filter((file) => /\.(png|jpe?g)$/i.test(file));

for (const file of files) {
  const inputPath = path.join(inputDir, file);

  const parsed = path.parse(file);

  const outputPath = path.join(inputDir, `${parsed.name}.webp`);

  try {
    await sharp(inputPath)
      .webp({
        quality: 82,
        effort: 6,
      })
      .toFile(outputPath);

    const inputSize = fs.statSync(inputPath).size / 1024;

    const outputSize = fs.statSync(outputPath).size / 1024;

    console.log(
      `${file}: ${inputSize.toFixed(2)} KB → ${parsed.name}.webp: ${outputSize.toFixed(2)} KB`,
    );
  } catch (error) {
    console.error(`Failed: ${file}`);
    console.error(error.message);
  }
}
