import fs from 'fs';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
import { error } from 'console';

const d = new Date();
const datenew = d.getMonth();
const img1 = PNG.sync.read(fs.readFileSync('london1.png'));
const img2 = PNG.sync.read(fs.readFileSync('london2.png'));
const { width, height } = img1;
const diff = new PNG({ width, height });
const numberOfDifferentPixels = pixelmatch(img1.data, img2.data, diff.data, width, height, { threshold: 0.1 });
const totalNumberOfPixels = width * height 
const mismatchPercentage = ((numberOfDifferentPixels / totalNumberOfPixels) * 100)

if(mismatchPercentage > 10) {
    throw new Error(`Number of pixels exceeds the set threshold!!!!!!!!!!!!, Mismatch Percentage: ${mismatchPercentage}`,"%")
} else {
    console.log(`ALERT: This result passes!!!!!!!, Mismatch Percentage: ${mismatchPercentage}`,"%")
};

fs.writeFileSync(`diff${datenew+1}.png`, PNG.sync.write(diff));

console.log('Comparison complete! See diff.png :)');
