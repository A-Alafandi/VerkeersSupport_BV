import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const sourceFile = path.resolve("src/assets/img/HeroImage.webp");
const outputDir = path.resolve("src/assets/img/hero");

const variants = [
    { width: 640, suffix: "640" },
    { width: 1024, suffix: "1024" },
    { width: 1600, suffix: "1600" },
];

await fs.mkdir(outputDir, { recursive: true });

await Promise.all(
    variants.flatMap(({ width, suffix }) => [
        sharp(sourceFile)
            .resize({ width, withoutEnlargement: true })
            .avif({ quality: 48, effort: 6 })
            .toFile(path.join(outputDir, `hero-${suffix}.avif`)),
        sharp(sourceFile)
            .resize({ width, withoutEnlargement: true })
            .webp({ quality: 66, effort: 6 })
            .toFile(path.join(outputDir, `hero-${suffix}.webp`)),
    ]),
);

console.log(`Generated ${variants.length * 2} hero image variants in ${outputDir}`);
